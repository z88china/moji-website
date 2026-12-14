/**
 * 把 Markdown 正文按「块」切开，再按书页高度预算分页。
 *
 * 切分只服务于估算和分页。真正渲染时，同一页的块会被重新拼回一段 Markdown
 * 交给 react-markdown，所以列表、引用等仍按整块解析，排版与原来一致。
 *
 * 估算规则与 src/app/globals.css 的 .book-prose 规则一一对应：
 * 每改一次 CSS 的字号、行高、外边距，这里的常量都要跟着改，
 * 否则估算与真实折行对不上（估少了会溢出，估多了会留白）。
 */

import { BOOK_LAYOUT } from './bookLayout';

/* ---------------- 排版常量（与 CSS 一一对应） ---------------- */

/** 一个字符占的宽度：字号 + 字距 */
const CHAR_W = BOOK_LAYOUT.fontSize + BOOK_LAYOUT.letterSpacing; // 13.736
/** 正文行高 */
const LINE_HEIGHT = BOOK_LAYOUT.fontSize * BOOK_LAYOUT.lineHeight; // 22.44
/** 每行能放多少个「视觉宽度单位」 */
const CHARS_PER_LINE = BOOK_LAYOUT.contentWidth / CHAR_W; // 24.46

const PARA_MARGIN = 9.8; // p { margin-bottom: 0.72em }

const H2_SIZE = 16.96; // h2 { font-size: 1.06rem }
const H2_LINE = H2_SIZE * BOOK_LAYOUT.lineHeight; // 27.98
const H2_MT = 16.96; // h2 { margin: 1em 0 0.4em } 的上外边距
const H2_MB = 6.78; // 下外边距

const H3_SIZE = 15.68; // h3 { font-size: 0.98rem }
const H3_LINE = H3_SIZE * BOOK_LAYOUT.lineHeight; // 25.87
const H3_MT = 14.9; // h3 { margin: 0.95em 0 0.35em }
const H3_MB = 5.5;

const LIST_MARGIN = 7.5; // ul, ol { margin: 0.55em 0 }
const LIST_GAP = 3.0; // li { margin-bottom: 0.22em }
const LIST_INDENT = 15.6; // ul, ol { padding-left: 1.15em }

const QUOTE_SIZE = 14.08; // blockquote { font-size: 0.88rem }
const QUOTE_LINE = QUOTE_SIZE * 1.7; // line-height: 1.7
const QUOTE_PAD = 12; // padding: 6px 0 6px 15px
const QUOTE_MARGIN = 11.3; // margin: 0.8em 0
const QUOTE_BAR = 17; // 左边框 2px + 左边距 15px

const CODE_SIZE = 10.88; // pre { font-size: 0.68rem }
const CODE_LINE = CODE_SIZE * 1.6; // line-height: 1.6
const CODE_PAD = 18; // padding: 9px 11px
const CODE_MARGIN = 9.5; // margin: 0.7em 0

const FIGURE_FRAME = Math.min((BOOK_LAYOUT.contentWidth / 16) * 9, 208); // 189
const FIGURE_CAPTION = 10.56 * BOOK_LAYOUT.lineHeight + 6.4; // 图注 + margin-top
const FIGURE_MARGIN = 10.9; // .book-figure { margin: 0.8em 0 }

const HR_HEIGHT = 14.6; // hr 默认上下各 0.5em + 1px 边框

/* 作品背景页顶部的导语：.book-plain__lead
 * 它不是 Markdown 的一部分，是单独渲染的一个 <p>，字号比正文大。
 * 分页时必须单独给它留位置，否则这一页会少算十几像素、最后溢出。 */
const LEAD_SIZE = 16; // .book-plain__lead { font-size: 1rem }
const LEAD_LINE = LEAD_SIZE * 1.7; // line-height: 1.7
const LEAD_MARGIN = 14.4; // margin-bottom: 0.9rem
const LEAD_PER_LINE = BOOK_LAYOUT.contentWidth / LEAD_SIZE; // 21

const CJK = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]/;
const FENCE_RE = /^\s*(\x60{3}|~{3})/;
const FENCE_END_RE = /\n?\s*(\x60{3}|~{3})\s*$/;

