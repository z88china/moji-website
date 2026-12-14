'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BriefcaseBusiness, Search, ArrowRight, X } from 'lucide-react';
import { WorkItem } from '@/types/content';

export default function WorksListClient({ works }: { works: WorkItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const set = new Set<string>(['全部']);
    works.forEach((w) => set.add(w.category));
    return Array.from(set);
  }, [works]);

  const filteredWorks = useMemo(() => {
    return works.filter((work) => {
      const matchCategory = selectedCategory === '全部' || work.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        work.title.toLowerCase().includes(q) ||
        work.summary.toLowerCase().includes(q) ||
        work.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [works, selectedCategory, searchQuery]);

  if (works.length === 0) {
    return (
      <div className="py-20 px-6 text-center bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
        <BriefcaseBusiness className="w-8 h-8 text-primary mx-auto mb-4" />
        <p className="font-serif text-xl text-on-surface mb-2">还没有发布作品</p>
        <p className="text-sm text-on-surface-variant">
          新的作品正在准备中，完成后会在这里展示。
        </p>
      </div>
    );
  }

  return (
    <>
      {/* 场景筛选与搜索 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/30 pb-4 mb-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-on-surface-variant/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索作品名称或技术栈..."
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

      {/* 作品列表 */}
      {filteredWorks.length === 0 ? (
        <div className="py-20 text-center bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
          <p className="font-serif text-lg text-on-surface mb-2">暂无匹配的作品</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('全部');
              setSearchQuery('');
            }}
            className="text-xs font-medium text-primary border-b border-primary pb-0.5 mt-2"
          >
            查看全部作品
          </button>
        </div>
      ) : (
        <div className="space-y-16 md:space-y-20">
          {filteredWorks.map((work, index) => {
            const isReversed = index % 2 === 1;
            const numberStr = String(index + 1).padStart(2, '0');
            return (
              <article key={work.id} className="group">
                <Link
                  href={`/works/${work.slug}`}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
                >
                  <div
                    className={`lg:col-span-7 aspect-[16/10] relative rounded-xl overflow-hidden bg-surface-container shadow-card ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Image
                      src={work.coverImage}
                      alt={work.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  <div
                    className={`lg:col-span-5 space-y-4 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
                        {numberStr}
                      </span>
                      <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {work.category}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
                      {work.title}
                    </h2>

                    <p className="text-[15px] font-medium text-on-surface/85 leading-7">
                      {work.tagline ?? work.summary}
                    </p>

                    <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2">
                      {work.summary}
                    </p>

                    <div className="flex items-center gap-2 flex-wrap">
                      {work.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-on-surface-variant bg-surface-container px-2.5 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors pt-1">
                      查看详情 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
