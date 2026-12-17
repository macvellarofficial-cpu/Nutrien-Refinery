import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Download, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';
import { useApp, type MetalBenchmark } from '../context/AppContext.tsx';
import {
  downloadAssayCertificate,
  downloadCorporateProfile,
  downloadExportDossier,
  downloadKycChecklist,
} from '../lib/documents.ts';
import { ScrollReveal } from './MotionPrimitives.tsx';

const PURITY_PRESETS = [
  { label: '24K Fine Bullion (999.9‰)', ratio: 0.9999 },
  { label: '995.0‰ Trade Kilobar', ratio: 0.995 },
  { label: '22K Doré (916.7‰)', ratio: 0.9167 },
  { label: '21K Regional Doré (875.0‰)', ratio: 0.875 },
  { label: '18K Alloy (750.0‰)', ratio: 0.75 },
];

const METAL_ORDER: Array<'XAU' | 'XAG' | 'XPT' | 'XPD'> = ['XAU', 'XAG', 'XPT', 'XPD'];
const DAY_LABELS = ['D-6', 'D-5', 'D-4', 'D-3', 'D-2', 'Yesterday', 'Spot'];

function MetalTrendChart({ metal }: { metal: MetalBenchmark }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const data = metal.history7d;
  const min = Math.min(...data) * 0.996;
  const max = Math.max(...data) * 1.004;
  const span = Math.max(0.01, max - min);

  const w = 420;
  const h = 128;
  const padX = 14;
  const padY = 16;

  const points = data.map((val, i) => {
    const x = padX + (i / (data.length - 1)) * (w - padX * 2);
    const y = h - padY - ((val - min) / span) * (h - padY * 2);
    return { x, y, val };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${h} L ${points[0].x.toFixed(1)} ${h} Z`;
  const activePoint = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];
  const activeDay = hoverIdx !== null ? DAY_LABELS[hoverIdx] : DAY_LABELS[DAY_LABELS.length - 1];

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
        <span className="text-zinc-500">7-Session Benchmark Curve ({metal.symbol})</span>
        <span className="font-mono-tabular font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
          {activeDay}: ${activePoint.val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/oz
        </span>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-32 overflow-visible cursor-crosshair touch-pan-y">
        <defs>
          <linearGradient id={`area-${metal.symbol}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <line x1={padX} y1={padY} x2={w - padX} y2={padY} stroke="currentColor" className="text-black/5 dark:text-white/10" strokeDasharray="3 3" />
        <line x1={padX} y1={h / 2} x2={w - padX} y2={h / 2} stroke="currentColor" className="text-black/5 dark:text-white/10" strokeDasharray="3 3" />

        <path d={areaPath} fill={`url(#area-${metal.symbol})`} />
        <motion.path
          key={metal.symbol}
          d={linePath}
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.25 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7 }}
        />

        {hoverIdx !== null && (
          <line
            x1={activePoint.x}
            y1={6}
            x2={activePoint.x}
            y2={h}
            stroke="#D4AF37"
            strokeOpacity="0.45"
            strokeDasharray="2 2"
          />
        )}

        {points.map((pt, idx) => (
          <g key={idx}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoverIdx === idx ? 5 : 3}
              fill={hoverIdx === idx ? '#F3DF8D' : '#D4AF37'}
              className="transition-all"
            />
            <rect
              x={pt.x - 24}
              y={0}
              width={48}
              height={h}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              onClick={() => setHoverIdx(idx)}
              onTouchStart={() => setHoverIdx(idx)}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function GoldCalculator() {
  const { goldSpot, refreshGoldSpot, setQuoteModalOpen, setActiveQuoteService } = useApp();
  const [selectedMetal, setSelectedMetal] = useState<'XAU' | 'XAG' | 'XPT' | 'XPD'>('XAU');
  const [weight, setWeight] = useState<number>(1000);
  const [unit, setUnit] = useState<'g' | 'oz' | 'kg'>('g');
  const [purity, setPurity] = useState<number>(0.995);
  const [currency, setCurrency] = useState<string>('USD');

  const activeMetal = goldSpot.metals?.[selectedMetal] ?? {
    symbol: 'XAU',
    name: 'Gold',
    usdPerOz: goldSpot.spotUsdPerOz,
    usdPerGram: goldSpot.spotUsdPerGram,
    changePct24h: 0.68,
    history7d: [goldSpot.spotUsdPerOz],
  };

  const grams = unit === 'g' ? weight : unit === 'oz' ? weight * 31.1034768 : weight * 1000;
  const fineGrams = grams * purity;
  const usdValue = fineGrams * activeMetal.usdPerGram;
  const fxRate = goldSpot.fxRates[currency] ?? 1;
  const convertedValue = usdValue * fxRate;

  const formattedConverted =
    currency === 'UGX'
      ? `UGX ${Math.round(convertedValue).toLocaleString('en-US')}`
      : `${currency} ${convertedValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="space-y-8">
      {/* 4 Precious Metals Spot Strip (XAU · XAG · XPT · XPD) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {METAL_ORDER.map((sym, idx) => {
          const m = goldSpot.metals?.[sym];
          if (!m) return null;
          const isSelected = selectedMetal === sym;
          const isUp = m.changePct24h >= 0;
          return (
            <ScrollReveal key={sym} direction="up" delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setSelectedMetal(sym)}
                className={`w-full p-3.5 sm:p-4 rounded-xl border text-left transition luxury-card min-w-0 ${
                  isSelected
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10 dark:bg-[#D4AF37]/12 shadow-[0_10px_30px_rgba(212,175,55,0.12)]'
                    : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="font-display font-bold text-[#121212] dark:text-white">
                    {m.name} <span className="font-mono-tabular text-zinc-500">({m.symbol})</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 font-mono-tabular text-[11px] font-semibold ${
                      isUp ? 'text-[#0B5D3B] dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isUp ? '+' : ''}
                    {m.changePct24h.toFixed(2)}%
                  </span>
                </div>
                <p className="font-mono-tabular font-extrabold text-lg sm:text-xl text-[#121212] dark:text-[#F3DF8D] mt-2">
                  ${m.usdPerOz.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  <span className="text-[11px] font-normal text-zinc-500"> / oz</span>
                </p>
                <p className="font-mono-tabular text-[11px] text-zinc-500 mt-0.5">
                  ${m.usdPerGram.toFixed(2)} / g
                </p>
              </button>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Chart & FX Benchmark Card */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#161616] space-y-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
                {activeMetal.name} ({activeMetal.symbol}) Spot Benchmark
              </p>
              <p className="font-mono-tabular font-extrabold text-2xl sm:text-4xl text-[#121212] dark:text-white mt-1.5">
                ${activeMetal.usdPerOz.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="text-sm font-normal text-zinc-500"> / troy oz</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refreshGoldSpot()}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-black/10 dark:border-white/15 hover:border-[#D4AF37] transition shrink-0"
              title="Refresh live precious metals feed"
              aria-label="Refresh live precious metals feed"
            >
              <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>

          <MetalTrendChart metal={activeMetal} />

          <div className="space-y-2 pt-1">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">
              {activeMetal.symbol} Settlement Currency Benchmarks (per oz)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono-tabular">
              {Object.entries(goldSpot.fxRates).map(([code, rate]) => (
                <div
                  key={code}
                  className="px-2.5 py-2 rounded-lg border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#111111]"
                >
                  <span className="text-zinc-500 block text-[10px]">{code}</span>
                  <span className="font-semibold text-[#121212] dark:text-zinc-100">
                    {code === 'UGX'
                      ? `${Math.round((activeMetal.usdPerOz * rate) / 1000).toLocaleString()}k`
                      : (activeMetal.usdPerOz * rate).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Feed: {goldSpot.source === 'live' ? 'Live International Spot Feed' : 'LBMA Reference Benchmark'} · Physical trade pricing applies per assay certification.
          </p>
        </div>

        {/* Interactive Precious Metal Weight x Fineness x Currency Estimator */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616] space-y-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-display font-bold text-lg text-[#121212] dark:text-white">
                {activeMetal.name} Weight, Fineness &amp; Currency Estimator
              </h3>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37]">
              {activeMetal.symbol}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block text-xs space-y-1.5">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">Gross Weight</span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={weight}
                onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">Unit</span>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'g' | 'oz' | 'kg')}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="g">Grams (g)</option>
                <option value="oz">Troy Ounces (oz)</option>
                <option value="kg">Kilograms (kg)</option>
              </select>
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">Target Currency</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {Object.keys(goldSpot.fxRates).map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Assay Purity / Fineness
            </span>
            <div className="flex flex-wrap gap-2">
              {PURITY_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPurity(preset.ratio)}
                  className={`px-3 min-h-[38px] rounded-lg text-xs font-medium border transition ${
                    Math.abs(purity - preset.ratio) < 0.0005
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#0B5D3B] dark:text-[#D4AF37]'
                      : 'border-black/10 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-[#D4AF37]/50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#0B5D3B]/10 dark:bg-[#D4AF37]/10 border border-[#0B5D3B]/25 dark:border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                Fine {activeMetal.name} Content: <strong className="font-mono-tabular">{fineGrams.toFixed(2)} g</strong> ({(purity * 1000).toFixed(1)}‰)
              </p>
              <p className="font-mono-tabular font-extrabold text-2xl sm:text-3xl text-[#0B5D3B] dark:text-[#D4AF37] mt-1 break-words">
                {formattedConverted}
              </p>
              {currency !== 'USD' && (
                <p className="font-mono-tabular text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  ≈ ${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveQuoteService(`${activeMetal.name} Trading Desk (${fineGrams.toFixed(1)}g fine @ ${(purity * 1000).toFixed(1)}‰)`);
                setQuoteModalOpen(true);
              }}
              className="w-full sm:w-auto px-5 min-h-[44px] py-3 rounded-lg bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-xs tracking-wide transition shrink-0 shadow text-center"
            >
              Lock Trade Quote
            </button>
          </div>
        </div>
      </div>

      {/* Institutional Document Download Centre */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Corporate Profile 2026', desc: 'Facility capabilities, Reg. 80034175038612 & Licence MDL20260675', onClick: downloadCorporateProfile },
          { title: 'KYC & AML Checklist', desc: 'Mandatory corporate & UBO onboarding document schedule', onClick: downloadKycChecklist },
          { title: 'Sample Assay Certificate', desc: 'Format of ISO-11426 Fire Assay & Niton XL2 XRF report', onClick: () => downloadAssayCertificate() },
          { title: 'Export & Origin Dossier', desc: 'DGSM permits, URA clearance & ICGLR chain-of-custody packet', onClick: () => downloadExportDossier() },
        ].map((docCard) => (
          <button
            key={docCard.title}
            type="button"
            onClick={docCard.onClick}
            className="luxury-card p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616] hover:border-[#D4AF37] text-left flex flex-col justify-between gap-3 group"
          >
            <div>
              <p className="font-display font-bold text-sm text-[#121212] dark:text-white group-hover:text-[#0B5D3B] dark:group-hover:text-[#D4AF37]">
                {docCard.title}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                {docCard.desc}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
              <Download className="w-3.5 h-3.5" />
              <span>Download Document</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
