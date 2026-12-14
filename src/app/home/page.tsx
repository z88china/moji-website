import type { Metadata } from 'next';
import HomeContent from '@/components/home/HomeContent';

export const metadata: Metadata = {
  title: { absolute: '会一点点AI的大博 | 药企 QA 实战派 · 离线优先 AI 工具开发者' },
  description:
    '把十年的药企合规经验，做成断网也能用的 AI 工具。专注医药与传统制造一线痛点，分享本地大模型部署、离线实用小工具与工作流沉淀。',
};

export default function HomePage() {
  return <HomeContent />;
}
