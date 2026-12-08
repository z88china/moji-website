import type { Metadata } from 'next';
import { Lora, Noto_Sans_SC, Noto_Serif_SC } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://z88-website.netlify.app',
  ),
  title: {
    default: '会一点点AI的大博 | AI 学习与实践记录',
    template: '%s | 会一点点AI的大博',
  },
  description: '面向 AI 入门者和 AI 生成探索者的个人博客，分享实用 AI 工具推荐、提示词分享与 AI 作品集。',
  keywords: ['AI 工具', '效率提升', '提示词分享', 'AI 学习', '个人博客', '作品集'],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: '会一点点AI的大博',
    title: '会一点点AI的大博 | AI 学习与实践记录',
    description: '记录学习心得、实战案例和工具推荐，帮助更多人轻松上手 AI。',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${lora.variable} ${notoSerifSC.variable} ${notoSansSC.variable}`}
    >
      <body className="bg-background text-on-surface font-sans min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
