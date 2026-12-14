import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { WORK_ITEMS } from '@/data/works';

export async function generateStaticParams() {
  return WORK_ITEMS.map((work) => ({
    slug: work.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = WORK_ITEMS.find((w) => w.slug === slug);
  if (!work) return { title: '作品未找到' };

  return {
    title: work.title,
    description: work.summary,
    openGraph: {
      title: work.title,
      description: work.summary,
      images: [work.coverImage],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = WORK_ITEMS.find((w) => w.slug === slug);
  if (!work) notFound();
  const previews = [
    ...(work.previewImage
      ? [{ image: work.previewImage, caption: work.previewCaption ?? work.title }]
      : []),
    ...(work.previews ?? []),
  ];
  const hasStructuredStory = Boolean(
    work.painPoint && work.offlineSolution && work.practicalValue,
  );

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-8">
      {/* 返回 */}
      <section className="pt-10 md:pt-12 pb-6">
        <Link
          href="/works"
          className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回作品列表
        </Link>
      </section>

      {/* 作品头部 */}
      <section className="pb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
            Case Study
          </span>
          <span className="text-xs text-on-surface-variant">·</span>
          <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/[0.08] px-2.5 py-1 text-xs font-medium text-primary">
            {work.category}
          </span>
        </div>
        <h1
          className="font-serif text-balance font-semibold tracking-[-0.025em] text-on-surface leading-[1.2]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.15rem)' }}
        >
          {work.title}
        </h1>
        <p className="mt-4 text-[17px] font-medium leading-8 text-on-surface/85">
          {work.tagline ?? work.summary}
        </p>
        <p className="mt-2 text-sm leading-7 text-on-surface-variant">
          {work.summary}
        </p>
        <p className="mt-2 text-sm text-on-surface-variant/70 leading-relaxed">
          {work.scenario}
        </p>
      </section>

      {/* 封面大图 */}
      <section className="mb-14">
        <div className="aspect-[16/10] relative rounded-xl overflow-hidden bg-surface-container shadow-card">
          <Image
            src={work.coverImage}
            alt={work.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </section>

      {/* 案例正文 */}
      <article className="pb-16">
        {hasStructuredStory ? (
          <div className="mb-14 grid gap-5">
            {[
              { label: '一线痛点', content: work.painPoint },
              { label: '离线方案', content: work.offlineSolution },
              { label: '实际价值', content: work.practicalValue },
            ].map((section, index) => (
              <section
                key={section.label}
                className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-6 shadow-card md:p-7"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-on-surface">
                    {section.label}
                  </h2>
                </div>
                <p className="whitespace-pre-line text-[16px] leading-[1.9] text-on-surface/80">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        ) : (
          <>
            <div className="mb-14">
              <h2 className="font-serif text-xl font-semibold text-on-surface mb-4">项目背景</h2>
              <p className="whitespace-pre-line text-[17px] text-on-surface/85 leading-[1.95]">
                {work.background}
              </p>
            </div>

            <div className="mb-14">
              <h2 className="font-serif text-xl font-semibold text-on-surface mb-6">解决方案</h2>
              <div className="space-y-6">
                {work.solutions.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-semibold text-primary">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-on-surface mb-1">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-on-surface/75 leading-7">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 效果展示 */}
        {previews.length > 0 && (
          <div className="mb-14">
            <h2 className="font-serif text-xl font-semibold text-on-surface mb-6">效果展示</h2>
            <div className="space-y-8">
              {previews.map((preview, index) => (
                <figure key={`${preview.image}-${index}`}>
                  <div className="aspect-[16/9] relative rounded-xl overflow-hidden bg-surface-container shadow-card">
                    <Image
                      src={preview.image}
                      alt={preview.caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="text-xs text-on-surface-variant text-center mt-3">
                    {preview.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* 使用技术与工具 */}
        <div className="pt-8 border-t border-outline-variant/30">
          <h2 className="font-serif text-xl font-semibold text-on-surface mb-4">使用工具与技术栈</h2>
          <div className="flex items-center gap-2 flex-wrap">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-on-surface-variant bg-surface-container px-3 py-1.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 在线体验 CTA */}
        {work.link && (
          <div className="mt-12 p-6 bg-surface-container-lowest border border-outline-variant/30 rounded-xl text-center">
            <p className="text-sm text-on-surface-variant mb-3">想进一步了解或体验这个项目？</p>
            <a
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-80 transition-opacity"
            >
              前往项目主页
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </article>
    </div>
  );
}
