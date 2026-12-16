import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, isAdminEmail, upsertUserProfile, type SlotBookingRecord, type UserProfileRecord } from '../lib/firebase.ts';
import { LANGUAGES, TRANSLATIONS, type LanguageCode, type TranslationBundle } from '../data/i18n.ts';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'laboratory'
  | 'investment-programs'
  | 'book-slot'
  | 'gold-trading'
  | 'news'
  | 'gallery'
  | 'contact'
  | 'portal'
  | 'privacy'
  | 'terms';

export interface MetalBenchmark {
  symbol: 'XAU' | 'XAG' | 'XPT' | 'XPD';
  name: string;
  usdPerOz: number;
  usdPerGram: number;
  changePct24h: number;
  history7d: number[];
}

export interface GoldSpotState {
  spotUsdPerOz: number;
  spotUsdPerGram: number;
  spotUsdPerKg: number;
  metals: Record<'XAU' | 'XAG' | 'XPT' | 'XPD', MetalBenchmark>;
  fxRates: Record<string, number>;
  source: 'live' | 'lbma-reference';
  updatedAt: string;
}

interface AppContextValue {
  page: PageRoute;
  navigate: (route: PageRoute, opts?: { quoteService?: string }) => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: TranslationBundle;
  dir: 'ltr' | 'rtl';
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  goldSpot: GoldSpotState;
  refreshGoldSpot: () => Promise<void>;
  user: User | null;
  userProfile: UserProfileRecord | null;
  authReady: boolean;
  isAdmin: boolean;
  activeQuoteService: string;
  setActiveQuoteService: (s: string) => void;
  quoteModalOpen: boolean;
  setQuoteModalOpen: (open: boolean) => void;
  activeInvoice: SlotBookingRecord | null;
  setActiveInvoice: (booking: SlotBookingRecord | null) => void;
}

const DEFAULT_SPOT: GoldSpotState = {
  spotUsdPerOz: 2742.5,
  spotUsdPerGram: 88.17,
  spotUsdPerKg: 88173.42,
  metals: {
    XAU: {
      symbol: 'XAU',
      name: 'Gold',
      usdPerOz: 2742.5,
      usdPerGram: 88.17,
      changePct24h: 0.68,
      history7d: [2704.1, 2717.8, 2712.3, 2734.2, 2748.0, 2731.5, 2742.5],
    },
    XAG: {
      symbol: 'XAG',
      name: 'Silver',
      usdPerOz: 32.85,
      usdPerGram: 1.06,
      changePct24h: 0.94,
      history7d: [32.16, 32.35, 32.58, 32.45, 32.98, 32.78, 32.85],
    },
    XPT: {
      symbol: 'XPT',
      name: 'Platinum',
      usdPerOz: 988.4,
      usdPerGram: 31.78,
      changePct24h: 0.41,
      history7d: [977.5, 974.6, 982.4, 984.4, 989.3, 985.4, 988.4],
    },
    XPD: {
      symbol: 'XPD',
      name: 'Palladium',
      usdPerOz: 1042.0,
      usdPerGram: 33.5,
      changePct24h: -0.28,
      history7d: [1050.3, 1054.5, 1047.2, 1051.3, 1044.0, 1046.1, 1042.0],
    },
  },
  fxRates: {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    AED: 3.6725,
    CHF: 0.88,
    UGX: 3695,
  },
  source: 'lbma-reference',
  updatedAt: new Date().toISOString(),
};

const VALID_PAGES: PageRoute[] = [
  'home',
  'about',
  'services',
  'laboratory',
  'investment-programs',
  'book-slot',
  'gold-trading',
  'news',
  'gallery',
  'contact',
  'portal',
  'privacy',
  'terms',
];

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<PageRoute>(() => {
    const hash = window.location.hash.replace('#', '') as PageRoute;
    return VALID_PAGES.includes(hash) ? hash : 'home';
  });

  const [lang, setLangState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('nutrien_lang') as LanguageCode | null;
    return saved && TRANSLATIONS[saved] ? saved : 'en';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('nutrien_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [goldSpot, setGoldSpot] = useState<GoldSpotState>(DEFAULT_SPOT);
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileRecord | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeQuoteService, setActiveQuoteService] = useState('Gold Assaying & Fire Assay');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState<SlotBookingRecord | null>(null);

  const dir = LANGUAGES.find((l) => l.code === lang)?.dir ?? 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('nutrien_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem('nutrien_lang', lang);
  }, [lang, dir]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_PAGES.includes(hash)) {
        setPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const refreshGoldSpot = useCallback(async () => {
    try {
      const res = await fetch('/api/gold-price');
      if (res.ok) {
        const data = (await res.json()) as GoldSpotState;
        if (typeof data.spotUsdPerOz === 'number') {
          setGoldSpot(data);
        }
      }
    } catch {
      // Keep current fallback spot rate
    }
  }, []);

  useEffect(() => {
    void refreshGoldSpot();
  }, [refreshGoldSpot]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        try {
          const profile = await upsertUserProfile(firebaseUser);
          setUserProfile(profile);
        } catch {
          setUserProfile(null);
        }
      } else {
        setUserProfile(null);
      }
    });
    return unsub;
  }, []);

  const navigate = useCallback((route: PageRoute, opts?: { quoteService?: string }) => {
    if (opts?.quoteService) {
      setActiveQuoteService(opts.quoteService);
    }
    setPage(route);
    window.location.hash = route === 'home' ? '' : `#${route}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLang = useCallback((nextLang: LanguageCode) => {
    setLangState(nextLang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const isAdmin = Boolean(
    user && (userProfile?.role === 'admin' || isAdminEmail(user.email))
  );

  return (
    <AppContext.Provider
      value={{
        page,
        navigate,
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        dir,
        theme,
        toggleTheme,
        goldSpot,
        refreshGoldSpot,
        user,
        userProfile,
        authReady,
        isAdmin,
        activeQuoteService,
        setActiveQuoteService,
        quoteModalOpen,
        setQuoteModalOpen,
        activeInvoice,
        setActiveInvoice,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
