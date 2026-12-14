import type { Metadata } from 'next';
import Book from '@/components/book/Book';
import { buildBook } from '@/lib/bookContent';

export const metadata: Metadata = {
  title: { absolute: '会一点点AI的大博 | 交互书本' },
  description: '以交互书本方式翻阅会一点点AI的大博的文章、实践作品与个人背景。',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: '会一点点AI的大博',
    title: '会一点点AI的大博 | 交互书本',
    description: '以交互书本方式翻阅文章、实践作品与个人背景。',
  },
};

export default function HomePage() {
  const { pages, toc } = buildBook();

  return <Book pages={pages} toc={toc} siteTitle="会一点点AI的大博" />;
}
