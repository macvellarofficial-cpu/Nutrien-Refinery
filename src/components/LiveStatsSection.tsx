import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LIVE_STATISTICS } from '../data/refineryData.ts';
import { useApp } from '../context/AppContext.tsx';

gsap.registerPlugin(ScrollTrigger);

export function LiveStatsSection() {
  const { t } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(LIVE_STATISTICS.map((s) => s.value));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || animatedRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        animatedRef.current = true;
        const obj = LIVE_STATISTICS.reduce<Record<string, number>>((acc, s, i) => {
          acc[`k${i}`] = 0;
          return acc;
        }, {});
        const targets = LIVE_STATISTICS.reduce<Record<string, number>>((acc, s, i) => {
          acc[`k${i}`] = s.value;
          return acc;
        }, {});

        gsap.to(obj, {
          ...targets,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            setCounts(LIVE_STATISTICS.map((_, i) => Math.round(obj[`k${i}`])));
          },
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-y border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Verified Refinery Metrics
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white mt-1">
              {t.sections.liveStatsTitle}
            </h2>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Audited processing, assaying, and international trade volume
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {LIVE_STATISTICS.map((stat, idx) => (
            <div
              key={stat.id}
              className="p-5 rounded-lg border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#1D1D1D]"
            >
              <p className="font-mono-tabular font-extrabold text-2xl sm:text-3xl text-[#0B5D3B] dark:text-[#D4AF37]">
                {counts[idx].toLocaleString('en-US')}
                {stat.suffix}
              </p>
              <p className="font-display font-bold text-sm text-[#121212] dark:text-white mt-2">
                {stat.label}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                {stat.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
