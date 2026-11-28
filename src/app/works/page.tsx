import type { Metadata } from 'next';
import { WORK_ITEMS } from '@/data/works';
import WorksListClient from '@/components/works/WorksListClient';

export const metadata: Metadata = {
  title: '作品',
  description: '会一点点AI的大博的 AI 实践作品，新的项目正在整理中。',
};

export default function WorksPage() {
  return (
    <div>
      {/* 页面标题 */}
      <section className="px-6 md:px-8 pt-12 md:pt-16 pb-10 md:pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-primary/40" />
          <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
            Portfolio
          </span>
        </div>
        <h1
          className="font-serif text-on-surface leading-[1.1]"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          作品
        </h1>
        <p className="font-serif italic text-on-surface-variant/75 text-base sm:text-lg mt-3">
          用 AI 创造的实际案例
        </p>
      </section>

      <div className="px-6 md:px-8 pb-20">
        <WorksListClient works={WORK_ITEMS} />
      </div>
    </div>
  );
}
