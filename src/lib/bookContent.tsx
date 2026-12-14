import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Mail,
  Search,
  Zap,
  PenTool,
  GitBranch,
  MessageSquare,
  BookOpen,
} from 'lucide-react';
import { BLOG_POSTS } from '@/data/posts';
import { WORK_ITEMS } from '@/data/works';
import { CONTACT_EMAIL, SOCIAL_ACCOUNTS } from '@/data/socials';
import { splitByH2, shortTitle } from '@/lib/bookSections';
import { leadHeight } from '@/lib/bookBlocks';
import {
  assembleBook,
  type BookChapter,
  type BookPageDraft,
  type BookSource,
} from '@/lib/bookSource';
import { OpenBookButton } from '@/components/book/BookActions';
import type { BookPageSpec, BookTocItem } from '@/types/book';
import type { WorkItem } from '@/types/content';

/**
 * 本地内容源：把仓库里的 BLOG_POSTS / WORK_ITEMS 映射成书籍内容源。
 *
 * 这里是「数据 → 书的形状」的唯一转换点。以后接接口时，
 * 只需要写一个新的 source（同样的 BookSource 形状）传给 assembleBook，
 * 排版、分页、目录、页码都不用动。
 */

/** 导读页上的小节清单：把这一页填满，也让人知道这篇讲了什么 */
function SectionOutline({ titles }: { titles: string[] }) {
  const list = titles.filter((t) => t.trim().length > 0);
  if (list.length === 0) return null;
  return (
    <ol className="book-outline">
      {list.map((title, index) => (
        <li key={`${title}-${index}`} className="book-outline__item">
          <span className="book-outline__num">{String(index + 1).padStart(2, '0')}</span>
          <span className="book-outline__text">{title}</span>
        </li>
      ))}
    </ol>
  );
}

const INTERESTS = [
  { label: '同行工具交流', icon: Search },
  { label: '一线痛点探讨', icon: Zap },
  { label: '本地 AI 工作流', icon: PenTool },
  { label: '离线优先方案', icon: GitBranch },
  { label: '知识库与本地模型', icon: MessageSquare },
  { label: '从痛点到产品闭环', icon: BookOpen },
];

// 中文序数词，支持任意数量：第一章 / 第十章 / 案例十二
const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
function cnIndex(n: number): string {
  if (n <= 0) return String(n);
  if (n < 10) return CN_NUM[n];
  if (n === 10) return '十';
  if (n < 20) return '十' + CN_NUM[n - 10];
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    return CN_NUM[tens] + '十' + (ones ? CN_NUM[ones] : '');
  }
  return String(n);
}

