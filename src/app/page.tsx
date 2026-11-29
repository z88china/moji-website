import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowDownRight, ArrowUpRight, Send } from 'lucide-react';
import { BLOG_POSTS } from '@/data/posts';
import { WORK_ITEMS } from '@/data/works';

export default function HomePage() {
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const featuredWorks = WORK_ITEMS.slice(0, 2);

  return (
    <div>
      {/* Hero 区域 — 响应式非对称排版 */}
      <section className="px-6 md:px-8 pt-10 md:pt-16 pb-16 md:pb-24 relative overflow-hidden">
        {/* 装饰性大字背景 */}
        <div
          className="hidden sm:block absolute top-8 right-8 font-serif text-[140px] lg:text-[180px] font-bold text-on-surface/[0.03] leading-none select-none pointer-events-none"
          style={{ letterSpacing: '-0.05em' }}
        >
          AI
        </div>

        <div className="relative z-10">
          {/* 顶部标签 */}
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-8 h-px bg-primary/40" />
            <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
              Personal Blog &amp; Portfolio
            </span>
          </div>

          {/* 主标题 */}
          <h1
            className="font-serif text-on-surface leading-[1.12] mb-8 md:mb-10"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
          >
            用 AI
            <br />
            <span className="text-on-surface-variant italic font-normal">折腾一点</span>
            <br />
            <span className="hand-line">新花样</span>
          </h1>

          {/* 两栏：移动端单列堆叠，桌面端 12 栅格错落拼贴 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            <div className="lg:col-span-5">
              <p className="text-base text-on-surface-variant leading-relaxed">
                你好，我是会一点点AI的大博。一名正在学习并实践 AI 工具的普通人，在这里记录学习心得、真实尝试和踩坑经验。
              </p>
              <div className="flex items-center gap-6 mt-8">
                <Link
                  href="/works"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-on-surface border-b border-on-surface/25 pb-1 hover:border-primary hover:text-primary transition-colors"
                >
                  查看作品
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  阅读文章
                  <ArrowDownRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* 视觉图片拼贴区 */}
            <div className="lg:col-span-7 relative h-64 sm:h-72 flex items-center justify-center lg:block">
              {/* 主图：圆形头像 */}
              <div className="relative lg:absolute lg:right-8 lg:top-0 w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-float ring-4 ring-surface border-2 border-outline-variant/30 z-10">
                <Image
                  src="/avatar.jpg"
                  alt="会一点点AI的大博头像"
                  fill
                  priority
                  sizes="224px"
                  className="object-cover"
                />
              </div>

              {/* 手写风注释 */}
              <div className="hidden lg:block absolute left-0 bottom-0 font-serif italic text-on-surface-variant/60 text-sm">
                — 保持好奇，与 AI 慢慢进化
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 分隔线 */}
      <div className="px-6 md:px-8">
        <div className="h-px bg-outline-variant/50" />
      </div>

      {/* 最新文章 — 杂志式非对称布局 */}
      <section className="px-6 md:px-8 py-16 md:py-20">
        <div className="flex items-baseline justify-between mb-10 md:mb-12">
          <div>
            <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase block mb-2">
              Latest Posts
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">最新文章</h2>
          </div>
          <Link
            href="/blog"
            className="text-sm text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1.5"
          >
            全部文章
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <div className="py-16 px-6 text-center bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
            <p className="font-serif text-lg text-on-surface mb-2">还没有发布文章</p>
            <p className="text-sm text-on-surface-variant">
              关于 AI 的真实尝试与思考随笔正在整理中，很快在这里更新。
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* 第 1 篇大卡片（桌面占 7 列） */}
          {latestPosts[0] && (
            <article className="lg:col-span-7 group">
              <Link href={`/blog/${latestPosts[0].slug}`} className="block">
                <div className="aspect-[16/10] relative rounded-xl overflow-hidden mb-5 bg-surface-container shadow-card">
                  <Image
                    src={latestPosts[0].coverImage}
                    alt={latestPosts[0].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded">
                      {latestPosts[0].category}
                    </span>
                    <span className="text-xs text-on-surface-variant">{latestPosts[0].publishedAt}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
                    {latestPosts[0].title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed max-w-lg">
                    {latestPosts[0].summary}
                  </p>
                </div>
              </Link>
            </article>
          )}

          {/* 右侧 2 篇小卡片（桌面占 5 列） */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {latestPosts.slice(1, 3).map((post) => (
              <article key={post.id} className="group flex-1">
                <Link href={`/blog/${post.slug}`} className="flex gap-4 h-full items-center">
                  <div className="w-28 h-24 sm:w-32 sm:h-28 relative shrink-0 rounded-lg overflow-hidden bg-surface-container">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="128px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {post.category}
                      </span>
                      <span className="text-xs text-on-surface-variant">{post.publishedAt}</span>
                    </div>
                    <h3 className="font-serif text-sm sm:text-base font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant line-clamp-2">
                      {post.summary}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
        )}
      </section>

      {/* 精选作品 */}
      <section className="py-16 md:py-20 bg-surface-container-lowest rounded-none xl:rounded-2xl">
        <div className="px-6 md:px-8">
          <div className="flex items-baseline justify-between mb-10 md:mb-12">
            <div>
              <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase block mb-2">
                Selected Works
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">精选作品</h2>
            </div>
            <Link
              href="/works"
              className="text-sm text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              全部作品
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {featuredWorks.length === 0 ? (
            <div className="py-16 px-6 text-center bg-surface rounded-2xl border border-outline-variant/30">
              <p className="font-serif text-lg text-on-surface mb-2">还没有发布作品</p>
              <p className="text-sm text-on-surface-variant">新的作品正在准备中，完成后会在这里展示。</p>
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredWorks.map((work) => (
              <article key={work.id} className="group">
                <Link href={`/works/${work.slug}`} className="block">
                  <div className="aspect-[4/3] relative rounded-xl overflow-hidden bg-surface-container mb-4 shadow-card">
                    <Image
                      src={work.coverImage}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">
                        {work.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant mt-1 line-clamp-2">
                        {work.summary}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-on-surface-variant/40 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                  </div>
                </Link>
              </article>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* 底部 CTA */}
      <section className="px-6 md:px-8 py-20 md:py-24 text-center">
        <div className="max-w-lg mx-auto">
          <p className="font-serif italic text-on-surface-variant/60 text-lg mb-4">— 想聊聊？</p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface mb-4">
            期待与你的交流
          </h2>
          <p className="text-sm text-on-surface-variant mb-8">
            无论是 AI 工具的使用心得，还是合作想法，都欢迎联系我
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-on-surface border-b border-primary pb-1 hover:text-primary transition-colors"
          >
            写封信给我
            <Send className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
