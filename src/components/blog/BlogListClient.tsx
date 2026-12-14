'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Search, ArrowRight, X } from 'lucide-react';
import { BlogPost } from '@/types/content';

const CATEGORY_ORDER = [
  '药企 AI 实战',
  '本地部署与离线工具',
  '工作流沉淀',
  'AI 方法论',
] as const;

export default function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet);
  }, [posts]);

  const categories = useMemo(
    () => [
      '全部',
      ...CATEGORY_ORDER.filter((category) =>
        posts.some((post) => post.category === category),
      ),
    ],
    [posts],
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCategory = selectedCategory === '全部' || post.category === selectedCategory;
      const matchTag = !selectedTag || post.tags.includes(selectedTag);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchTag && matchSearch;
    });
  }, [posts, selectedCategory, selectedTag, searchQuery]);

  if (posts.length === 0) {
    return (
      <div className="px-6 md:px-8 pb-20">
        <div className="py-20 px-6 text-center bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
          <BookOpen className="w-8 h-8 text-primary mx-auto mb-4" />
          <p className="font-serif text-xl text-on-surface mb-2">还没有发布文章</p>
          <p className="text-sm text-on-surface-variant">
            第一篇随笔正在整理中，很快会在这里分享出来。
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* 筛选与搜索工具栏 */}
      <div className="px-6 md:px-8 mb-10 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/30 pb-4">
          {/* 分类筛选 */}
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`text-sm font-medium whitespace-nowrap pb-1 transition-colors ${
                    active
                      ? 'text-on-surface border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 实时搜索框 */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-on-surface-variant/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索文章标题或关键词..."
              className="w-full bg-surface-container rounded-full pl-9 pr-8 py-2 text-xs text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="清空搜索"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-on-surface"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 热门标签快速过滤 */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-on-surface-variant/70 mr-1">标签筛选：</span>
          {allTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(active ? null : tag)}
                className={`text-xs px-2.5 py-1 rounded-full transition-colors ${
                  active
                    ? 'bg-primary text-on-primary font-medium'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* 文章列表 */}
      <div className="px-6 md:px-8 pb-20">
        {filteredPosts.length === 0 ? (
          <div className="py-20 text-center bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
            <p className="font-serif text-lg text-on-surface mb-2">未找到匹配的文章</p>
            <p className="text-sm text-on-surface-variant mb-6">尝试更换搜索关键词或重置筛选条件</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('全部');
                setSelectedTag(null);
                setSearchQuery('');
              }}
              className="text-xs font-medium text-primary border-b border-primary pb-0.5 hover:opacity-80"
            >
              重置全部筛选
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {filteredPosts.map((post, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article key={post.id} className="group">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
                  >
                    {/* 封面图 */}
                    <div
                      className={`lg:col-span-7 aspect-[16/10] relative rounded-xl overflow-hidden bg-surface-container shadow-card ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>

                    {/* 摘要信息 */}
                    <div
                      className={`lg:col-span-5 space-y-3.5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-wrap">
                        {post.pinned && (
                          <span className="rounded bg-on-surface px-2.5 py-1 text-xs font-medium text-surface">
                            置顶
                          </span>
                        )}
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded">
                          {post.category}
                        </span>
                        <span className="text-xs text-on-surface-variant">{post.publishedAt}</span>
                        <span className="text-xs text-on-surface-variant/60">· {post.readTime}</span>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h2>

                      <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>

                      <div className="flex items-center gap-2 pt-1">
                        {post.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] text-on-surface-variant bg-surface-container px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors pt-1">
                        阅读全文 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
