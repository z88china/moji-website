/**
 * 把一篇文章的 Markdown 正文按二级标题（##）切成若干小节。
 * 每个小节会成为书里独立的一页，标题固定在页眉，正文放在页内。
 */

export interface BookSection {
  title: string;
  body: string;
}

const FENCE_RE = /^\s*(```|~~~)/;

export function splitByH2(markdown: string): BookSection[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const sections: BookSection[] = [];

  let title = '';
  let buffer: string[] = [];
  let inFence = false;

  const flush = () => {
    const body = buffer.join('\n').trim();
    if (body || title) {
      sections.push({ title, body });
    }
    buffer = [];
  };

  for (const line of lines) {
    if (FENCE_RE.test(line)) inFence = !inFence;

    // 只匹配二级标题；三级标题（###）不会被切开
    if (!inFence && /^##\s+\S/.test(line)) {
      flush();
      title = line.replace(/^##\s+/, '').trim();
      continue;
    }

    buffer.push(line);
  }

  flush();

  return sections.filter((section, index) => index === 0 || section.title !== '' || section.body !== '');
}

/** 取小节标题里用于页眉的短文本 */
export function shortTitle(title: string, max = 18): string {
  const clean = title.replace(/[\u3000-\u303f]/g, '').trim();
  return clean.length > max ? `${clean.slice(0, max)}…` : clean;
}
