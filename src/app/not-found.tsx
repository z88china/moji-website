import Link from 'next/link';
import { ArrowRight, FileQuestion, Workflow } from 'lucide-react';

const QUICK_LINKS = [
  {
    href: '/works/batch-label-printer',
    title: '物料批号打印助手',
    description: '自动查台账、计算份数并批量打印物料合格证。',
  },
  {
    href: '/works/gmp-quiz',
    title: '药品 GMP 刷题',
    description: '覆盖 9 类法规、1,259 道题的离线刷题 App。',
  },
  {
    href: '/works/jingyi-shunxing',
    title: '京医顺行',
    description: '纯离线的北京就医行程规划工具，不联网也不上传。',
  },
];

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[72vh] max-w-4xl flex-col justify-center px-6 py-20 md:px-8">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.08] px-3.5 py-1.5 text-xs font-medium text-primary">
        <FileQuestion className="h-3.5 w-3.5" />
        状态：待复核 / 路径未匹配（404）
      </div>

      <h1
        className="font-serif mt-7 max-w-3xl text-balance font-semibold leading-[1.18] tracking-[-0.025em] text-on-surface"
        style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
      >
        这个页面像没贴状态标识的物料一样走丢了
      </h1>

      <p className="mt-5 max-w-2xl text-base leading-8 text-on-surface-variant">
        可能是链接已经归档、路径写错了，或者这篇笔记还在本地草稿箱里打磨。
        你可以回到首页，也可以继续浏览已经发布的文章与实战工具。
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-on-primary transition-opacity hover:opacity-85"
        >
          返回首页
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/blog"
          className="rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-sm font-medium text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
        >
          浏览全部文章
        </Link>
        <Link
          href="/works"
          className="rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-sm font-medium text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
        >
          查看实战作品
        </Link>
      </div>

      <div className="mt-10 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-5 shadow-card">
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
          <Workflow className="h-4 w-4 text-primary" />
          常用工具快捷入口
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-outline-variant/60 bg-surface p-4 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between gap-3 text-sm font-semibold text-on-surface transition-colors group-hover:text-primary">
                {item.title}
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="mt-2 text-xs leading-6 text-on-surface-variant">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
