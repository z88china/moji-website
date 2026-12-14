import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WORK_ITEMS } from '@/data/works';
import WorksListClient from '@/components/works/WorksListClient';

export const metadata: Metadata = {
  title: '作品',
  description: '把药品质量与异地就医中的真实问题做成工具：物料批号打印助手、GMP 刷题与京医顺行。',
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

        <section className="mt-20 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest px-6 py-10 text-center shadow-card md:px-10">
          <p className="mb-3 font-serif text-sm italic text-on-surface-variant/55">
            — 同行痛点交流 —
          </p>
          <h2 className="font-serif text-2xl font-semibold text-on-surface">
            工作中还有哪些反复折腾人的小麻烦？
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant">
            这些工具最初都是为了解决我自己在一线遇到的实际痛点。如果你也在药企、器械厂或传统制造岗位，
            平时有重复录入、离线查档、单据核对之类的小困扰，欢迎随时聊聊——说不定下一个顺手的离线小工具，
            就从你的场景开始。
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-opacity hover:opacity-85"
          >
            聊聊你的场景
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
