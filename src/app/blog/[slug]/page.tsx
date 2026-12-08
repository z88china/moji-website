import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '@/data/posts';
import MarkdownRenderer from '@/components/blog/MarkdownRenderer';
import ReadingProgress from '@/components/blog/ReadingProgress';
import TableOfContents, { TocItem } from '@/components/blog/TableOfContents';

function extractHeadings(markdown: string): TocItem[] {
  const lines = markdown.split('\n');
  const headings: TocItem[] = [];
  for (const line of lines) {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .trim()
        .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      headings.push({ id, text, level });
    }
  }
  return headings;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: '文章未找到' };

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const post = BLOG_POSTS[currentIndex];
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost = currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;
  const headings = extractHeadings(post.content);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8">
      <ReadingProgress targetSelector="#article-content" />
      {/* 文章头部 */}
      <section className="max-w-3xl pt-10 md:pt-16 pb-8 md:pb-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回文章列表
        </Link>

        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/[0.08] px-3 py-1 text-xs font-medium tracking-wide text-primary">
            {post.category}
          </span>
          <span className="text-xs text-on-surface-variant">{post.publishedAt}</span>
          <span className="text-xs text-on-surface-variant">·</span>
          <span className="text-xs text-on-surface-variant">{post.readTime}</span>
        </div>

        <h1
          className="font-serif text-balance font-semibold tracking-[-0.025em] text-on-surface leading-[1.22] mb-5"
          style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
        >
          {post.title}
        </h1>

        <p className="max-w-2xl text-[17px] text-on-surface-variant leading-8">
          {post.summary}
        </p>
      </section>

      {/* 封面图 */}
      <section className="max-w-4xl mb-12">
        <div className="aspect-[2/1] relative rounded-xl overflow-hidden bg-surface-container shadow-card">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </section>

      {/* 正文 + 右侧粘性目录 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
        <article id="article-content" className="lg:col-span-8 max-w-3xl">
          <MarkdownRenderer content={post.content} />

          {/* 标签 */}
          <div className="flex items-center gap-2 flex-wrap mt-12 pt-8 border-t border-outline-variant/30">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-on-surface-variant bg-surface-container px-2.5 py-1 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* 桌面端文章目录 TOC */}
        <div className="lg:col-span-4">
          <TableOfContents items={headings} />
        </div>
      </div>

      {/* 上下篇导航 */}
      <section className="max-w-4xl pb-16">
        <div className="h-px bg-outline-variant/30 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group p-5 rounded-xl bg-surface-container-lowest/60 hover:bg-surface-container transition-colors"
            >
              <span className="text-xs text-on-surface-variant block mb-2">← 上一篇</span>
              <span className="font-serif text-sm font-semibold text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group p-5 rounded-xl bg-surface-container-lowest/60 hover:bg-surface-container transition-colors sm:text-right"
            >
              <span className="text-xs text-on-surface-variant block mb-2">下一篇 →</span>
              <span className="font-serif text-sm font-semibold text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                {nextPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>
    </div>
  );
}
