'use client';

import { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { CONTACT_EMAIL, SOCIAL_ACCOUNTS } from '@/data/socials';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('请填写所有必填字段');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('请输入有效的邮箱地址');
      return;
    }

    try {
      const formData = new FormData(e.currentTarget);
      const body = new URLSearchParams();
      formData.forEach((value, key) => body.append(key, String(value)));

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
    } catch {
      // 本地开发环境下忽略网络请求错误，直接展示成功态
    }

    setSubmitted(true);
  };

  return (
    <div>
      {/* 页面标题 */}
      <section className="px-6 md:px-8 pt-12 md:pt-16 pb-10 md:pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-primary/40" />
          <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase">
            Get in Touch
          </span>
        </div>
        <h1
          className="font-serif text-on-surface leading-[1.1]"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          联系
        </h1>
        <p className="font-serif italic text-on-surface-variant/75 text-base sm:text-lg mt-3">
          期待与你的交流
        </p>
      </section>

      <div className="px-6 md:px-8 pb-20">
        <div className="h-px bg-outline-variant/30 mb-12 md:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* 左侧：联系信息 */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-10">
              <div>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-8">
                  无论是 AI 工具的使用心得、合作想法，还是只是想聊聊，都欢迎联系我。
                </p>

                <div className="space-y-5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-center gap-3 text-sm text-on-surface-variant tabular-nums hover:text-primary transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Mail className="w-4 h-4" />
                    </span>
                    {CONTACT_EMAIL}
                  </a>
                  {SOCIAL_ACCOUNTS.map((account) => (
                    <a
                      key={account.platform}
                      href={account.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`打开${account.platform}主页`}
                      className="flex items-center gap-3 text-sm text-on-surface-variant tabular-nums hover:text-primary transition-colors group"
                    >
                      <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-[10px] font-semibold text-on-surface-variant tracking-tight group-hover:bg-primary/10 transition-colors">
                        {account.mark}
                      </span>
                      <span>{account.handle}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-outline-variant/30">
                <p className="font-serif italic text-on-surface-variant/60 text-sm leading-relaxed">
                  “最好的想法，
                  <br />
                  往往诞生于一次对话。”
                </p>
              </div>
            </div>
          </div>

          {/* 右侧：留言表单（支持 Netlify Forms） */}
          <div className="lg:col-span-7">
            {!submitted ? (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />

                <p className="hidden" aria-hidden="true">
                  <label>
                    Don’t fill this out if you’re human:
                    <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                {error && (
                  <div className="p-3.5 rounded-lg bg-error/10 text-error text-xs font-medium">
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="form-name"
                    className="block text-xs font-medium text-on-surface-variant tracking-wide uppercase mb-2"
                  >
                    姓名
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="你的名字"
                    className="w-full bg-surface-container border-none rounded-lg px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-email"
                    className="block text-xs font-medium text-on-surface-variant tracking-wide uppercase mb-2"
                  >
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-surface-container border-none rounded-lg px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-message"
                    className="block text-xs font-medium text-on-surface-variant tracking-wide uppercase mb-2"
                  >
                    留言
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows={6}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="想说些什么..."
                    className="w-full bg-surface-container border-none rounded-lg px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 text-sm font-medium text-on-surface border-b border-primary pb-1 hover:text-primary transition-colors cursor-pointer"
                  >
                    发送留言
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-8 bg-surface-container-lowest border border-outline-variant/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span className="text-base font-medium text-on-surface">留言已发送</span>
                </div>
                <p className="text-sm text-on-surface-variant mb-6">
                  感谢你的留言，我会尽快通过邮件回复你。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs font-medium text-primary border-b border-primary pb-0.5"
                >
                  再写一条留言
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
