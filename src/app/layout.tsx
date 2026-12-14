import type { Metadata } from 'next';
import { Lora, Noto_Sans_SC, Noto_Serif_SC } from 'next/font/google';
import './globals.css';
import Chrome from '@/components/layout/Chrome';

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
    default: '会一点点AI的大博 | 药企 QA 实战派 · 离线优先 AI 工具开发者',
    template: '%s | 会一点点AI的大博',
  },
  description:
    '把十年的药企合规经验，做成断网也能用的 AI 工具。专注医药与传统制造一线痛点，分享本地大模型部署、离线实用小工具与工作流沉淀。',
  keywords: ['药企 QA', 'GMP', '本地大模型', '离线工具', 'AI 工作流', '个人博客'],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: '会一点点AI的大博',
    title: '会一点点AI的大博 | 药企 QA 实战派 · 离线优先 AI 工具开发者',
    description:
      '把十年的药企合规经验，做成断网也能用的 AI 工具。专注医药与传统制造一线痛点，分享本地大模型部署、离线实用小工具与工作流沉淀。',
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
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
