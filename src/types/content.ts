export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  category: '方法手记' | '真实折腾';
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
  category: string;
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
  previews?: {
    image: string;
    caption: string;
  }[];
}
