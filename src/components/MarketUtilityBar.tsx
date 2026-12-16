import { CalendarClock, FileText, Globe, Moon, RefreshCw, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { LANGUAGES, type LanguageCode } from '../data/i18n.ts';

export function MarketUtilityBar() {
  const { goldSpot, refreshGoldSpot, lang, setLang, theme, toggleTheme, navigate, setQuoteModalOpen, t } = useApp();

  return (
    <div className="border-b border-black/10 dark:border-white/10 bg-[#ECEAE4] dark:bg-[#0D0D0D] text-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
        {/* Live Spot Benchmark Strip */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-700 dark:text-zinc-300">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-[#0B5D3B] dark:text-[#D4AF37]">
            {t.common.spotBenchmark}
          </span>
          <span className="text-zinc-400">·</span>
          <span className="font-mono-tabular font-semibold text-[#121212] dark:text-white">
            ${goldSpot.spotUsdPerOz.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/oz
          </span>
          <span className="text-zinc-400">·</span>
          <span className="font-mono-tabular">
            ${goldSpot.spotUsdPerGram.toFixed(2)}/g (24K)
          </span>
          <span className="text-zinc-400 hidden sm:inline">·</span>
          <span className="hidden sm:inline text-[11px] text-zinc-500 dark:text-zinc-400">
            {goldSpot.source === 'live' ? 'Live Feed' : 'LBMA Reference'}
          </span>
          <button
            type="button"
            onClick={() => void refreshGoldSpot()}
            className="inline-flex items-center gap-1 text-[11px] text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
            title="Refresh spot rate"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>

        {/* Right Controls: Book Slot, Quote, Language, Theme */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('book-slot')}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
          >
            <CalendarClock className="w-3.5 h-3.5" />
            <span>{t.nav.bookSlot}</span>
          </button>

          <span className="text-zinc-400">·</span>

          <button
            type="button"
            onClick={() => setQuoteModalOpen(true)}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[#D4AF37]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.nav.getQuote}</span>
          </button>

          <span className="text-zinc-400">·</span>

          <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-700 dark:text-zinc-300">
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              aria-label="Select Language"
              className="bg-transparent font-medium focus:outline-none cursor-pointer text-zinc-800 dark:text-zinc-100"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-white dark:bg-[#1A1A1A] text-zinc-900 dark:text-white">
                  {l.nativeLabel}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 text-zinc-800 dark:text-zinc-200 hover:border-[#D4AF37]/60 transition text-[11px]"
            aria-label="Toggle Color Theme"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Moon className="w-3.5 h-3.5 text-[#0B5D3B]" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
