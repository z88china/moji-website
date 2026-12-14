import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Bot, MessageSquareText, Wrench } from 'lucide-react';
import { CONTACT_EMAIL, SOCIAL_ACCOUNTS } from '@/data/socials';

export const metadata: Metadata = {
  title: '关于我',
  description:
    '了解会一点点AI的大博：药企质量管理一线十余年，专注离线优先的 AI 工具开发与本地工作流实践。',
};

const STORIES = [
  {
    chapter: 'Chapter 01',
    label: '行业护城河',
    title: '我的前半场',
    content:
      '管理过一年生产现场，在档案室深耕了五年，如今负责产品放行单与物料合格证的核发。这些看似枯燥的一线岗位，让我比纯互联网程序员更懂 GMP 合规边界、文档追溯的严谨性，以及基层日常工作里的真实痛点。',
  },
  {
    chapter: 'Chapter 02',
    label: 'AI 破壁',
    title: '我的转折点',
    content:
      '从 2023 年接触 ChatGPT，到深入折腾 Ollama 本地大模型部署、多 Agent 协作与独立开发，我发现 AI 最大的价值不是炫技，而是把传统行业“老师傅的经验”和“重复繁琐的流程”，封装成安全、顺手的本地软件。',
  },
  {
    chapter: 'Chapter 03',
    label: '同行交流',
    title: '我能提供什么',
    content:
      '我关心的是这些工具能不能真的回到现场：有人用、能解决问题，也知道自己的数据去了哪里。',
  },
];

const EXCHANGE_TOPICS = [
  {
    title: '同行工具交流',
    description: '免费体验医药合规离线工具，交流 GMP 与 AI 结合的真实落地场景。',
    icon: Wrench,
  },
  {
    title: '一线痛点探讨',
    description: '如果你在车间、档案或放行岗位遇到反复折腾人的小问题，欢迎聊聊思路。',
    icon: MessageSquareText,
  },
  {
    title: '本地 AI 工作流分享',
    description: '交流个人知识库（Obsidian）与本地大模型协同的实战与踩坑经验。',
    icon: Bot,
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="px-6 pt-12 md:px-8 md:pt-16 pb-16 md:pb-20">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-px w-8 bg-primary/40" />
              <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">
                About Me
              </span>
            </div>
            <h1
              className="max-w-4xl font-serif font-semibold leading-[1.18] tracking-[-0.025em] text-on-surface"
              style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.25rem)' }}
            >
              我是大博，
              <br />
              网名
              <span className="text-primary">「会一点点AI的大博」</span>
            </h1>
            <p className="mt-6 max-w-3xl text-[17px] leading-8 text-on-surface-variant">
              药企质量管理一线十余年，现在是一名专注于离线优先方案的 AI 工具开发者。
            </p>
          </div>

          <div className="flex justify-start md:col-span-4 md:justify-end">
            <div className="relative">
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-outline-variant/30 shadow-float ring-4 ring-surface sm:h-56 sm:w-56">
                <Image
                  src="/avatar.jpg"
                  alt="会一点点AI的大博头像"
                  fill
                  priority
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-outline-variant/60 bg-surface px-3 py-1 font-serif text-xs italic text-on-surface-variant shadow-card">
                10年药企QA · 本地AI开发
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-8">
        <div className="h-px bg-outline-variant/50" />
      </div>

      <section className="px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-4xl space-y-12">
          {STORIES.map((story) => (
            <article
              key={story.chapter}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-6 shadow-card md:grid-cols-12 md:gap-8 md:p-8"
            >
              <div className="md:col-span-3">
                <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-on-surface-variant">
                  {story.chapter}
                </span>
                <span className="font-serif text-base font-semibold text-primary">
                  {story.label}
                </span>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  {story.title}
                </h2>
                <p className="mt-4 text-[16px] leading-[1.9] text-on-surface/80">
                  {story.content}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-outline-variant/40 bg-surface-container-lowest px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-on-surface-variant">
            Exchange
          </span>
          <h2 className="font-serif text-2xl font-semibold text-on-surface md:text-3xl">
            交流方向
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXCHANGE_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <article
                  key={topic.title}
                  className="rounded-xl border border-outline-variant/50 bg-surface p-5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-on-surface">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-on-surface-variant">
                    {topic.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 px-6 py-16 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-4xl rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-6 shadow-card md:p-10">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Get in Touch
          </span>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-on-surface md:text-3xl">
            带着你的真实场景来聊聊
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant">
            如果你正在做医药合规工具、本地 AI 工作流，或者只是有一个反复折腾人的现场问题，
            都欢迎通过邮件或下面的平台找到我。
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-on-primary transition-opacity hover:opacity-85"
          >
            发送邮件
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="ml-3 inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-5 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
          >
            打开留言表单
          </Link>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-outline-variant/50 pt-7">
            {SOCIAL_ACCOUNTS.map((account) => (
              <a
                key={account.platform}
                href={account.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant/70 bg-surface px-3 py-2 text-sm text-on-surface-variant transition-colors hover:border-primary/40 hover:text-primary"
              >
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-surface-container px-1 text-[10px] font-semibold">
                  {account.mark}
                </span>
                {account.handle}
              </a>
            ))}
          </div>

          <div className="mt-8 text-sm">
            <Link
              href="/works"
              className="text-on-surface-variant underline decoration-outline-variant underline-offset-4 transition-colors hover:text-primary"
            >
              先看看已经做出来的工具
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