function SolutionList({ items }: { items: WorkItem['solutions'] }) {
  return (
    <ol className="book-solutions">
      {items.map((item) => (
        <li key={item.step} className="book-solutions__item">
          <span className="book-solutions__num">{String(item.step).padStart(2, '0')}</span>
          <div className="book-solutions__text">
            <h3 className="book-solutions__title">{item.title}</h3>
            <p className="book-solutions__desc">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function PreviewGrid({ items }: { items: { image: string; caption: string }[] }) {
  return (
    <div className="book-previews">
      {items.map((item, index) => (
        <figure key={`${item.image}-${index}`} className="book-previews__item">
          <div className="book-previews__frame">
            <Image
              src={item.image}
              alt={item.caption}
              fill
              sizes="(max-width: 767px) 88vw, 400px"
              className="object-contain"
            />
          </div>
          <figcaption className="book-previews__caption">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function TagRow({ tags }: { tags: string[] }) {
  return (
    <div className="book-tags">
      {tags.map((tag) => (
        <span key={tag} className="book-tags__item">
          {tag}
        </span>
      ))}
    </div>
  );
}

/** 自序：四页固定版式 */
function prefaceChapter(): BookChapter {
  return {
    id: 'preface',
    label: '自序 · 关于我',
    detail: '药企质量管理人 / AI 实用主义者',
    kind: 'preface',
    pages: [
      {
        chapter: '自序',
        title: '起因',
        body: (
          <div className="book-preface">
            <div className="book-preface__portrait">
              <Image
                src="/avatar.jpg"
                alt="会一点点AI的大博头像"
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <p className="book-preface__lead">
              药企 QA 实战派 · 离线优先 AI 工具开发者
            </p>
            <p className="book-preface__para">
              我是大博，网名「会一点点AI的大博」。我在药企质量管理一线干了十余年：管理过生产现场，在档案室深耕了五年，如今负责产品放行单与物料合格证核发。这些岗位让我更懂 GMP 合规边界、文档追溯的严谨性，以及一线工作里的真实痛点。
            </p>
          </div>
        ),
      },
      {
        chapter: '自序',
        title: '转折点',
        body: (
          <div className="book-preface">
            <blockquote className="book-quote">
              「AI 最大的价值不是炫技，而是把老师傅的经验和重复流程，变成安全、顺手的本地工具。」
            </blockquote>
            <p className="book-preface__para">
              从 2023 年接触 ChatGPT，到深入折腾 Ollama 本地大模型部署、多 Agent 协作与独立开发，我逐渐找到了自己的方向：不追逐演示效果，而是把一线经验沉淀成断网也能运行、数据不出本地的实用工具。
            </p>
          </div>
        ),
      },
      {
        chapter: '自序',
        title: '交流方向',
        body: (
          <div className="book-preface">
            <blockquote className="book-quote">
              「工具只有回到现场、真正减少麻烦，才算完成闭环。」
            </blockquote>
            <p className="book-preface__para">
              欢迎同行交流三类话题：体验免费的医药合规离线工具，探讨 GMP 与 AI 结合的真实场景；聊聊车间、档案与放行岗位里的重复劳动；分享 Obsidian 个人知识库与本地大模型协同的实践。
            </p>
            <p className="book-preface__para">
              这里记录的不是抽象概念，而是踩过的坑、验证过的方案，以及那些最后真的被做进工具里的现场经验。
            </p>
          </div>
        ),
      },
      {
        chapter: '自序',
        title: '持续实践',
        body: (
          <div className="book-preface">
            <div className="book-interests">
              {INTERESTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="book-interests__item">
                    <span className="book-interests__icon">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
            <p className="book-preface__mission">把经验做成工具，把工具放回现场</p>
          </div>
        ),
      },
    ],
  };
}

/** 文章：一篇 = 一章（章扉页 + 导读 + 小节流式续排） */
function postChapter(post: (typeof BLOG_POSTS)[number], postIndex: number): BookChapter {
  const chapterLabel = `第${cnIndex(postIndex + 1)}章`;
  const chapterName = `${chapterLabel} · ${post.title}`;
  const sections = splitByH2(post.content);
  return {
    id: `post-${post.id}`,
    label: chapterName,
    detail: `文章 · ${post.readTime}`,
    kind: 'post',
    recto: true,
    opener: {
      variant: 'chapter',
      chapter: chapterLabel,
      title: post.title,
      body: (
        <div className="book-chapter">
          <span className="book-chapter__label">{chapterLabel}</span>
          <h2 className="book-chapter__title">{post.title}</h2>
          <div className="book-chapter__meta">
            <span>{post.category}</span>
            <span>{post.publishedAt}</span>
            <span>{post.readTime}</span>
          </div>
          <div className="book-chapter__cover">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 767px) 88vw, 420px"
              className="object-contain"
            />
          </div>
        </div>
      ),
    },
    intro: {
      chapter: chapterLabel,
      title: '导读',
      body: (
        <div className="book-summary">
          <p className="book-summary__text">{post.summary}</p>
          <TagRow tags={post.tags} />
          <div className="book-summary__sections">
            <span className="book-summary__label">本篇小节</span>
            <SectionOutline titles={sections.map((section) => section.title)} />
          </div>
          <p className="book-summary__hint">
            全篇共 {sections.filter((section) => section.title).length} 节，向右翻阅正文。
          </p>
        </div>
      ),
    },
    sections: sections.map((section, index) => ({
      title: section.title,
      markdown: section.body,
      anchor: { id: `post-${post.id}-s${index}`, label: shortTitle(section.title, 22) },
    })),
  };
}

/** 作品：一件 = 一章（章扉页 + 概要 + 项目背景 + 解决方案 + 效果展示） */
function workChapter(work: (typeof WORK_ITEMS)[number], workIndex: number): BookChapter {
  const label = `案例${cnIndex(workIndex + 1)}`;
  const chapterName = `${label} · ${work.title}`;
  const previews = [
    ...(work.previewImage
      ? [{ image: work.previewImage, caption: work.previewCaption ?? work.title }]
      : []),
    ...(work.previews ?? []),
  ];
  const half = Math.ceil(work.solutions.length / 2);

  const previewPages: BookPageDraft[] = [];
  for (let i = 0; i < previews.length; i += 2) {
    const chunk = previews.slice(i, i + 2);
    previewPages.push({
      chapter: chapterName,
      title: '效果展示',
      anchor: i === 0 ? { id: `work-${work.id}-preview`, label: '效果展示' } : undefined,
      body: (
        <div className="book-plain">
          <PreviewGrid items={chunk} />
        </div>
      ),
    });
  }

  return {
    id: `work-${work.id}`,
    label: chapterName,
    detail: `作品 · ${work.category}`,
    kind: 'work',
    recto: true,
    opener: {
      variant: 'chapter',
      chapter: label,
      title: work.title,
      body: (
        <div className="book-chapter">
          <span className="book-chapter__label">{label}</span>
          <h2 className="book-chapter__title">{work.title}</h2>
          <div className="book-chapter__meta">
            <span>{work.category}</span>
            <span>{previews.length} 张实机截图</span>
          </div>
          <div className="book-chapter__cover">
            <Image
              src={work.coverImage}
              alt={work.title}
              fill
              priority
              sizes="(max-width: 767px) 88vw, 420px"
              className="object-cover"
            />
          </div>
        </div>
      ),
    },
    intro: {
      chapter: label,
      title: '概要',
      anchor: { id: `work-${work.id}-summary`, label: '概要' },
      body: (
        <div className="book-summary">
          <p className="book-summary__text">{work.summary}</p>
          <p className="book-summary__scenario">{work.scenario}</p>
          <TagRow tags={work.tags} />
          <div className="book-summary__sections">
            <span className="book-summary__label">解决步骤</span>
            <SectionOutline titles={work.solutions.map((solution) => solution.title)} />
          </div>
        </div>
      ),
    },
    sections: [
      {
        title: '项目背景',
        headingInBody: false,
        lead: {
          body: <p className="book-plain__lead">{work.summary}</p>,
          height: leadHeight(work.summary),
        },
        markdown: work.background,
        anchor: { id: `work-${work.id}-bg`, label: '项目背景' },
      },
    ],
    pages: [
      {
        chapter: chapterName,
        title: '解决方案',
        anchor: { id: `work-${work.id}-sol`, label: '解决方案' },
        body: (
          <div className="book-plain">
            <SolutionList items={work.solutions.slice(0, half)} />
          </div>
        ),
      },
      {
        chapter: chapterName,
        title: '解决方案 · 续',
        body: (
          <div className="book-plain">
            <SolutionList items={work.solutions.slice(half)} />
            <div className="book-stack">
              <span className="book-stack__label">使用工具与技术栈</span>
              <TagRow tags={work.tags} />
            </div>
          </div>
        ),
      },
      ...previewPages,
    ],
  };
}

/** 联系：正文之后的第一页（前面留一张空白页） */
function contactChapter(): BookChapter {
  return {
    id: 'contact',
    label: '联系',
    detail: '邮箱与社交账号',
    kind: 'contact',
    blankBefore: true,
    pages: [
      {
        chapter: '联系',
        title: 'Get in Touch',
        body: (
          <div className="book-contact">
            <p className="book-contact__lead">
              无论是 AI 工具的使用心得、合作想法，还是只是想聊聊，都欢迎联系我。
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="book-contact__row">
              <span className="book-contact__icon">
                <Mail className="w-4 h-4" />
              </span>
              <span>{CONTACT_EMAIL}</span>
            </a>
            {SOCIAL_ACCOUNTS.map((account) => (
              <a
                key={account.platform}
                href={account.href}
                target="_blank"
                rel="noopener noreferrer"
                className="book-contact__row"
              >
                <span className="book-contact__mark">{account.mark}</span>
                <span>{account.handle}</span>
              </a>
            ))}
            <div className="book-contact__cta">
              <p>想留一条长一点的留言？</p>
              <Link href="/contact" className="book-contact__link">
                去留言表单
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ),
      },
    ],
  };
}

/** 本地内容源 */
function localBookSource(): BookSource {
  return {
    cover: {
      variant: 'cover',
      body: (
        <div className="book-cover">
          <span className="book-cover__eyebrow">药企 QA 实战派 · 离线优先 AI 工具开发者</span>
          <h1 className="book-cover__title">
            会一点点AI
            <br />
            的大博
          </h1>
          <div className="book-cover__ornament" aria-hidden="true">
            <span className="book-cover__ornament-line" />
            <span className="book-cover__ornament-mark">✦</span>
            <span className="book-cover__ornament-line" />
          </div>
          <p className="book-cover__sub">安全、离线、能落地的 AI 工具实践</p>
          <p className="book-cover__meta">一线经验与本地 AI 实践 · 2026</p>
          <OpenBookButton />
          <p className="book-cover__hint">点击封面 · 拖动 · 或按 → 键翻开</p>
        </div>
      ),
    },
    titlePage: {
      variant: 'titlepage',
      body: (
        <div className="book-titlepage">
          <span className="book-titlepage__eyebrow">药企 QA 实战派 · 离线优先 AI 工具开发者</span>
          <h1 className="book-titlepage__title">会一点点AI的大博</h1>
          <p className="book-titlepage__sub">安全、离线、能落地的 AI 工具实践</p>
          <div className="book-titlepage__rule" />
          <p className="book-titlepage__meta">一线经验与本地 AI 实践</p>
          <p className="book-titlepage__meta">会一点点AI的大博 · 著</p>
          <p className="book-titlepage__meta">2026 年</p>
          <p className="book-titlepage__note">向右翻阅目录 →</p>
        </div>
      ),
    },
    chapters: [
      prefaceChapter(),
      ...WORK_ITEMS.map((work, index) => workChapter(work, index)),
      ...BLOG_POSTS.map((post, index) => postChapter(post, index)),
      contactChapter(),
    ],
    colophon: {
      chapter: '版权页',
      title: 'Colophon',
      body: (
        <div className="book-colophon">
          <p className="book-colophon__line">《会一点点AI的大博》</p>
          <p className="book-colophon__line">一线经验与本地 AI 实践 · 2026 年</p>
          <p className="book-colophon__line book-colophon__line--dim">
            本书内容持续更新中，页面以网站实时内容为准。
          </p>
          <Link href="/home" className="book-contact__link">
            回到网页版首页
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ),
    },
    backCover: {
      variant: 'backcover',
      body: (
        <div className="book-backcover">
          <span className="book-backcover__mark">AI</span>
          <p className="book-backcover__title">会一点点AI的大博</p>
          <p className="book-backcover__sub">感谢翻阅</p>
          <div className="book-backcover__rule" />
          <p className="book-backcover__meta">Personal Blog &amp; Portfolio · 2026</p>
        </div>
      ),
    },
  };
}

/**
 * 装配成书：内容源 → 书页 + 目录。
 *
 * 以后接接口时，只要换一个 BookSource，这里一行都不用改。
 */
export function buildBook(): { pages: BookPageSpec[]; toc: BookTocItem[] } {
  return assembleBook(localBookSource());
}
