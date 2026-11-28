'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: '首页' },
  { href: '/about', label: '关于' },
  { href: '/blog', label: '文章' },
  { href: '/works', label: '作品' },
  { href: '/contact', label: '联系' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-4 md:py-5">
        <Link
          href="/"
          className="font-serif text-xl font-bold text-on-surface tracking-tight"
          onClick={() => setMobileMenuOpen(false)}
        >
          会一点点AI的大博<span className="text-primary">.</span>
        </Link>

        {/* 桌面端导航 */}
        <nav className="hidden md:flex items-center gap-8" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-on-surface border-b border-primary pb-0.5'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 移动端汉堡按钮 */}
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-on-surface-variant hover:text-on-surface transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="切换导航菜单"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* 移动端折叠菜单 */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden px-6 pb-6 pt-2 bg-background border-b border-outline-variant/40 space-y-3"
          aria-label="移动端导航"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-base font-medium transition-colors ${
                  active
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
