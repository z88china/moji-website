'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, List, X, ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import type { BookPageSpec, BookTocItem } from '@/types/book';
import {
  BOOK_BOARD,
  BOOK_GUTTER,
  BOOK_MAX_SCALE,
  BOOK_MIN_SCALE,
  BOOK_PAGE,
  BOOK_SPREAD_GAIN,
} from '@/lib/bookLayout';
import { BookActionsProvider, BookTocList } from './BookActions';

interface BookProps {
  pages: BookPageSpec[];
  toc: BookTocItem[];
  siteTitle: string;
}

interface FlipState {
  dir: 1 | -1;
  index: number;
  /** 0 -> 1 的翻转进度 */
  p: number;
}

/** 书页正文容器：内容超出时给出可滚提示，到底后提示消失 */
function BookPageBody({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState<'none' | 'more'>('none');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const overflow = el.scrollHeight - el.clientHeight;
      if (overflow <= 8) {
        setHint('none');
        return;
      }
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
      setHint(atEnd ? 'none' : 'more');
    };

    // 书页活在 3D 场景里，浏览器不会把滚轮派发给页内滚动容器，
    // 这里自己接管：先 preventDefault，再手动设置 scrollTop。
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY === 0) return;
      event.preventDefault();
      const before = el.scrollTop;
      el.scrollTop = before + event.deltaY;
      if (el.scrollTop !== before) update();
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
    }
    return () => {
      el.removeEventListener('scroll', update);
      el.removeEventListener('wheel', onWheel);
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="book-page__bodywrap">
      <div ref={ref} className="book-page__body">
        {children}
      </div>
      {hint === 'more' && (
        <>
          <div className="book-page__fade" aria-hidden="true" />
          <span className="book-page__more" aria-hidden="true">
            继续滚动 ↓
          </span>
        </>
      )}
    </div>
  );
}

interface Unit {
  key: string;
  front: BookPageSpec;
  back: BookPageSpec | null;
}

const FLIP_MS = 760;

