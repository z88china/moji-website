import type { ReactNode } from 'react';

export type BookPageVariant =
  | 'cover'
  | 'titlepage'
  | 'toc'
  | 'chapter'
  | 'plain'
  | 'blank'
  | 'backcover';

export interface BookTocItem {
  id: string;
  label: string;
  detail?: string;
  /** 0-based index into the flat page list */
  pageIndex: number;
  children?: BookTocItem[];
}

export interface BookPageSpec {
  key: string;
  variant?: BookPageVariant;
  /** small label above the title */
  eyebrow?: string;
  /** running header, e.g. the chapter a page belongs to */
  chapter?: string;
  /** fixed page header title */
  title?: string;
  body?: ReactNode;
}
