export type BlogCategory =
  | '药企 AI 实战'
  | '本地部署与离线工具'
  | '工作流沉淀'
  | 'AI 方法论';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readTime: string;
  pinned?: boolean;
  content: string;
}

export interface WorkItem {
  id: string;
  title: string;
  slug: string;
  tagline?: string;
  summary: string;
  coverImage: string;
  category: string;
  scenario: string;
  painPoint?: string;
  offlineSolution?: string;
  practicalValue?: string;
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
  previews?: {
    image: string;
    caption: string;
  }[];
}
