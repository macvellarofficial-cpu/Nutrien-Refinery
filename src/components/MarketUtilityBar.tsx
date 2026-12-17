import { CalendarClock, FileText, Globe, Moon, RefreshCw, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { LANGUAGES, type LanguageCode } from '../data/i18n.ts';

export function MarketUtilityBar() {
  const { goldSpot, refreshGoldSpot, lang, setLang, theme, toggleTheme, navigate, setQuoteModalOpen, t } = useApp();

  return (
    <div className="border-b border-black/10 dark:border-white/10 bg-[#ECEAE4] dark:bg-[#0D0D0D] text-xs no-print">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-2 sm:gap-3">
        {/* Live Spot Benchmark Strip */}
        <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-start gap-x-2.5 gap-y-1 text-zinc-700 dark:text-zinc-300">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-[#0B5D3B] dark:text-[#D4AF37]">
              {t.common.spotBenchmark}
            </span>
            <span className="text-zinc-400" aria-hidden="true">·</span>
            <span className="font-mono-tabular font-semibold text-[#121212] dark:text-white">
              ${goldSpot.spotUsdPerOz.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/oz
            </span>
            <span className="text-zinc-400" aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              ${goldSpot.spotUsdPerGram.toFixed(2)}/g
            </span>
            <span className="text-zinc-400 hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-[11px] text-zinc-500 dark:text-zinc-400">
              {goldSpot.source === 'live' ? 'Live Feed' : 'LBMA Reference'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void refreshGoldSpot()}
            className="inline-flex items-center justify-center min-h-[32px] min-w-[32px] rounded text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-white/5"
            title="Refresh spot rate"
            aria-label="Refresh spot rate"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Controls: Book Slot, Quote, Language, Theme */}
        <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-x-3 gap-y-1.5 border-t sm:border-t-0 border-black/5 dark:border-white/5 pt-1.5 sm:pt-0">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('book-slot')}
              className="inline-flex items-center gap-1.5 min-h-[32px] text-[11px] font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
            >
              <CalendarClock className="w-3.5 h-3.5 shrink-0" />
              <span>{t.nav.bookSlot}</span>
            </button>

            <span className="text-zinc-400" aria-hidden="true">·</span>

            <button
              type="button"
              onClick={() => setQuoteModalOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[32px] text-[11px] font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[#D4AF37]"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{t.nav.getQuote}</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <label className="inline-flex items-center gap-1.5 min-h-[32px] text-[11px] text-zinc-700 dark:text-zinc-300">
              <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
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
              className="inline-flex items-center gap-1 px-2.5 min-h-[32px] rounded border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 text-zinc-800 dark:text-zinc-200 hover:border-[#D4AF37]/60 transition text-[11px]"
              aria-label="Toggle Color Theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Moon className="w-3.5 h-3.5 text-[#0B5D3B]" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
