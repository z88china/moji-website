import type { Metadata } from 'next';
import { WORK_ITEMS } from '@/data/works';
import WorksListClient from '@/components/works/WorksListClient';

export const metadata: Metadata = {
  title: '作品',
  description: '把药品质量工作中的真实问题做成工具：离线 GMP 刷题 App 与物料批号打印助手。',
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
          把工作中的真实问题，做成能落地的小工具
        </p>
      </section>

      <div className="px-6 md:px-8 pb-20">
        <WorksListClient works={WORK_ITEMS} />
      </div>
    </div>
  );
}
