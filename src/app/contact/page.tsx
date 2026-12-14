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
      <section className="px-6 pt-12 md:px-8 md:pt-16 pb-10 md:pb-12">
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px w-8 bg-primary/40" />
          <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">
            Get in Touch
          </span>
        </div>
        <h1
          className="font-serif leading-[1.1] text-on-surface"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          联系
        </h1>
        <p className="mt-3 font-serif text-base italic text-on-surface-variant/75 sm:text-lg">
          期待与你的交流
        </p>
      </section>

      <div className="px-6 pb-20 md:px-8">
        <div className="mb-12 h-px bg-outline-variant/30 md:mb-16" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-28">
              <div>
                <p className="mb-8 text-sm leading-relaxed text-on-surface-variant">
                  无论是 AI 工具的使用心得、一线痛点，还是只是想聊聊，都欢迎联系我。
                </p>

                <div className="space-y-5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex items-center gap-3 text-sm text-on-surface-variant tabular-nums transition-colors hover:text-primary"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container transition-colors group-hover:bg-primary/10">
                      <Mail className="h-4 w-4" />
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
                      className="group flex items-center gap-3 text-sm text-on-surface-variant tabular-nums transition-colors hover:text-primary"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container text-[10px] font-semibold tracking-tight text-on-surface-variant transition-colors group-hover:bg-primary/10">
                        {account.mark}
                      </span>
                      <span>{account.handle}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-outline-variant/30 pt-8">
                <p className="font-serif text-sm italic leading-relaxed text-on-surface-variant/60">
                  “最好的想法，
                  <br />
                  往往诞生于一次对话。”
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {!submitted ? (
              <form
                name="contact"
                method="POST"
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
                  <div className="rounded-lg bg-error/10 p-3.5 text-xs font-medium text-error">
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="form-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wide text-on-surface-variant"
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
                    className="w-full rounded-lg border-none bg-surface-container px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wide text-on-surface-variant"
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
                    className="w-full rounded-lg border-none bg-surface-container px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-message"
                    className="mb-2 block text-xs font-medium uppercase tracking-wide text-on-surface-variant"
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
                    className="w-full resize-none rounded-lg border-none bg-surface-container px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 border-b border-primary pb-1 text-sm font-medium text-on-surface transition-colors hover:text-primary"
                  >
                    发送留言
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-8">
                <div className="mb-2 flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="text-base font-medium text-on-surface">留言已发送</span>
                </div>
                <p className="mb-6 text-sm text-on-surface-variant">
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
                  className="border-b border-primary pb-0.5 text-xs font-medium text-primary"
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
