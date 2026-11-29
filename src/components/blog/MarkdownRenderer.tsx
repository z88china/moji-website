'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import Image from 'next/image';
import 'highlight.js/styles/atom-one-dark.css';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="article-prose text-on-surface">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h2: ({ children }) => {
            const text = String(children);
            const id = slugify(text);
            return <h2 id={id}>{children}</h2>;
          },
          h3: ({ children }) => {
            const text = String(children);
            const id = slugify(text);
            return <h3 id={id}>{children}</h3>;
          },
          img: ({ src, alt }) => {
            if (typeof src !== 'string') return null;

            return (
              <figure className="my-8">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-container shadow-card">
                  <Image
                    src={src}
                    alt={alt ?? ''}
                    fill
                    sizes="(max-width: 1024px) 100vw, 768px"
                    className="object-contain"
                  />
                </div>
                {alt && (
                  <figcaption className="mt-3 text-center text-xs text-on-surface-variant">
                    {alt}
                  </figcaption>
                )}
              </figure>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
