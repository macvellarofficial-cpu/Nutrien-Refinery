import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ShieldCheck, CalendarClock, FileText, Newspaper, Image as ImageIcon, PhoneCall, Coins } from 'lucide-react';
import { useApp, type PageRoute } from '../context/AppContext.tsx';
import { OFFICIAL_ASSETS } from '../data/refineryData.ts';

export function Navbar() {
  const { page, navigate, t, theme, setQuoteModalOpen } = useApp();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const primaryLinks: Array<{ route: PageRoute; label: string }> = [
    { route: 'home', label: t.nav.home },
    { route: 'about', label: t.nav.about },
    { route: 'services', label: t.nav.services },
    { route: 'laboratory', label: t.nav.laboratory },
    { route: 'investment-programs', label: t.nav.programs },
  ];

  const exploreLinks: Array<{ route: PageRoute; label: string; icon: typeof CalendarClock }> = [
    { route: 'book-slot', label: t.nav.bookSlot, icon: CalendarClock },
    { route: 'gold-trading', label: t.nav.goldTrading, icon: Coins },
    { route: 'news', label: t.nav.news, icon: Newspaper },
    { route: 'gallery', label: t.nav.gallery, icon: ImageIcon },
    { route: 'contact', label: t.nav.contact, icon: PhoneCall },
  ];

  const go = (route: PageRoute) => {
    setExploreOpen(false);
    setMobileOpen(false);
    navigate(route);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-white/90 dark:bg-[#121212]/90 luxury-glass no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-3 shrink-0 whitespace-nowrap text-left group"
        >
          <div
            className={
              theme === 'light'
                ? 'p-1.5 rounded-lg bg-[#121212] border border-[#D4AF37]/45 shadow-sm transition-colors'
                : 'transition-colors'
            }
          >
            <img
              src={OFFICIAL_ASSETS.logoDark}
              alt="Nutrien Refinery"
              className={theme === 'light' ? 'h-8 w-8 object-contain' : 'h-10 w-10 object-contain'}
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display font-extrabold text-sm tracking-wider uppercase text-[#121212] dark:text-white group-hover:text-[#D4AF37] transition-colors">
              Nutrien Refinery
            </span>
            <span className="block text-[10px] tracking-[0.14em] uppercase text-zinc-600 dark:text-zinc-400">
              Nutrien Minerals Ltd
            </span>
          </div>
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {primaryLinks.map((item) => {
            const active = page === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => go(item.route)}
                className={`text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'border-[#D4AF37] text-[#0B5D3B] dark:text-[#D4AF37]'
                    : 'border-transparent text-zinc-700 dark:text-zinc-300 hover:text-[#0B5D3B] dark:hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Explore Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setExploreOpen((v) => !v)}
              className={`inline-flex items-center gap-1 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                ['book-slot', 'gold-trading', 'news', 'gallery', 'contact'].includes(page)
                  ? 'border-[#D4AF37] text-[#0B5D3B] dark:text-[#D4AF37]'
                  : 'border-transparent text-zinc-700 dark:text-zinc-300 hover:text-[#0B5D3B] dark:hover:text-[#D4AF37]'
              }`}
              aria-expanded={exploreOpen}
            >
              {t.nav.explore}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${exploreOpen ? 'rotate-180' : ''}`} />
            </button>

            {exploreOpen && (
              <div className="absolute right-0 mt-3 w-64 rounded-lg border border-black/10 dark:border-[#D4AF37]/25 bg-white dark:bg-[#191919] shadow-2xl p-2 z-50">
                {exploreLinks.map((sub) => {
                  const Icon = sub.icon;
                  return (
                    <button
                      key={sub.route}
                      type="button"
                      onClick={() => go(sub.route)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-medium text-left transition-colors ${
                        page === sub.route
                          ? 'bg-[#D4AF37]/15 text-[#0B5D3B] dark:text-[#D4AF37]'
                          : 'text-zinc-700 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
                <div className="my-1.5 border-t border-black/10 dark:border-white/10" />
                <button
                  type="button"
                  onClick={() => {
                    setExploreOpen(false);
                    setQuoteModalOpen(true);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 text-left"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>{t.nav.getQuote}</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single Primary Utility CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => go('portal')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-semibold text-xs tracking-wide whitespace-nowrap shrink-0 transition shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t.nav.portal}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded border border-black/10 dark:border-white/15 text-zinc-800 dark:text-zinc-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-4 py-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {[...primaryLinks, ...exploreLinks].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => go(item.route)}
                className={`px-3 py-2.5 rounded text-xs font-semibold text-left border transition ${
                  page === item.route
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0B5D3B] dark:text-[#D4AF37]'
                    : 'border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => go('portal')}
              className="flex-1 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-semibold text-xs"
            >
              {t.nav.portal}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setQuoteModalOpen(true);
              }}
              className="flex-1 py-2.5 rounded border border-[#0B5D3B] dark:border-[#D4AF37]/40 text-[#0B5D3B] dark:text-[#D4AF37] font-semibold text-xs"
            >
              {t.nav.getQuote}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