/** 导语渲染出来占多高（px）——分页时从首页预算里先扣掉 */
export function leadHeight(text: string): number {
  const lines = Math.max(1, Math.ceil(visualWidth(text) / LEAD_PER_LINE));
  return lines * LEAD_LINE + LEAD_MARGIN;
}

/** 估算一行能放多少个「视觉宽度单位」：中文算 1，英文数字算 0.5 */
export function visualWidth(text: string): number {
  let w = 0;
  for (const ch of text) {
    if (CJK.test(ch)) w += 1;
    else if (ch === ' ') w += 0.32;
    else if (/[0-9a-zA-Z]/.test(ch)) w += 0.52;
    else w += 0.5;
  }
  return w;
}

function countLines(text: string, perLine: number = CHARS_PER_LINE): number {
  return Math.max(1, Math.ceil(visualWidth(text) / perLine));
}

/** 按空行把 Markdown 切成块；围栏代码块内部的空行不切 */
export function splitBlocks(markdown: string): string[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: string[] = [];
  let current: string[] = [];
  let inFence = false;

  for (const line of lines) {
    if (FENCE_RE.test(line)) inFence = !inFence;
    if (!inFence && line.trim() === '' && current.length > 0) {
      blocks.push(current.join('\n'));
      current = [];
      continue;
    }
    current.push(line);
  }
  if (current.length > 0) blocks.push(current.join('\n'));

  return blocks.map((b) => b.trim()).filter((b) => b.length > 0);
}

function isFence(block: string): boolean {
  return FENCE_RE.test(block.trim());
}

/** 缩进四格的代码块（没有围栏，但同样是 pre） */
function isIndentedCode(block: string): boolean {
  const lines = block.split('\n').filter((l) => l.trim().length > 0);
  if (lines.length === 0) return false;
  return lines.every((l) => /^ {4,}\S/.test(l));
}

function isImageOnly(block: string): boolean {
  return /^!\[[^\]]*\]\([^)]*\)\s*$/.test(block.trim());
}