export default function Book({ pages, toc, siteTitle }: BookProps) {
  const [single, setSingle] = useState(false);
  const [prevSingle, setPrevSingle] = useState(false);
  const [current, setCurrent] = useState(0);
  const [flip, setFlip] = useState<FlipState | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const rafRef = useRef<number | null>(null);
  const animatingRef = useRef(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    dir: 1 | -1 | null;
    p: number;
    moved: boolean;
    pageW: number;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rightSlotRef = useRef<HTMLDivElement>(null);

  /* ---------- 环境探测 ---------- */
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(motion.matches);
    sync();
    motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);

  /* ---------- 书页单元：桌面双页成对，移动端单页 ---------- */
  const units = useMemo<Unit[]>(() => {
    if (single) {
      return pages.map((page) => ({ key: page.key, front: page, back: page }));
    }
    const out: Unit[] = [];
    for (let i = 0; i < pages.length; i += 2) {
      out.push({ key: pages[i].key, front: pages[i], back: pages[i + 1] ?? null });
    }
    return out;
  }, [pages, single]);

  /* ---------- 单页 / 双页切换 ----------
     单元下标在两种模式下含义不同（双页时一个单元是两页，单页时是一页）。
     模式一变，就要把「当前右槽看到的那一页」换算过去，否则书会跳到别的章节。
     写在渲染期：React 会立刻重跑一遍，这一版不会提交到屏幕上，也就不会闪。 */
  if (prevSingle !== single) {
    setPrevSingle(single);
    setFlip(null);
    // 双页 → 单页：停在右槽那一页（单元 i 的正面是第 2i 页）。
    // 单页 → 双页：偶数页在右、奇数页在左，ceil 才能把奇数页留在左槽里，
    // 写成 floor 会让手机上看着扉页、一转屏就退回封面。
    setCurrent((c) =>
      single
        ? Math.min(pages.length - 1, c * 2)
        : Math.min(units.length - 1, Math.ceil(c / 2))
    );
  }

  // 模式切换时把正在进行的翻页动画停掉，避免它拿着旧下标继续跑
  useEffect(() => {
    animatingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, [single]);


  /* ---------- 书页缩放与单 / 双页模式 ----------
     书页是固定尺寸的实物（见 src/lib/bookLayout.ts），按舞台的实际大小等比缩放。
     等比缩放只改变大小、不改变版面比例，所以分页结果在任何屏幕上都成立。

     量的是舞台自己的盒子，不是 window.innerWidth / innerHeight：
     底部工具栏占掉的高度、浏览器地址栏的伸缩、刘海安全区，都已经从舞台里扣掉了。
     拿窗口尺寸去算，书就会在手机上被工具栏盖住一截 —— 手机横屏就是这么坏掉的。

     单页还是双页也在这里定：摊开双页要多占一倍宽度，
     只有当它几乎不牺牲字号时才值得，否则竖屏平板宁可只显示一页、字大一圈。 */

  const [fit, setFit] = useState(1);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const cs = getComputedStyle(stage);
      const availW =
        stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const availH =
        stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (!(availW > 0) || !(availH > 0)) return;

      const fitFor = (one: boolean) => {
        const boardW = (one ? BOOK_PAGE.w : BOOK_PAGE.w * 2) + BOOK_BOARD.x * 2;
        const boardH = BOOK_PAGE.h + BOOK_BOARD.y * 2;
        const byWidth = (availW - BOOK_GUTTER * 2) / boardW;
        const byHeight = (availH - BOOK_GUTTER * 2) / boardH;
        return Math.min(
          Math.max(Math.min(byWidth, byHeight), BOOK_MIN_SCALE),
          BOOK_MAX_SCALE
        );
      };

      const spread = fitFor(false);
      const alone = fitFor(true);
      const nextSingle = alone >= spread * BOOK_SPREAD_GAIN;
      setSingle(nextSingle);
      setFit(nextSingle ? alone : spread);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, []);

  /* ---------- 动画 ---------- */
  const animate = useCallback(
    (dir: 1 | -1, index: number, from: number, to: number, onDone: () => void) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (reduceMotion) {
        setFlip({ dir, index, p: to });
        onDone();
        return;
      }
      const duration = Math.max(140, Math.abs(to - from) * FLIP_MS);
      const t0 = performance.now();
      const tick = (t: number) => {
        const e = Math.min(1, (t - t0) / duration);
        // 开合书用缓入缓出，动作有起有伏；普通翻页仍然快速起步
        const eased =
          index === 0
            ? e < 0.5
              ? 4 * e * e * e
              : 1 - Math.pow(-2 * e + 2, 3) / 2
            : 1 - Math.pow(1 - e, 3);
        const p = from + (to - from) * eased;
        setFlip({ dir, index, p });
        if (e < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          onDone();
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [reduceMotion]
  );

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  /* ---------- 翻页动作 ---------- */
  const turnForward = useCallback(() => {
    if (animatingRef.current) return;
    // 停在最后一页：再翻就会露出光秃秃的书板
    if (current >= units.length - 1) return;
    animatingRef.current = true;
    const index = current;
    animate(1, index, 0, 1, () => {
      setCurrent(index + 1);
      setFlip(null);
      animatingRef.current = false;
    });
  }, [animate, current, units.length]);

  const turnBackward = useCallback(() => {
    if (animatingRef.current) return;
    if (current <= 0) return;
    animatingRef.current = true;
    const index = current - 1;
    animate(-1, index, 0, 1, () => {
      setCurrent(index);
      setFlip(null);
      animatingRef.current = false;
    });
  }, [animate, current]);

  const goToPage = useCallback(
    (pageIndex: number) => {
      if (animatingRef.current) return;
      setFlip(null);
      const clamped = Math.min(pages.length - 1, Math.max(0, pageIndex));
      const maxCurrent = single ? pages.length - 1 : units.length - 1;
      const target = single
        ? Math.min(maxCurrent, clamped)
        : Math.min(maxCurrent, Math.floor(clamped / 2) + (clamped % 2));
      setCurrent(target);
      setTocOpen(false);
    },
    [pages.length, single, units.length]
  );

  const openBook = useCallback(() => {
    if (current === 0) turnForward();
  }, [current, turnForward]);

  /* ---------- 拖拽翻页 ---------- */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (animatingRef.current || dragRef.current) return;
    const rect = bookRef.current?.getBoundingClientRect();
    const mid = rect ? rect.left + rect.width / 2 : e.clientX;
    const slotWidth = rightSlotRef.current?.getBoundingClientRect().width ?? 420;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      dir: single ? null : e.clientX > mid ? 1 : -1,
      p: 0,
      moved: false,
      pageW: slotWidth,
    };
    // 注意：这里绝不能提前 setPointerCapture。
    // 指针捕获会把后续的 click 事件重定向到捕获元素，
    // 导致封面按钮、目录链接、翻页热区全部点不动。
    // 等真正开始拖拽（越过阈值）时再捕获。
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || animatingRef.current) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (!d.moved) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        dragRef.current = null;
        return;
      }
      if (d.dir === null) d.dir = dx < 0 ? 1 : -1;
      // 已经翻到最后一页：不允许再往前拖。
      // 末单元只有正面（封底），再往前就没有下一页了——
      // 硬拖出去会露出回退出来的空白页，整本书会直接坏掉。
      if (d.dir === 1 && current >= units.length - 1) {
        dragRef.current = null;
        return;
      }
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* 指针已释放时忽略 */
      }
    }

    // d.dir 在此之前已被赋值收敛为 1 | -1，用局部常量固定类型
    const dir = d.dir as 1 | -1;
    const delta = dir === 1 ? -dx : dx;
    const p = Math.min(1, Math.max(0, delta / Math.max(d.pageW, 1)));
    d.p = p;
    setFlip({ dir, index: dir === 1 ? current : current - 1, p });
  };

  const endDrag = (commit: boolean) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    if (!d.moved || d.dir === null) return;

    const dir = d.dir;
    const index = dir === 1 ? current : current - 1;
    // 兜底：末页不允许再往前翻
    const shouldComplete =
      commit && d.p > 0.35 && !(dir === 1 && current >= units.length - 1);
    suppressClickRef.current = true;

    animatingRef.current = true;
    animate(dir, index, d.p, shouldComplete ? 1 : 0, () => {
      if (shouldComplete) setCurrent(dir === 1 ? index + 1 : index);
      setFlip(null);
      animatingRef.current = false;
    });
  };

  /* ---------- 键盘 ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const pageBody = () =>
        rightSlotRef.current?.querySelector<HTMLElement>('.book-page__body') ?? null;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        turnForward();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        turnBackward();
      } else if (e.key === 'PageDown' || e.key === 'ArrowDown') {
        // 当前页还能往下读，就先读完这一页，读到底了再翻页
        const el = pageBody();
        if (el && el.scrollHeight - el.clientHeight > 4) {
          const before = el.scrollTop;
          el.scrollTop = Math.min(
            el.scrollHeight - el.clientHeight,
            before + el.clientHeight * 0.88
          );
          if (el.scrollTop > before) {
            e.preventDefault();
            return;
          }
        }
        e.preventDefault();
        turnForward();
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp') {
        const el = pageBody();
        if (el && el.scrollTop > 4) {
          const before = el.scrollTop;
          el.scrollTop = Math.max(0, before - el.clientHeight * 0.88);
          if (el.scrollTop < before) {
            e.preventDefault();
            return;
          }
        }
        e.preventDefault();
        turnBackward();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToPage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToPage(pages.length - 1);
      } else if (e.key === 'Escape') {
        setTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goToPage, pages.length, turnBackward, turnForward]);

  /* ---------- 渲染派生量 ---------- */
  const staticLeft = flip ? (flip.dir === 1 ? current - 1 : current - 2) : current - 1;
  const staticRight = flip ? (flip.dir === 1 ? current + 1 : current) : current;

  // 硬壳状态：右槽此刻压着的是封面 / 封底（硬壳板），还是普通纸页。
  // 纸页时书芯外圈露米白纸口是对的；压着硬壳时那一圈必须换成封皮。
  // 取两者的并集：
  //   右槽此刻该显示的那一页（正向翻页是即将落定的那一页，反向翻页是当前这一页），
  //   以及正在翻的那一片的正面——翻页途中两者都会露在书边上，
  //   任何一边是硬壳就整圈按硬壳算，封皮和纸口就不会在翻页中途来回闪。
  const isHardSpec = (spec: BookPageSpec | null | undefined) =>
    spec?.variant === 'cover' || spec?.variant === 'backcover';
  const hardRight =
    isHardSpec(units[staticRight]?.front) ||
    (flip ? isHardSpec(units[flip.index]?.front) : false);

  const angle = flip ? (flip.dir === 1 ? -180 * flip.p : -180 * (1 - flip.p)) : 0;

  // 单页模式没有左半边可落：翻过去的那一页会平躺在书左边的桌面上，
  // 背面还是同一页的内容，动画一结束就凭空消失。
  // 让背面在躺平的过程中淡出，看起来才是「翻走了」，而不是「桌上又多出一页」。
  const leafFlatness = Math.abs(angle) / 180;
  const leafBackOpacity = single
    ? 1 - Math.min(1, Math.max(0, (leafFlatness - 0.5) / 0.5))
    : 1;

  // 闭合度：1 = 完全合拢，0 = 完全摊开。
  // 开书（dir=1）从合拢到摊开，关书（dir=-1）反向——两边都要连续插值，
  // 否则关书会先摊着不动、翻完再瞬间合上。
  const closedT = flip
    ? flip.index === 0
      ? flip.dir === 1
        ? 1 - flip.p
        : flip.p
      : 0
    : current === 0
      ? 1
      : 0;
  // 合拢时书是「立着、离开桌面」的，摊平时落回桌面
  /* 缩放走 zoom，不走 transform: scale()。
     transform 的小数缩放，是把浏览器已经光栅化好的图层再放大一遍，
     放大后字就糊了（实测锐度 27/100）；zoom 是布局级缩放，
     浏览器会按缩放后的分辨率重新光栅化，字才清楚（实测 54/100）。
     3D 倾斜和舞台上的透视都保留，镜面和合拢动效不受影响。

     zoom 之后 transform 的长度单位落在缩放后的坐标系里，
     所以这里的位移数值比原来小一个 fit 倍 —— 视觉结果完全一致。 */
  const zoom = fit * (1 - 0.05 * closedT);
  /* 摊开以后书是平躺在台面上的：这一状态下绝不能再给 .book 留 3D 倾角。
     只要 .book 身上还挂着非零的 rotateX，浏览器就得把整本书的文字层
     先栅格化、再按 3D 矩阵重采样一遍，字立刻发虚 ——
     实测拉普拉斯锐度：手机 8.4 → 22.4、平板 8.2 → 22.4（去掉倾角后）。
     2° 的倾角在摊开时本来也看不出，倾斜只留给开合动画：
     closedT 归零时 transform 变成 none，和动画最后一帧 rotateX(0deg) 无缝衔接。
     单页模式本来就没有开合倾角（原来是一个恒定的 2°），直接整个去掉，
     连合拢时的封面也是清楚的。 */
  const bookTransform =
    single || closedT <= 0
      ? 'none'
      : `translate3d(calc(var(--page-w) * ${(-0.5 * closedT).toFixed(3)}), 0, ${(46 * closedT).toFixed(1)}px) rotateX(${(9 * closedT).toFixed(2)}deg)`;

  const total = pages.length;
  const displayPage = single
    ? Math.min(staticRight + 1, total)
    : Math.min(staticRight * 2 + 1, total);
  const progress = total > 0 ? displayPage / total : 0;

  const currentChapter = useMemo(() => {
    let found: BookTocItem | undefined;
    for (const item of toc) {
      if (item.pageIndex <= displayPage - 1) found = item;
      else break;
    }
    return found;
  }, [toc, displayPage]);

  // 闭合度：1 = 完全合拢，0 = 完全摊开。交给 CSS 裁掉书板的左半边。
  const bookStyle = {
    transform: bookTransform,
    zoom: zoom.toFixed(4),
    '--closed': closedT,
  } as React.CSSProperties;

  const pageNumberOf = (unitIndex: number, face: 'front' | 'back') =>
    single ? unitIndex + 1 : unitIndex * 2 + (face === 'front' ? 1 : 2);

  const renderFace = (unitIndex: number, face: 'front' | 'back') => {
    const unit = units[unitIndex];
    if (!unit) return null;
    const spec = face === 'front' ? unit.front : unit.back;
    // 越界（末单元的背面没有书页）：什么都不画。
    // 回退成一张空白页会露出一整块米白色，看着像渲染坏了。
    if (!spec) return null;
    if (spec.variant === 'blank') {
      return (
        <div className="book-page book-page--blank">
          <span className="book-page__blankmark">{siteTitle}</span>
        </div>
      );
    }
    const isSpecial =
      spec.variant === 'cover' ||
      spec.variant === 'titlepage' ||
      spec.variant === 'toc' ||
      spec.variant === 'chapter' ||
      spec.variant === 'backcover';
    return (
      <div
        className={`book-page book-page--${spec.variant ?? 'plain'} ${
          face === 'front' ? 'book-page--recto' : 'book-page--verso'
        }`}
      >
        {!isSpecial && (
          <header className="book-page__head">
            <span className="book-page__chapter">{spec.chapter}</span>
            {spec.title && <span className="book-page__title">{spec.title}</span>}
          </header>
        )}
        <BookPageBody key={spec.key}>{spec.body}</BookPageBody>
        {!isSpecial && (
          <footer className="book-page__foot">
            <span className="book-page__folio">{pageNumberOf(unitIndex, face)}</span>
          </footer>
        )}
      </div>
    );
  };

  const handleEdgeClick = (dir: 1 | -1) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (dir === 1) turnForward();
    else turnBackward();
  };

  const actions = useMemo(
    () => ({ openBook, goToPage, isOpen: current > 0 }),
    [openBook, goToPage, current]
  );

  return (
    <BookActionsProvider value={actions}>
      <div className="book-viewport">
        {/* 阅读进度 */}
        <div className="book-progress" aria-hidden="true">
          <span className="book-progress__bar" style={{ width: `${(progress * 100).toFixed(2)}%` }} />
        </div>

        {/* 顶部翻页与目录工具栏 */}
        <header className="book-bar">
          <div className="book-bar__side book-bar__side--left">
            <span className="book-bar__chapter">{currentChapter?.label ?? siteTitle}</span>
          </div>

          <div className="book-bar__side book-bar__side--center">
            <button
              type="button"
              className="book-bar__btn"
              onClick={turnBackward}
              disabled={current <= 0}
              aria-label="上一页"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="book-bar__folio">
              {displayPage} / {total}
            </span>
            <button
              type="button"
              className="book-bar__btn"
              onClick={turnForward}
              disabled={current >= units.length - 1}
              aria-label="下一页"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="book-bar__side book-bar__side--right">
            <button
              type="button"
              className="book-bar__btn book-bar__btn--text"
              onClick={() => setTocOpen((v) => !v)}
            >
              <List className="w-4 h-4" />
              目录
            </button>
            <Link href="/works" className="book-bar__link">
              作品
            </Link>
            <Link href="/blog" className="book-bar__link">
              文章
            </Link>
            <Link href="/contact" className="book-bar__link">
              联系
            </Link>
          </div>
        </header>

        {/* 书台 */}
        <div
          ref={stageRef}
          className="book-stage"
          style={
            {
              perspective: `${(2400 * fit).toFixed(0)}px`,
              '--page-w': `${BOOK_PAGE.w}px`,
              '--page-h': `${BOOK_PAGE.h}px`,
            } as CSSProperties
          }
        >
          <div
            ref={bookRef}
            className={`book${single ? ' book--single' : ''}${flip ? ' book--animating' : ''}${closedT > 0 && !single ? ' book--closed' : ''}${hardRight ? ' book--hard' : ''}`}
            style={bookStyle}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={() => endDrag(true)}
            onPointerCancel={() => endDrag(false)}
            onClickCapture={(e) => {
              // 刚拖拽完的那一次 click 不应该落到书内按钮上
              if (!suppressClickRef.current) return;
              suppressClickRef.current = false;
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <div className="book__board" aria-hidden="true" />

            <div className="book__block" aria-hidden="true" />

            {/* 左侧镜面：把书本首页（封面）水平翻转，映在书左边的桌面上。
                合拢时书的左半边是空的，正好当作镜面；摊开后镜面淡出。 */}
            <div className="book__mirror" aria-hidden="true" inert>
              <div className="book__mirror__flip">{renderFace(0, 'front')}</div>
            </div>

            {staticLeft >= 0 && staticLeft < units.length && (
              <div className="book-page-slot book-page-slot--left">
                {renderFace(staticLeft, 'back')}
              </div>
            )}

            <div ref={rightSlotRef} className="book-page-slot book-page-slot--right">
              {renderFace(staticRight, 'front')}
            </div>

            {flip && (
              <div className="book-leaf" style={{ transform: `rotateY(${angle.toFixed(2)}deg)` }}>
                <div className="book-leaf__face book-leaf__face--front">
                  {renderFace(flip.index, 'front')}
                </div>
                <div
                  className="book-leaf__face book-leaf__face--back"
                  style={{ opacity: leafBackOpacity }}
                >
                  {renderFace(flip.index, 'back')}
                </div>
              </div>
            )}


            {/* 翻页热区 */}
            {!flip && (
              <div className="book-edges">
                <button
                  type="button"
                  className="book-edge book-edge--prev"
                  onClick={() => handleEdgeClick(-1)}
                  disabled={current <= 0}
                  aria-label="上一页"
                >
                  <ChevronLeft className="book-edge__icon" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="book-edge book-edge--next"
                  onClick={() => handleEdgeClick(1)}
                  disabled={current >= units.length - 1}
                  aria-label="下一页"
                >
                  <ChevronRight className="book-edge__icon" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

        </div>

        {/* 目录抽屉 */}
        {tocOpen && (
          <>
            <div className="book-toc__scrim" onClick={() => setTocOpen(false)} />
            <aside className="book-toc__panel" aria-label="目录">
              <header className="book-toc__head">
                <span className="book-toc__heading">目录</span>
                <button type="button" onClick={() => setTocOpen(false)} aria-label="关闭目录">
                  <X className="w-4 h-4" />
                </button>
              </header>
              <div className="book-toc__scroll">
                <BookTocList items={toc} variant="panel" />
              </div>
              <Link href="/home" className="book-toc__classic">
                <ArrowLeft className="w-3.5 h-3.5" />
                回到网页版首页
              </Link>
            </aside>
          </>
        )}
      </div>
    </BookActionsProvider>
  );
}
