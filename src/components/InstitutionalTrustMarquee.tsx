import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { TRUST_ECOSYSTEM_ITEMS, type TrustEcosystemItem } from '../data/refineryData.ts';
import { ScrollReveal } from './MotionPrimitives.tsx';

function TrustLogoBadge({
  item,
  size = 'md',
}: {
  item: TrustEcosystemItem;
  size?: 'md' | 'lg';
}) {
  const surfaceClass =
    item.logoSurface === 'teal'
      ? 'bg-[#19b3ba] p-1'
      : item.logoSurface === 'navy'
        ? 'bg-[#010538] p-0.5'
        : item.logoSurface === 'photo'
          ? 'bg-[#121212] p-0'
          : 'bg-white p-1.5';

  const imgFit = item.logoSurface === 'photo' || item.logoSurface === 'navy' ? 'object-cover' : 'object-contain';
  const boxSize = size === 'lg' ? 'w-14 h-14' : 'w-12 h-12';

  return (
    <div
      className={`${boxSize} ${surfaceClass} rounded-lg shrink-0 border border-[#D4AF37]/45 shadow-sm overflow-hidden flex items-center justify-center`}
    >
      <img
        src={item.logoSrc}
        alt={item.name}
        referrerPolicy="no-referrer"
        className={`w-full h-full ${imgFit}`}
      />
    </div>
  );
}

export function InstitutionalTrustMarquee() {
  const { navigate } = useApp();
  const [selectedItem, setSelectedItem] = useState<TrustEcosystemItem>(TRUST_ECOSYSTEM_ITEMS[0]);

  const renderTrack = (copyKey: 'a' | 'b') =>
    TRUST_ECOSYSTEM_ITEMS.map((item) => {
      const active = selectedItem.id === item.id;
      return (
        <button
          key={`${copyKey}-${item.id}`}
          type="button"
          onClick={() => setSelectedItem(item)}
          className={`group shrink-0 w-[300px] sm:w-[330px] p-4 rounded-xl border text-left transition-all duration-200 flex items-center gap-3.5 ${
            active
              ? 'border-[#D4AF37] bg-[#181611] dark:bg-[#1B1810] text-white shadow-[0_8px_28px_rgba(212,175,55,0.18)]'
              : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] hover:border-[#D4AF37]/70 hover:-translate-y-0.5'
          }`}
        >
          <TrustLogoBadge item={item} size="md" />

          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <p
                className={`font-display font-bold text-xs tracking-wide truncate transition-colors ${
                  active
                    ? 'text-[#F7E594]'
                    : 'text-[#121212] dark:text-white group-hover:text-[#0B5D3B] dark:group-hover:text-[#F3DF8D]'
                }`}
              >
                {item.shortTitle}
              </p>
              <span
                className={`font-mono-tabular text-[10px] shrink-0 ${
                  active ? 'text-[#D4AF37]' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {item.credentialCode}
              </span>
            </div>
            <p
              className={`text-[11px] truncate ${
                active ? 'text-zinc-200' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {item.roleLine}
            </p>
            <p
              className={`text-[10px] font-medium truncate ${
                active ? 'text-[#D4AF37]' : 'text-[#0B5D3B] dark:text-[#D4AF37]/85'
              }`}
            >
              {item.category} · Click to inspect
            </p>
          </div>
        </button>
      );
    });

  return (
    <section
      aria-label="Regulatory Oversight, Standards & Global Trade Ecosystem"
      className="relative overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#F4F2EC] dark:bg-[#0B0B0B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-6">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Regulatory Oversight, Standards &amp; Global Trade Ecosystem
            </p>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#121212] dark:text-white mt-1">
              Trusted Across Statutory Regulators, Standards Bodies, Mine Sites &amp; Global Bullion Desks
            </h2>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 md:text-right max-w-sm">
            Hover to pause · Select any institution or corridor emblem below to review compliance scope
          </p>
        </ScrollReveal>

        {/* Single-Row Continuous Metallic Marquee Strip */}
        <div className="trust-marquee-wrapper relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-[#F4F2EC] dark:from-[#0B0B0B] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-[#F4F2EC] dark:from-[#0B0B0B] to-transparent"
          />

          <div className="animate-trust-marquee gap-4 py-1">
            {renderTrack('a')}
            {renderTrack('b')}
          </div>
        </div>

        {/* Active Institutional Role & Compliance Detail Strip */}
        <div className="p-4 sm:p-5 rounded-xl border border-black/10 dark:border-[#D4AF37]/30 bg-white dark:bg-[#141414] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <TrustLogoBadge item={selectedItem} size="lg" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-semibold text-[#0B5D3B] dark:text-[#D4AF37] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {selectedItem.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{selectedItem.credentialCode}</span>
              </div>
              <h3 className="font-display font-bold text-sm sm:text-base text-[#121212] dark:text-white">
                {selectedItem.name}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-4xl">
                {selectedItem.summary}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(selectedItem.targetRoute)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B5D3B] hover:bg-[#0e7047] text-white font-semibold text-xs whitespace-nowrap shrink-0 transition"
          >
            <span>{selectedItem.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
