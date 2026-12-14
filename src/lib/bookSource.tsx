import { BookTocList } from '@/components/book/BookActions';
import { paginateFlow, splitBlocks, type FlowItem } from './bookBlocks';
import { shortTitle } from './bookSections';
import type { BookPageSpec, BookPageVariant, BookTocItem } from '@/types/book';
import type { ReactNode } from 'react';
import BookMarkdown from '@/components/book/BookMarkdown';

/* ==========================================================================
 * 书籍内容源契约
 *
 * 现在的内容来自本地的 BLOG_POSTS / WORK_ITEMS；以后接接口（CMS、自建 API、RSS）
 * 时，只要把数据映射成这里的形状，就能直接变成书页 —— 分页、页眉页脚、页码、
 * 目录、章扉页落位，全部由 assembleBook 负责，内容源只管给内容。
 *
 * 一个内容源长这样：
 *
 *   const source: BookSource = {
 *     cover:     { variant: 'cover', body: <Cover /> },
 *     titlePage: { variant: 'titlepage', body: <TitlePage /> },
 *     chapters: [
 *       {
 *         id: 'post-1', label: '第一章 · 标题', kind: 'post',
 *         opener:  { variant: 'chapter', chapter: '第一章', title: '标题', body: <Opener /> },
 *         intro:   { chapter: '第一章', title: '导读', body: <Intro /> },
 *         sections: [{ title: '小节名', markdown: '## 小节名\n\n正文…' }],
 *       },
 *     ],
 *     colophon:  { chapter: '版权页', title: 'Colophon', body: <Colophon /> },
 *     backCover: { variant: 'backcover', body: <BackCover /> },
 *   };
 * ========================================================================== */

/** 目录锚点：id 用于跳转，label 是目录里显示的字 */
export interface BookAnchor {
  id: string;
  label: string;
}

/** 小节（正文的一部分，会被流式分页） */
export interface BookSection {
  /** 小节标题：默认作为 `## 标题` 写进正文，页眉也用它 */
  title?: string;
  /** 标题是否写进正文，默认 true；false 时只做页眉（作品背景这种整块内容用） */
  headingInBody?: boolean;
  /** 这一节第一页顶部额外的内容（作品背景页的导语）。
   *  它不在 Markdown 里，所以必须同时给出高度，分页器才会给它留位置。 */
  lead?: { body: ReactNode; height: number };
  /** 小节正文（Markdown） */
  markdown: string;
  /** 目录锚点 */
  anchor?: BookAnchor;
}

/** 固定版式的一页 */
export interface BookPageDraft {
  /** 版式，默认 plain */
  variant?: BookPageVariant;
  /** 页眉左边的小字 */
  chapter?: string;
  /** 页眉右边的标题 */
  title?: string;
  /** 目录锚点 */
  anchor?: BookAnchor;
  body: ReactNode;
}

/** 一章 */
export interface BookChapter {
  id: string;
  /** 目录显示名，同时是正文页眉上的章名 */
  label: string;
  /** 目录副信息 */
  detail?: string;
  kind: 'preface' | 'post' | 'work' | 'contact';
  /** 章扉页 */
  opener?: BookPageDraft;
  /** 章扉页之后、正文之前的一页（导读 / 概要） */
  intro?: BookPageDraft;
  /** 正文小节 */
  sections?: BookSection[];
  /** 正文之后的固定版式页（解决方案 / 效果展示…） */
  pages?: BookPageDraft[];
  /** 本章之前插一张留白页（真书里正文与后记之间的空白） */
  blankBefore?: boolean;
  /** 章扉页必须落在右页 */
  recto?: boolean;
}

/** 一本书的内容源 */
export interface BookSource {
  /** 封面 */
  cover: BookPageDraft;
  /** 扉页 */
  titlePage: BookPageDraft;
  /** 章节，按书中顺序 */
  chapters: BookChapter[];
  /** 版权页 */
  colophon: BookPageDraft;
  /** 封底（必须是最后一页，且落在右页） */
  backCover: BookPageDraft;
}

/** 留白页（真书里的空白页） */
function blankPage(index: number): BookPageSpec {
  return { key: `blank-${index}`, variant: 'blank', body: null };
}

/**
 * 把内容源装配成书页与目录。
 *
 * 排版规则全在这里：章扉页落在右页、小节之间流式续排、页眉标「（续）」、
 * 目录两级、页码。内容源只负责给内容，怎么排是排版器的事。
 */
