import type { Metadata } from 'next';
import Image from 'next/image';
import { Search, Zap, PenTool, GitBranch, MessageSquare, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: '关于我',
  description: '了解会一点点AI的大博：药企质量管理人的 AI 实践经历、探索初心与创作愿景。',
};

const INTERESTS = [
  { label: 'LLM 本地部署', icon: Search, color: 'text-primary bg-primary/10' },
  { label: 'AI 实用工具探索', icon: Zap, color: 'text-success bg-success/10' },
  { label: '办公与流程提效', icon: PenTool, color: 'text-warning bg-warning/10' },
  { label: '提示词实践（Prompt）', icon: GitBranch, color: 'text-on-surface-variant bg-surface-container' },
  { label: '个人知识库搭建', icon: MessageSquare, color: 'text-on-surface-variant bg-surface-container' },
  { label: 'AI 建站与折腾记录', icon: BookOpen, color: 'text-on-surface-variant bg-surface-container' },
];

export default function AboutPage() {
  return (
    <div>
      {/* 顶部 — 编辑式人物介绍 */}
      <section className="px-6 md:px-8 pt-12 md:pt-16 pb-16 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-primary/40" />
              <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
                About Me
              </span>
            </div>
            <h1
              className="font-serif text-on-surface leading-[1.12]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              你好，我是
              <br />
              <span className="text-primary">会一点点AI的大博</span>
            </h1>
            <p className="font-serif italic text-on-surface-variant/75 text-base sm:text-lg mt-4">
              药企质量管理人 / AI 实用主义者 / 折腾派学习者
            </p>
          </div>

          <div className="md:col-span-5 flex justify-start md:justify-end">
            <div className="relative">
              <div className="w-44 h-44 sm:w-56 sm:h-56 relative rounded-full overflow-hidden shadow-float ring-4 ring-surface border-2 border-outline-variant/30">
                <Image
                  src="/avatar.jpg"
                  alt="会一点点AI的大博头像"
                  fill
                  priority
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-3 -left-3 font-serif italic text-on-surface-variant/60 text-xs">
                AI · 2023
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-8">
        <div className="h-px bg-outline-variant/50" />
      </div>

      {/* 个人故事 — 杂志专栏式排版 */}
      <section className="px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* 左侧章节导航 */}
          <div className="md:col-span-3">
            <div className="md:sticky md:top-28 flex md:block gap-6 space-y-0 md:space-y-6">
              <div>
                <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase block mb-1">
                  Chapter 01
                </span>
                <span className="font-serif text-sm text-on-surface">起因</span>
              </div>
              <div>
                <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase block mb-1">
                  Chapter 02
                </span>
                <span className="font-serif text-sm text-on-surface">转折</span>
              </div>
              <div>
                <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase block mb-1">
                  Chapter 03
                </span>
                <span className="font-serif text-sm text-on-surface">愿景</span>
              </div>
            </div>
          </div>

          {/* 右侧正文 */}
          <div className="md:col-span-8">
            <div className="max-w-2xl space-y-8">
              <p className="text-base text-on-surface leading-[1.9]">
                在遇见 AI 之前，我在药企质量管理领域历练了十多年。从早年深入生产一线的现场把控，到后来驻守质量档案与放行把关的关键岗位，不同阶段的沉淀让我练就了严谨细腻的眼光，却也让我在日复一日的按部就班中，生出一种“有心折腾却无处施展”的沉闷感。直到 2023 年，我第一次用上了 ChatGPT，仿佛在平静的日常里推开了一扇新世界的大门。
              </p>

              <blockquote className="relative pl-6 sm:pl-8 py-3">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-primary/40" />
                <p className="font-serif text-lg sm:text-xl text-on-surface italic leading-relaxed">
                  “时代给普通人最好的礼物，
                  <br className="hidden sm:inline" />
                  就是在循规蹈矩的生活里，突然打开了一扇通往新世界的窗。”
                </p>
              </blockquote>

              <p className="text-base text-on-surface leading-[1.9]">
                看到它瞬间理清逻辑、高效响应的那一刻，我沉寂已久的折腾欲被彻底点燃了。从最初的网页对话，到后来自己摸索着在本地用 Ollama 跑起大语言模型（LLM），我久违地找回了那种“亲手驾驭新技术”的掌控感与兴奋感。
              </p>

              <p className="text-base text-on-surface leading-[1.9]">
                这个网站就是我为自己开辟的“自留地”。在这里，没有高深的算法理论，只有我作为一个普通人在业余时间里的真实尝试、奇思妙想，以及无数次配置报错后的踩坑复盘。
              </p>

              <blockquote className="relative pl-6 sm:pl-8 py-3">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-primary/40" />
                <p className="font-serif text-lg sm:text-xl text-on-surface italic leading-relaxed">
                  “改变不需要等到万事俱备，
                  <br className="hidden sm:inline" />
                  哪怕只是每天比昨天多懂一点点，就已经走在了路上。”
                </p>
              </blockquote>

              <p className="text-base text-on-surface leading-[1.9]">
                现在的我，白天依然认真守好质量防线的每一环，夜晚则切换成乐此不疲的 AI 探索者。我希望用这个小小的站点记录下自己被技术重新点亮的过程，如果这些带着烟火气的实战经验也能刚好帮到你，那就再好不过了。
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-8">
        <div className="h-px bg-outline-variant/50" />
      </div>

      {/* 关注领域 */}
      <section className="px-6 md:px-8 py-16 md:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase block mb-2">
            Interests
          </span>
          <h2 className="font-serif text-2xl font-bold text-on-surface mb-8 md:mb-10">
            我关注的领域
          </h2>

          <div className="space-y-4">
            {INTERESTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 group">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-base text-on-surface group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                  <div className="flex-1 h-px bg-outline-variant/30" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 座右铭 */}
      <section className="px-6 md:px-8 py-20 md:py-24 text-center">
        <p className="font-serif italic text-on-surface-variant/50 text-sm mb-6">— My Mission —</p>
        <blockquote
          className="font-serif text-on-surface leading-tight"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          “保持好奇，与 AI
          <br />
          <span className="text-primary">一起慢慢进化</span>”
        </blockquote>
      </section>
    </div>
  );
}
