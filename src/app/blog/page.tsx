import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/data/posts';
import BlogListClient from '@/components/blog/BlogListClient';

export const metadata: Metadata = {
  title: '文章',
  description: '会一点点AI的大博的 AI 学习记录，文章正在整理中。',
};

export default function BlogPage() {
  const posts = [...BLOG_POSTS].sort(
    (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)),
  );

  return (
    <div>
      {/* 页面标题 */}
      <section className="px-6 md:px-8 pt-12 md:pt-16 pb-10 md:pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-primary/40" />
          <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
            Journal
          </span>
        </div>
        <h1
          className="font-serif text-on-surface leading-[1.1]"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          文章
        </h1>
        <p className="font-serif italic text-on-surface-variant/75 text-base sm:text-lg mt-3">
          写下关于 AI 的真实尝试与思考随笔
        </p>
      </section>

      {/* 交互筛选 + 文章列表 */}
      <BlogListClient posts={posts} />
    </div>
  );
}
