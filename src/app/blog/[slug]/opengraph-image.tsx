import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { BLOG_POSTS } from '@/data/posts';

export const runtime = 'nodejs';
export const alt = '会一点点AI的大博文章分享图';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const fontPromise = readFile(
  path.join(process.cwd(), 'public/fonts/NotoSansSC-Regular.otf'),
);

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  const titleSegments = post
    ? post.title.match(/[^，,]+[，,]?/g) ?? [post.title]
    : ['文章未找到'];
  const fontData = await fontPromise;
  const fontBuffer = fontData.buffer.slice(
    fontData.byteOffset,
    fontData.byteOffset + fontData.byteLength,
  ) as ArrayBuffer;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          padding: '54px 62px',
          background:
            'linear-gradient(135deg, #FFF9F1 0%, #FBF3E7 58%, #F1E0CD 100%)',
          color: '#31251B',
          fontFamily: 'Noto Sans SC',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '-110px',
            top: '-140px',
            width: '480px',
            height: '480px',
            display: 'flex',
            borderRadius: '240px',
            background: 'rgba(201, 111, 61, 0.08)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '54px',
            bottom: '36px',
            display: 'flex',
            fontFamily: 'Georgia, serif',
            fontSize: '190px',
            fontWeight: 700,
            color: 'rgba(49, 37, 27, 0.035)',
          }}
        >
          AI
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderBottom: '1px solid rgba(49, 37, 27, 0.14)',
            paddingBottom: '24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '0.08em',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '12px',
                height: '12px',
                borderRadius: '12px',
                backgroundColor: '#C96F3D',
              }}
            />
            <span>FIELD NOTES / 个人工作与 AI</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '18px',
              color: 'rgba(49, 37, 27, 0.58)',
            }}
          >
            会一点点AI的大博
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            width: '920px',
            paddingTop: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              borderRadius: '999px',
              border: '1px solid rgba(201, 111, 61, 0.28)',
              backgroundColor: 'rgba(201, 111, 61, 0.08)',
              padding: '8px 18px',
              color: '#B95E32',
              fontSize: '20px',
              fontWeight: 600,
            }}
          >
            {post?.category ?? '文章'}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              fontSize: post && post.title.length > 20 ? '54px' : '60px',
              fontWeight: 700,
              lineHeight: 1.24,
              letterSpacing: '-0.025em',
            }}
          >
            {titleSegments.map((segment, index) => (
              <div key={`${segment}-${index}`} style={{ display: 'flex' }}>
                {segment}
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              width: '860px',
              color: 'rgba(49, 37, 27, 0.68)',
              fontSize: '25px',
              lineHeight: 1.55,
            }}
          >
            {post?.summary ?? '记录 AI 学习笔记、真实尝试与踩坑复盘。'}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(49, 37, 27, 0.14)',
            paddingTop: '22px',
            color: 'rgba(49, 37, 27, 0.55)',
            fontSize: '19px',
          }}
        >
          <span>药企质量管理人 · AI 实用主义者</span>
          <span style={{ color: '#C96F3D', fontWeight: 600 }}>
            {post?.readTime ?? '精选内容'}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Noto Sans SC',
          data: fontBuffer,
          weight: 400,
          style: 'normal',
        },
      ],
    },
  );
}
