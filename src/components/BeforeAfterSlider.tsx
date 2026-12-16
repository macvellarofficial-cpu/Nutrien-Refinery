import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { OFFICIAL_ASSETS } from '../data/refineryData.ts';

const COMPARISON_SETS = [
  {
    id: 'dust-to-shots',
    title: 'Alluvial Gold Dust → Purified Fine Grain Shots',
    beforeLabel: 'Incoming Raw Alluvial Gold',
    beforeMeta: 'Unrefined mineral feed · ~860‰–910‰',
    beforeSrc: OFFICIAL_ASSETS.alluvialDust,
    afterLabel: 'Refined Electrolytic Shots',
    afterMeta: 'Purified refinery grain · 999.9‰ Au',
    afterSrc: OFFICIAL_ASSETS.goldGranules,
  },
  {
    id: 'dore-to-kilo',
    title: 'Cast Doré Bar → Serialized Bullion Kilobar',
    beforeLabel: 'Primary Cast Doré Bars',
    beforeMeta: 'Homogenized smelter feed · ~920‰–960‰',
    beforeSrc: OFFICIAL_ASSETS.handDoreBars,
    afterLabel: 'Stamped Investment Kilobars',
    afterMeta: 'Mint-finished trade bullion · 995.0‰ / 999.9‰',
    afterSrc: OFFICIAL_ASSETS.stampedKiloBarsA,
  },
];

export function BeforeAfterSlider() {
  const [setIdx, setSetIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(50);
  const active = COMPARISON_SETS[setIdx];

  return (
    <div className="rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] p-6 space-y-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
            Refining Transformation Comparison
          </p>
          <h3 className="font-display font-bold text-lg sm:text-xl text-[#121212] dark:text-white mt-0.5">
            {active.title}
          </h3>
        </div>
        <div className="flex gap-2">
          {COMPARISON_SETS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSetIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                idx === setIdx
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#121212]'
                  : 'border-black/10 dark:border-white/15 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {idx === 0 ? 'Dust → Shots' : 'Doré → Kilobar'}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Split Viewport */}
      <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden select-none bg-black border border-white/10">
        {/* After Layer (Full Background) */}
        <img
          src={active.afterSrc}
          alt={active.afterLabel}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Layer (Clipped by Split %) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <img
            src={active.beforeSrc}
            alt={active.beforeLabel}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Contrast Scrims & Labels */}
        <div className="absolute bottom-3 left-3 px-3 py-2 rounded-lg bg-black/75 luxury-glass text-white text-xs pointer-events-none">
          <p className="font-bold text-[#F3DF8D]">BEFORE · {active.beforeLabel}</p>
          <p className="text-[11px] text-zinc-300">{active.beforeMeta}</p>
        </div>

        <div className="absolute bottom-3 right-3 px-3 py-2 rounded-lg bg-black/75 luxury-glass text-white text-xs text-right pointer-events-none">
          <p className="font-bold text-emerald-400">AFTER · {active.afterLabel}</p>
          <p className="text-[11px] text-zinc-300">{active.afterMeta}</p>
        </div>

        {/* Vertical Gold Divider Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${splitPct}%` }}
          className="absolute top-0 bottom-0 w-[2px] bg-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.9)] pointer-events-none"
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible Full-Area Range Control */}
        <input
          type="range"
          min={5}
          max={95}
          value={splitPct}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          aria-label="Slide to compare raw input versus refined output"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>
    </div>
  );
}
