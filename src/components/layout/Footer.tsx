import { CONTACT_EMAIL, SOCIAL_ACCOUNTS } from '@/data/socials';

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/30 px-6 md:px-8 py-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs text-on-surface-variant">
          &copy; {new Date().getFullYear()} 会一点点AI的大博. 药企 QA 实战派 · 离线优先 AI 工具开发者
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs tabular-nums">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label={`发送邮件至 ${CONTACT_EMAIL}`}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            邮箱：{CONTACT_EMAIL}
          </a>
          {SOCIAL_ACCOUNTS.map((account) => (
            <a
              key={account.platform}
              href={account.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`打开${account.platform}主页`}
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary hover:underline transition-colors"
            >
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-surface-container px-1 text-[9px] font-semibold">
                {account.mark}
              </span>
              {account.handle}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
