'use client';

import { createContext, useContext } from 'react';
import type { BookTocItem } from '@/types/book';

interface BookActionsValue {
  openBook: () => void;
  goToPage: (pageIndex: number) => void;
  isOpen: boolean;
}

const BookActionsContext = createContext<BookActionsValue | null>(null);

export function BookActionsProvider({
  value,
  children,
}: {
  value: BookActionsValue;
  children: React.ReactNode;
}) {
  return <BookActionsContext.Provider value={value}>{children}</BookActionsContext.Provider>;
}

export function useBookActions(): BookActionsValue {
  const ctx = useContext(BookActionsContext);
  if (!ctx) throw new Error('useBookActions 必须在 BookActionsProvider 内部使用');
  return ctx;
}

/** 封面上的「翻开」按钮 */
export function OpenBookButton({ label = '翻开这本书' }: { label?: string }) {
  const { openBook } = useBookActions();
  return (
    <button type="button" onClick={openBook} className="book-cover__open">
      {label}
    </button>
  );
}

/** 目录列表，点击跳转到对应书页 */
export function BookTocList({
  items,
  variant = 'panel',
}: {
  items: BookTocItem[];
  variant?: 'panel' | 'page';
}) {
  const { goToPage } = useBookActions();

  return (
    <ul className={`book-toc book-toc--${variant}`}>
      {items.map((item) => (
        <li key={item.id} className="book-toc__item">
          <button type="button" className="book-toc__link" onClick={() => goToPage(item.pageIndex)}>
            <span className="book-toc__label">{item.label}</span>
            {item.detail && <span className="book-toc__detail">{item.detail}</span>}
          </button>
          {item.children && item.children.length > 0 && (
            <BookTocList items={item.children} variant={variant} />
          )}
        </li>
      ))}
    </ul>
  );
}
