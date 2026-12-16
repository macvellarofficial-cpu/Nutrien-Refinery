import { useState } from 'react';
import { Calculator, Download, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import {
  downloadAssayCertificate,
  downloadCorporateProfile,
  downloadExportDossier,
  downloadKycChecklist,
} from '../lib/documents.ts';

const PURITY_PRESETS = [
  { label: '24K Fine Bullion (999.9‰)', ratio: 0.9999 },
  { label: '995.0‰ Trade Kilobar', ratio: 0.995 },
  { label: '22K Doré (916.7‰)', ratio: 0.9167 },
  { label: '21K Regional Doré (875.0‰)', ratio: 0.875 },
  { label: '18K Alloy (750.0‰)', ratio: 0.75 },
];

export function GoldCalculator() {
  const { goldSpot, refreshGoldSpot, setQuoteModalOpen, setActiveQuoteService } = useApp();
  const [weight, setWeight] = useState<number>(1000);
  const [unit, setUnit] = useState<'g' | 'oz' | 'kg'>('g');
  const [purity, setPurity] = useState<number>(0.995);
  const [currency, setCurrency] = useState<string>('USD');

  const grams = unit === 'g' ? weight : unit === 'oz' ? weight * 31.1034768 : weight * 1000;
  const fineGrams = grams * purity;
  const usdValue = fineGrams * goldSpot.spotUsdPerGram;
  const fxRate = goldSpot.fxRates[currency] ?? 1;
  const convertedValue = usdValue * fxRate;

  const formattedConverted =
    currency === 'UGX'
      ? `UGX ${Math.round(convertedValue).toLocaleString('en-US')}`
      : `${currency} ${convertedValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Spot Benchmark Card */}
        <div className="lg:col-span-5 p-6 rounded-xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
                LBMA Gold Spot Benchmark
              </p>
              <p className="font-mono-tabular font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white mt-2">
                ${goldSpot.spotUsdPerOz.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="text-sm font-normal text-zinc-500"> / troy oz</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refreshGoldSpot()}
              className="p-2 rounded border border-black/10 dark:border-white/15 hover:border-[#D4AF37] transition"
              title="Refresh market spot"
            >
              <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded bg-[#F8F7F4] dark:bg-[#111111] border border-black/5 dark:border-white/10">
              <p className="text-zinc-500">Fine Gold / Gram</p>
              <p className="font-mono-tabular font-bold text-base text-[#121212] dark:text-white mt-1">
                ${goldSpot.spotUsdPerGram.toFixed(2)}
              </p>
            </div>
            <div className="p-3.5 rounded bg-[#F8F7F4] dark:bg-[#111111] border border-black/5 dark:border-white/10">
              <p className="text-zinc-500">Fine Gold / Kilogram</p>
              <p className="font-mono-tabular font-bold text-base text-[#121212] dark:text-white mt-1">
                ${Math.round(goldSpot.spotUsdPerKg).toLocaleString('en-US')}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Settlement Currency Benchmarks (per oz)</p>
            <div className="grid grid-cols-3 gap-2 text-xs font-mono-tabular">
              {Object.entries(goldSpot.fxRates).map(([code, rate]) => (
                <div
                  key={code}
                  className="px-2.5 py-2 rounded border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#111111]"
                >
                  <span className="text-zinc-500 block text-[10px]">{code}</span>
                  <span className="font-semibold text-[#121212] dark:text-zinc-100">
                    {code === 'UGX'
                      ? `${Math.round((goldSpot.spotUsdPerOz * rate) / 1000).toLocaleString()}k`
                      : Math.round(goldSpot.spotUsdPerOz * rate).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Source: {goldSpot.source === 'live' ? 'Live Spot Feed' : 'LBMA Reference Benchmark'} · Physical settlement discounts/premiums apply per signed commercial agreement.
          </p>
        </div>

        {/* Interactive Gold Weight x Purity x Currency Calculator */}
        <div className="lg:col-span-7 p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-5">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-display font-bold text-lg text-[#121212] dark:text-white">
              Gold Weight, Fineness &amp; Currency Estimator
            </h3>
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
                className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">Unit</span>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'g' | 'oz' | 'kg')}
                className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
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
                className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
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
                  className={`px-3 py-1.5 rounded text-xs font-medium border transition ${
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

          <div className="p-5 rounded-lg bg-[#0B5D3B]/10 dark:bg-[#D4AF37]/10 border border-[#0B5D3B]/25 dark:border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                Fine Gold Content: <strong className="font-mono-tabular">{fineGrams.toFixed(2)} g</strong> ({(purity * 1000).toFixed(1)}‰)
              </p>
              <p className="font-mono-tabular font-extrabold text-2xl sm:text-3xl text-[#0B5D3B] dark:text-[#D4AF37] mt-1">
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
                setActiveQuoteService(`Gold Trading Desk (${fineGrams.toFixed(1)}g fine gold @ ${(purity * 1000).toFixed(1)}‰)`);
                setQuoteModalOpen(true);
              }}
              className="px-5 py-3 rounded bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-xs tracking-wide transition shrink-0"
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
            className="p-4 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] hover:border-[#D4AF37] text-left transition group flex flex-col justify-between gap-3"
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
