'use client';

import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react';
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

function BookFigure(props: {
  src?: string;
  alt?: string;
  className: string;
  frameClassName: string;
  captionClassName: string;
  sizes: string;
}) {
  if (typeof props.src !== 'string') return null;
  return (
    <figure className={props.className}>
      <div className={props.frameClassName}>
        <Image
          src={props.src}
          alt={props.alt ?? ''}
          fill
          sizes={props.sizes}
          className="object-contain"
        />
      </div>
      {props.alt && <figcaption className={props.captionClassName}>{props.alt}</figcaption>}
    </figure>
  );
}

/** Markdown 里的图片是内联节点，这里渲染成 <figure>，必须能被 p 组件识别出来 */
function BookImg(props: ComponentProps<'img'>) {
  const src = typeof props.src === 'string' ? props.src : undefined;
  return (
    <BookFigure
      src={src}
      alt={props.alt}
      className="book-figure"
      frameClassName="book-figure__frame"
      captionClassName="book-figure__caption"
      sizes="(max-width: 767px) 88vw, 400px"
    />
  );
}

/** 段落里只要有图片，就必须降级成 div，否则 <figure> 会成为 <p> 的后代 */
function hasImageChild(children: ReactNode): boolean {
  const scan = (nodes: ReactNode, depth: number): boolean =>
    depth > 4
      ? false
      : Children.toArray(nodes).some((child) => {
          if (!isValidElement(child)) return false;
          if (child.type === BookImg) return true;
          const props = child.props as
            | { node?: { tagName?: string; type?: string }; children?: ReactNode }
            | undefined;
          const tag = props?.node?.tagName ?? props?.node?.type;
          if (tag === 'img') return true;
          // 图片可能被链接等内联标签包住，要再往里找一层
          return scan(props?.children, depth + 1);
        });
  return scan(children, 0);
}

/** 书页专用排版：比网页版更紧凑，保证一节内容尽量能装进一页 */
export default function BookMarkdown({ content }: { content: string }) {
  return (
    <div className="book-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h2: ({ children }) => <h2 id={slugify(String(children))}>{children}</h2>,
          h3: ({ children }) => <h3 id={slugify(String(children))}>{children}</h3>,
          img: BookImg,
          p: ({ children }) => {
            if (hasImageChild(children)) {
              return <div className="book-prose-figure-p">{children}</div>;
            }
            return <p>{children}</p>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
