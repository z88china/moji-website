'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Chrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // 书本模式占满整个视口，不挂导航栏与页脚
  if (pathname === '/') {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto">{children}</main>
      <Footer />
    </>
  );
}
