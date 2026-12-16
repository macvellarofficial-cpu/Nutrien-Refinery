import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LIVE_STATISTICS } from '../data/refineryData.ts';
import { useApp } from '../context/AppContext.tsx';
import { ScrollReveal } from './MotionPrimitives.tsx';

gsap.registerPlugin(ScrollTrigger);

export function LiveStatsSection() {
  const { t } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(LIVE_STATISTICS.map((s) => s.value));
  const [progressWidths, setProgressWidths] = useState<number[]>(LIVE_STATISTICS.map(() => 100));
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
        const obj = LIVE_STATISTICS.reduce<Record<string, number>>((acc, _, i) => {
          acc[`k${i}`] = 0;
          acc[`p${i}`] = 0;
          return acc;
        }, {});
        const targets = LIVE_STATISTICS.reduce<Record<string, number>>((acc, s, i) => {
          acc[`k${i}`] = s.value;
          acc[`p${i}`] = [88, 95, 82, 91, 86][i] ?? 85;
          return acc;
        }, {});

        gsap.to(obj, {
          ...targets,
          duration: 1.5,
          ease: 'power3.out',
          onUpdate: () => {
            setCounts(LIVE_STATISTICS.map((_, i) => Math.round(obj[`k${i}`])));
            setProgressWidths(LIVE_STATISTICS.map((_, i) => Math.round(obj[`p${i}`])));
          },
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-b border-black/10 dark:border-white/10 bg-white dark:bg-[#141414]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Audited Operational Track Record
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white mt-1">
              {t.sections.liveStatsTitle}
            </h2>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Verified Kampala refining, laboratory assays, and global bullion shipments
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          {LIVE_STATISTICS.map((stat, idx) => (
            <ScrollReveal
              key={stat.id}
              direction="up"
              delay={idx * 0.06}
              className="luxury-card p-5 rounded-xl border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#1A1A1A] hover:border-[#D4AF37]/60 flex flex-col justify-between gap-3"
            >
              <div>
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
              <div className="h-1 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0B5D3B] to-[#D4AF37]"
                  style={{ width: `${progressWidths[idx]}%` }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