function headingLevel(block: string): number {
  const m = block.trim().match(/^(#{1,6})\s+\S/);
  return m ? m[1].length : 0;
}

function isList(block: string): boolean {
  return /^\s*([-*+]|\d+\.)\s+/.test(block.trim());
}

function isQuote(block: string): boolean {
  return /^>\s?/.test(block.trim());
}

function isTable(block: string): boolean {
  return /^\s*\|/.test(block.trim());
}

function isHr(block: string): boolean {
  return /^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(block.trim());
}

/* ---------------- 碎片模型 ---------------- */

/** 行内标记是否处于未闭合状态（切分时不能切进标记内部） */
function insideInline(text: string): boolean {
  const bold = (text.match(/\*\*/g) || []).length;
  const code = (text.match(/`/g) || []).length;
  const link = (text.match(/\[/g) || []).length - (text.match(/\]/g) || []).length;
  return bold % 2 === 1 || code % 2 === 1 || link > 0;
}

/** 在标点处切开，但不会切进行内标记（**粗体**、`代码`、[]()）的内部 */
function splitInlineSafe(text: string, pattern: RegExp): string[] {
  const parts = text.split(pattern).filter((s) => s.length > 0);
  const out: string[] = [];
  let buffer = '';
  for (const part of parts) {
    buffer += part;
    if (!insideInline(buffer)) {
      out.push(buffer);
      buffer = '';
    }
  }
  if (buffer.length > 0) {
    if (out.length > 0) out[out.length - 1] += buffer;
    else out.push(buffer);
  }
  return out.length > 0 ? out : [text];
}

/** 段落先切句子、再切分句：颗粒越细，页面越容易排满 */
function splitParagraph(text: string): string[] {
  const out: string[] = [];
  for (const sentence of splitInlineSafe(text, /(?<=[。！？!?；;…])/)) {
    for (const clause of splitInlineSafe(sentence, /(?<=[，,、])/)) {
      out.push(clause);
    }
  }
  return out;
}

/** 排版原子：一块内容拆成若干原子，原子之间可以跨页流动 */
interface FlowAtom {
  /** 原子文本 */
  text: string;
  /** 与前一个原子之间的分隔符：'' 同一段、'\n' 同一列表、'\n\n' 另起一块 */
  glue: string;
  kind: 'para' | 'li' | 'code' | 'img' | 'head' | 'quote' | 'fixed';
  /** 所属的块序号 */
  item: number;
  /** 行高 */
  lineHeight: number;
  /** 每行的视觉宽度容量 */
  perLine: number;
  /** 额外高度（内边距、条目间距） */
  extra: number;
  /** 固定高度（代码块、图片） */
  fixed?: number;
  /** 段落类原子要累计折行宽度 */
  cumulative: boolean;
  /** 用于折行测量的文本（标题去掉井号、引用去掉引号） */
  measure?: string;
}

/** 一个块的度量结果 */
interface BlockMetrics {
  /** 块的上外边距 */
  mt: number;
  /** 块的下外边距 */
  mb: number;
  /** 可跨页流动的原子 */
  atoms: FlowAtom[];
}

/** 把一个块拆成可以跨页流动的原子 */
function splitBlock(block: string, item: number): BlockMetrics {
  const text = block.trim();

  /* 代码块：围栏或缩进四格 */
  if (isFence(text) || isIndentedCode(text)) {
    const atoms: FlowAtom[] = [];
    if (isFence(text)) {
      const rows = text.split('\n');
      const head = rows[0];
      const last = rows[rows.length - 1].trim();
      const hasTail = /^\s*(\x60{3}|~{3})\s*$/.test(last);
      const inner = rows.slice(1, hasTail ? rows.length - 1 : rows.length);
      const per = 14;
      for (let i = 0; i < inner.length; i += per) {
        const part = inner.slice(i, i + per);
        const chunk = [head, ...part];
        if (i + per >= inner.length && hasTail) chunk.push(last);
        atoms.push({
          text: chunk.join('\n'),
          glue: '\n\n',
          kind: 'code',
          item,
          lineHeight: CODE_LINE,
          perLine: CHARS_PER_LINE,
          extra: CODE_PAD,
          fixed: Math.max(1, part.filter((l) => l.trim().length > 0).length) * CODE_LINE + CODE_PAD,
          cumulative: false,
        });
      }
    }
    if (atoms.length === 0) {
      const body = isFence(text)
        ? text.replace(FENCE_RE, '').replace(FENCE_END_RE, '')
        : text
            .split('\n')
            .map((l) => l.replace(/^ {4}/, ''))
            .join('\n');
      const lines = body.split('\n').filter((l) => l.trim().length > 0).length;
      atoms.push({
        text,
        glue: '\n\n',
        kind: 'code',
        item,
        lineHeight: CODE_LINE,
        perLine: CHARS_PER_LINE,
        extra: CODE_PAD,
        fixed: Math.max(1, lines) * CODE_LINE + CODE_PAD,
        cumulative: false,
      });
    }
    return { mt: CODE_MARGIN, mb: CODE_MARGIN, atoms };
  }

  /* 图片 */
  if (isImageOnly(text)) {
    return {
      mt: FIGURE_MARGIN,
      mb: FIGURE_MARGIN,
      atoms: [
        {
          text,
          glue: '\n\n',
          kind: 'img',
          item,
          lineHeight: 0,
          perLine: 0,
          extra: 0,
          fixed: FIGURE_FRAME + FIGURE_CAPTION,
          cumulative: false,
        },
      ],
    };
  }

  /* 标题 */
  const level = headingLevel(text);
  if (level > 0) {
    const title = text.replace(/^#{1,6}\s+/, '');
    const size = level <= 2 ? H2_SIZE : level === 3 ? H3_SIZE : BOOK_LAYOUT.fontSize;
    const lineHeight = level <= 2 ? H2_LINE : level === 3 ? H3_LINE : LINE_HEIGHT;
    return {
      mt: level <= 2 ? H2_MT : level === 3 ? H3_MT : 0,
      mb: level <= 2 ? H2_MB : level === 3 ? H3_MB : 0,
      atoms: [
        {
          text,
          measure: title,
          glue: '\n\n',
          kind: 'head',
          item,
          lineHeight,
          perLine: BOOK_LAYOUT.contentWidth / (size + BOOK_LAYOUT.letterSpacing),
          extra: 0,
          cumulative: false,
        },
      ],
    };
  }

  /* 列表 */
  if (isList(text)) {
    const items = text.split('\n').filter((l) => l.trim().length > 0);
    const per = (BOOK_LAYOUT.contentWidth - LIST_INDENT) / CHAR_W;
    return {
      mt: LIST_MARGIN,
      mb: LIST_MARGIN,
      atoms: items.map((it, i) => ({
        text: it,
        glue: i === 0 ? '\n\n' : '\n',
        kind: 'li' as const,
        item,
        lineHeight: LINE_HEIGHT,
        perLine: per,
        extra: LIST_GAP,
        cumulative: false,
      })),
    };
  }

  /* 引用 */
  if (isQuote(text)) {
    const inner = text.replace(/^>\s?/gm, '');
    return {
      mt: QUOTE_MARGIN,
      mb: QUOTE_MARGIN,
      atoms: [
        {
          text,
          measure: inner,
          glue: '\n\n',
          kind: 'quote',
          item,
          lineHeight: QUOTE_LINE,
          perLine: (BOOK_LAYOUT.contentWidth - QUOTE_BAR) / (QUOTE_SIZE + BOOK_LAYOUT.letterSpacing),
          extra: QUOTE_PAD,
          cumulative: false,
        },
      ],
    };
  }

  /* 表格 */
  if (isTable(text)) {
    const rows = text.split('\n').filter((l) => l.trim().length > 0).length;
    return {
      mt: 10,
      mb: 10,
      atoms: [
        {
          text,
          glue: '\n\n',
          kind: 'fixed',
          item,
          lineHeight: 0,
          perLine: 0,
          extra: 0,
          fixed: rows * 30 + 20,
          cumulative: false,
        },
      ],
    };
  }

  /* 分隔线 */
  if (isHr(text)) {
    return {
      mt: 6.8,
      mb: 6.8,
      atoms: [
        {
          text,
          glue: '\n\n',
          kind: 'fixed',
          item,
          lineHeight: 0,
          perLine: 0,
          extra: 0,
          fixed: 1,
          cumulative: false,
        },
      ],
    };
  }

  /* 普通段落：切到分句，落位时再按实际折行算高度 */
  const clauses = splitParagraph(text);
  return {
    mt: 0,
    mb: PARA_MARGIN,
    atoms: clauses.map((clause, i) => ({
      text: clause,
      glue: i === 0 ? '\n\n' : '',
      kind: 'para' as const,
      item,
      lineHeight: LINE_HEIGHT,
      perLine: CHARS_PER_LINE,
      extra: 0,
      cumulative: true,
    })),
  };
}

/** 流式分页的输入：一块内容，以及它属于哪一节 */
export interface FlowItem {
  /** 块的 Markdown */
  text: string;
  /** 所属小节序号 */
  section: number;
}

/** 分页结果 */
export interface FlowPage {
  /** 这一页的 Markdown */
  markdown: string;
  /** 页首属于哪一节 */
  section: number;
  /** 这一页是不是该节的开头 */
  sectionStart: boolean;
  /** 这一页上出现过的小节（按出现顺序） */
  sections: number[];
  /** 这一页估算出来的高度（px），用于和真实渲染对照 */
  height: number;
}

/* ---------------- 分页 ---------------- */

/** 估算一个原子渲染出来的高度 */
function measureAtom(atom: FlowAtom, carry: number): { height: number; width: number } {
  if (atom.fixed !== undefined) return { height: atom.fixed, width: 0 };
  const content = atom.measure ?? atom.text;
  if (atom.cumulative) {
    // 段落：累计宽度算行数，和浏览器真实的折行一致
    const to = carry + visualWidth(atom.text);
    // 增量行数：碎片可能正好落在现有行里，这时不占新行
    const lines = Math.ceil(to / CHARS_PER_LINE) - Math.ceil(carry / CHARS_PER_LINE);
    return { height: lines * atom.lineHeight, width: to };
  }
  return {
    height: countLines(content, atom.perLine) * atom.lineHeight + atom.extra,
    width: 0,
  };
}

/** 单个原子仍然比一页高时再切细（先按逗号，最后按字数兜底） */
function splitOversized(atom: FlowAtom, height: number): FlowAtom[] {
  if (height <= BOOK_LAYOUT.pageBudget) return [atom];
  if (atom.kind !== 'para') return [atom];
  const parts = splitInlineSafe(atom.text, /(?<=[，,、])/);
  if (parts.length > 1) {
    return parts.map((part, i) => ({
      ...atom,
      text: part,
      glue: i === 0 ? atom.glue : '',
    }));
  }
  const maxChars = Math.max(
    40,
    Math.floor((BOOK_LAYOUT.pageBudget / LINE_HEIGHT) * CHARS_PER_LINE)
  );
  const out: FlowAtom[] = [];
  for (let i = 0; i < atom.text.length; i += maxChars) {
    out.push({
      ...atom,
      text: atom.text.slice(i, i + maxChars),
      glue: out.length === 0 ? atom.glue : '',
    });
  }
  return out;
}

/** 把一页的原子拼回 Markdown：同段直接粘回，同列表用换行，不同块空行分隔 */
function joinAtoms(atoms: FlowAtom[]): string {
  let out = '';
  let started = false;
  for (const a of atoms) {
    if (started) out += a.glue;
    out += a.text;
    started = true;
  }
  return out;
}

/**
 * 把若干块按页高预算打包成若干页。
 *
 * 原子可以跨页流动：段落切到分句、列表切到条目、代码块切到行，
 * 因此每页都能排满，而不是「下一块放不下就整页留白」。
 *
 * 小节之间也是流式的：一节写完还有余量，下一节的头几行会接着排在同一页，
 * 页眉的小节名随之变成「（续）」。
 */
export function paginateFlow(items: FlowItem[], firstPageReserve = 0): FlowPage[] {
  const pages: FlowPage[] = [];
  // 首页要先给非 Markdown 的内容留位置（比如作品背景页顶部的导语）
  let reserve = firstPageReserve;

  // 每个小节第一次出现在第几个块
  const firstItemOfSection = new Map<number, number>();
  items.forEach((item, index) => {
    if (!firstItemOfSection.has(item.section)) firstItemOfSection.set(item.section, index);
  });

  let current: FlowAtom[] = [];
  let height = 0;
  // 上一个块的下外边距：与下一个块的上外边距折叠，取较大者
  let prevMb = 0;
  // 当前段落累计的折行宽度（换页时归零，段落重新起行）
  let carry = 0;

  const flush = () => {
    if (current.length === 0) return;
    height += prevMb;
    const first = current[0].item;
    const sections: number[] = [];
    for (const a of current) {
      const s = items[a.item].section;
      if (!sections.includes(s)) sections.push(s);
    }
    pages.push({
      markdown: joinAtoms(current),
      section: items[first].section,
      sectionStart: firstItemOfSection.get(items[first].section) === first,
      sections,
      height: Math.round(height * 10) / 10,
    });
    current = [];
    height = 0;
    prevMb = 0;
    carry = 0;
    reserve = 0;
  };

  items.forEach((item, index) => {
    const m = splitBlock(item.text, index);
    let firstOfBlock = true;
    for (const atom of m.atoms) {
      // 新块从零开始累计折行宽度：段落之间不共享行宽
      const measured = measureAtom(atom, firstOfBlock ? 0 : carry);
      for (const a of splitOversized(atom, measured.height)) {
        const mm = measureAtom(a, firstOfBlock ? 0 : carry);
        // 块与块之间的间距：上外边距和上一块的下外边距折叠
        const gap = firstOfBlock && current.length > 0 ? Math.max(prevMb, m.mt) : 0;
        const add = gap + mm.height;
        // 预留块的下外边距：封页时才会加上，这里先留出余量
        if (current.length > 0 && height + add + 10 > BOOK_LAYOUT.pageBudget - reserve) {
          // 这一页放不下，封页后在新页重排（段落重新起行）
          flush();
          const fresh = measureAtom(a, 0);
          current.push(a);
          height = fresh.height;
          carry = fresh.width;
        } else {
          height += add;
          current.push(a);
          carry = mm.width;
        }
        firstOfBlock = false;
      }
    }
    prevMb = m.mb;
  });

  flush();

  return pages;
}

/** 只要 Markdown、不要小节信息的分页（作品背景等整块内容用） */
export function paginateBlocks(blocks: string[], firstPageReserve = 0): string[] {
  return paginateFlow(
    blocks.map((text) => ({ text, section: 0 })),
    firstPageReserve
  ).map((p) => p.markdown);
}
