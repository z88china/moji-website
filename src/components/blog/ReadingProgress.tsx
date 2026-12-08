'use client';

import { useEffect, useState } from 'react';

export default function ReadingProgress({
  targetSelector,
}: {
  targetSelector?: string;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;

      if (targetSelector) {
        const target = document.querySelector<HTMLElement>(targetSelector);
        if (target) {
          const rect = target.getBoundingClientRect();
          const elementTop = rect.top + window.scrollY;
          const totalScrollable = target.offsetHeight - window.innerHeight;

          if (totalScrollable <= 0) {
            setProgress(window.scrollY >= elementTop ? 100 : 0);
            return;
          }

          const current = window.scrollY - elementTop;
          setProgress(
            Math.min(100, Math.max(0, (current / totalScrollable) * 100)),
          );
          return;
        }
      }

      const scrollTop =
        window.scrollY || document.documentElement.scrollTop;
      const totalScrollable =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setProgress(
        totalScrollable <= 0
          ? 0
          : Math.min(
              100,
              Math.max(0, (scrollTop / totalScrollable) * 100),
            ),
      );
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [targetSelector]);

  return (
    <div
      role="progressbar"
      aria-label="文章阅读进度"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className="fixed inset-x-0 top-0 z-50 h-[3px] pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-primary via-[#D88758] to-success transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
