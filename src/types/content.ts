export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  category: '工具推荐' | '教程指南' | '实战案例' | 'AI 趋势';
  tags: string[];
  publishedAt: string;
  readTime: string;
  content: string;
}

export interface WorkItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  scenario: string;
  tags: string[];
  link?: string;
  background: string;
  solutions: {
    step: number;
    title: string;
    description: string;
  }[];
  previewImage?: string;
  previewCaption?: string;
}