export function assembleBook(source: BookSource): { pages: BookPageSpec[]; toc: BookTocItem[] } {
  const pages: BookPageSpec[] = [];
  const toc: BookTocItem[] = [];

  const push = (draft: BookPageDraft, key: string): BookPageSpec => {
    const page: BookPageSpec = {
      key,
      variant: draft.variant ?? 'plain',
      chapter: draft.chapter,
      title: draft.title,
      body: draft.body,
    };
    pages.push(page);
    return page;
  };

  // 书的框架：封面 → 扉页 → 目录（目录正文稍后回填）
  push(source.cover, 'cover');
  push(source.titlePage, 'titlepage');
  pages.push({ key: 'toc', variant: 'toc', body: null });

  for (const chapter of source.chapters) {
    if (chapter.blankBefore) pages.push(blankPage(pages.length));
    // 章扉页要落在右页：当前是奇数页时补一张留白
    if (chapter.recto && pages.length % 2 !== 0) pages.push(blankPage(pages.length));

    const startIndex = pages.length;
    const children: BookTocItem[] = [];

    if (chapter.opener) push(chapter.opener, `${chapter.id}-opener`);
    if (chapter.intro) {
      push(chapter.intro, `${chapter.id}-intro`);
      if (chapter.intro.anchor) {
        children.push({
          id: chapter.intro.anchor.id,
          label: chapter.intro.anchor.label,
          pageIndex: pages.length - 1,
        });
      }
    }

    // 正文：Markdown 小节流式续排，一页排满接着排下一节
    if (chapter.sections && chapter.sections.length > 0) {
      const sections = chapter.sections;
      const flowItems: FlowItem[] = [];
      sections.forEach((section, index) => {
        if (section.title && section.headingInBody !== false) {
          flowItems.push({ text: `## ${section.title}`, section: index });
        }
        splitBlocks(section.markdown).forEach((text) => {
          flowItems.push({ text, section: index });
        });
      });
      // 首页要留给非 Markdown 内容的位置（作品背景页顶部的导语）
      const reserve = sections[0]?.lead?.height ?? 0;
      const flowPages = paginateFlow(flowItems, reserve);
      // 每个小节第一次出现在第几页
      const sectionFirstPage = new Map<number, number>();
      flowPages.forEach((flowPage, flowIndex) => {
        const section = sections[flowPage.section];
        if (!sectionFirstPage.has(flowPage.section)) {
          sectionFirstPage.set(flowPage.section, pages.length);
        }
        pages.push({
          key: `${chapter.id}-p${flowIndex}`,
          chapter: chapter.label,
          title: section.title
            ? shortTitle(section.title, 20) + (flowPage.sectionStart ? '' : '（续）')
            : undefined,
          body: (
            <div className="book-section">
              {flowPage.sectionStart && section.lead ? section.lead.body : null}
              <BookMarkdown content={flowPage.markdown} />
            </div>
          ),
        });
      });
      sections.forEach((section, index) => {
        if (section.anchor) {
          children.push({
            id: section.anchor.id,
            label: section.anchor.label,
            pageIndex: sectionFirstPage.get(index) ?? startIndex,
          });
        }
      });
    }

    // 正文之后的固定版式页（解决方案 / 效果展示…）
    (chapter.pages ?? []).forEach((draft, index) => {
      push(draft, `${chapter.id}-x${index}`);
      if (draft.anchor) {
        children.push({
          id: draft.anchor.id,
          label: draft.anchor.label,
          pageIndex: pages.length - 1,
        });
      }
    });

    toc.push({
      id: chapter.id,
      label: chapter.label,
      detail: chapter.detail,
      pageIndex: startIndex,
      children: children.length > 0 ? children : undefined,
    });
  }

  // 后记：版权页 → 封底
  push(source.colophon, 'colophon');
  push(source.backCover, 'backcover');
  // 封底必须落在右页：总页数是偶数时，在版权页之前补一张留白。
  // 这样不管内容源以后加多少文章，结尾始终是「版权页 | 封底」。
  if (pages.length % 2 === 0) {
    pages.splice(pages.length - 2, 0, blankPage(pages.length - 2));
  }

  // 回填目录页（书内目录只列到「章」）
  const chapterToc = toc.map((item) => ({
    id: item.id,
    label: item.label,
    detail: item.detail,
    pageIndex: item.pageIndex,
  }));
  pages[2] = {
    key: 'toc',
    variant: 'toc',
    body: (
      <div className="book-tocpage">
        <span className="book-tocpage__eyebrow">Contents</span>
        <h2 className="book-tocpage__title">目录</h2>
        <BookTocList items={chapterToc} variant="page" />
        <p className="book-tocpage__hint">点击任意章节可直接跳转</p>
      </div>
    ),
  };

  return { pages, toc };
}
