import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { BLOG_POSTS } from '@/data/posts';
import { WORK_ITEMS } from '@/data/works';

const CAPABILITIES = [
  {
    title: '懂真实合规场景',
    description: '经历过生产现场、档案室与物料放行，不做脱离车间的“玩具软件”。',
    icon: ShieldCheck,
  },
  {
    title: '坚持本地与离线优先',
    description: '深知药企数据红线，主打断网可用、本地大模型部署、数据不出内网。',
    icon: WifiOff,
  },
  {
    title: '从痛点到产品闭环',
    description: '把繁琐的 SOP 检索、单据核对与法规刷题，沉淀为开箱即用的效率工具。',
    icon: Boxes,
  },
];

export default function HomeContent() {
  const featuredWorks = WORK_ITEMS.slice(0, 2);
  const latestPosts = BLOG_POSTS.slice(0, 2);

  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-16 pt-10 md:px-8 md:pb-20 md:pt-16">
        <div
          className="pointer-events-none absolute right-8 top-8 hidden select-none font-serif text-[140px] font-bold leading-none text-on-surface/[0.03] sm:block lg:text-[180px]"
          style={{ letterSpacing: '-0.05em' }}
        >
          AI
        </div>

        <div className="relative z-10">
          <div className="mb-7 flex items-center gap-3">
            <div className="h-px w-8 bg-primary/40" />
            <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">
              QA × Local AI × Practical Tools
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1
                className="max-w-5xl font-serif font-semibold leading-[1.16] tracking-[-0.025em] text-on-surface"
                style={{ fontSize: 'clamp(2.45rem, 5.6vw, 5rem)' }}
              >
                让传统车间与合规工作，
                <br />
                用上
                <span className="text-primary">安全、离线</span>
                的 AI 工具
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-on-surface-variant md:text-[17px]">
                我是大博。在药企生产现场、档案室与质量放行一线干了十多年，现在用本地大模型与独立开发，
                专治传统行业“数据不能上云、工具不好用、重复劳动多”的顽疾。
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/works"
                  className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-on-primary transition-opacity hover:opacity-85"
                >
                  体验免费行业工具
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-5 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
                >
                  了解我的实战背景 / 交流探讨
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
                >
                  <BookOpen className="h-4 w-4" />
                  翻阅交互书本版
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative ml-auto w-fit">
                <div className="relative h-52 w-52 overflow-hidden rounded-full border-2 border-outline-variant/30 shadow-float ring-4 ring-surface sm:h-64 sm:w-64">
                  <Image
                    src="/avatar.jpg"
                    alt="会一点点AI的大博头像"
                    fill
                    priority
                    sizes="256px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-outline-variant/60 bg-surface px-3 py-1 font-serif text-xs italic text-on-surface-variant shadow-card">
                  10年药企QA · 本地AI开发
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-8 md:pb-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex min-h-56 flex-col rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-sm italic text-on-surface-variant/45">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="mt-7 font-serif text-xl font-semibold text-on-surface">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-outline-variant/40 bg-surface-container-lowest px-6 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex items-baseline justify-between gap-4 md:mb-12">
          <div>
            <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-on-surface-variant">
              Selected Works
            </span>
            <h2 className="font-serif text-2xl font-bold text-on-surface sm:text-3xl">
              精选工具与案例
            </h2>
          </div>
          <Link
            href="/works"
            className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            全部作品
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {featuredWorks.map((work) => (
            <article key={work.id} className="group h-full">
              <Link href={`/works/${work.slug}`} className="flex h-full flex-col">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-surface-container shadow-card">
                  <Image
                    src={work.coverImage}
                    alt={work.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-primary">{work.category}</span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-on-surface transition-colors group-hover:text-primary">
                      {work.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                      {work.tagline ?? work.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-on-surface-variant/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex items-baseline justify-between gap-4 md:mb-12">
          <div>
            <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-on-surface-variant">
              Latest Posts
            </span>
            <h2 className="font-serif text-2xl font-bold text-on-surface sm:text-3xl">
              最新实战思考
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            全部文章
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {latestPosts.map((post) => (
            <article key={post.id} className="group h-full">
              <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-surface-container shadow-card">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center gap-3">
                    <span className="rounded bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      {post.category}
                    </span>
                    <span className="text-xs text-on-surface-variant">{post.publishedAt}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-on-surface-variant">
                    {post.summary}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 text-center md:px-8 md:py-24">
        <div className="mx-auto max-w-xl">
          <p className="mb-4 font-serif text-lg italic text-on-surface-variant/60">
            — 同行交流 —
          </p>
          <h2 className="mb-4 font-serif text-2xl font-bold text-on-surface sm:text-3xl">
            你的现场，也许正适合做一个小工具
          </h2>
          <p className="mb-8 text-sm leading-7 text-on-surface-variant">
            如果你也遇到重复录入、离线查档或单据核对的问题，欢迎带着真实场景来聊聊。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-medium text-on-surface transition-colors hover:text-primary"
          >
            了解背景并交流探讨
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
