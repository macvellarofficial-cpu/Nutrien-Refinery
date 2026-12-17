import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AppProvider,
  getCanonicalUrlForRoute,
  ROUTE_PATHS,
  useApp,
  type PageRoute,
} from './context/AppContext.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { LoadingScreen } from './components/LoadingScreen.tsx';
import { Navbar } from './components/Navbar.tsx';
import { MarketUtilityBar } from './components/MarketUtilityBar.tsx';
import { Footer } from './components/Footer.tsx';
import { QuoteModal } from './components/QuoteModal.tsx';
import { PrintableInvoiceModal } from './components/PrintableInvoiceModal.tsx';
import { SlotBookingPage } from './components/SlotBookingPage.tsx';
import { ClientPortal } from './components/ClientPortal.tsx';
import { GoldSpotlightCursor, PageScrollProgress } from './components/MotionPrimitives.tsx';
import { FloatingContactLauncher } from './components/FloatingContactLauncher.tsx';
import {
  AboutPage,
  ContactPage,
  GalleryPage,
  GoldTradingPage,
  HomePage,
  InvestmentProgramsPage,
  LaboratoryPage,
  LegalPage,
  NewsPage,
  ServicesPage,
} from './components/Pages.tsx';
import { MineralDetailPage, MineralDivisionsHubPage } from './components/MineralDivisionsPages.tsx';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Nutrien Refinery – Uganda Gold Refinery, Assaying & Trading',
  about: 'About Nutrien Minerals Limited (Reg. 80034175038612) | Nutrien Refinery',
  minerals: 'Mineral Divisions – Gold, Gemstones, Coltan & Copper | Nutrien',
  'mineral-gold': 'African Gold Refining & Assaying | Nutrien Refinery Uganda',
  'mineral-gemstones': 'Ethical African Gemstones Processing & Export | Nutrien',
  'mineral-coltan': 'Traceable Coltan (Ta2O5) Assay & Export | Nutrien Refinery',
  'mineral-copper-cathode': '99.99% LME Grade A Copper Cathodes Africa | Nutrien Refinery',
  services: 'Refining, Smelting, Assaying & Vault Services | Nutrien Refinery',
  laboratory: 'Gold Assay & Metallurgical Laboratory | Nutrien Refinery',
  'investment-programs': 'Dedicated Transaction Accounts (DTA) | Nutrien Refinery',
  'book-slot': 'Book Smelting & Assaying Slot & Invoice | Nutrien Refinery',
  'gold-trading': 'Live Gold Price & International Trading | Nutrien Refinery',
  news: 'Gold Market Insights & Uganda Mining News | Nutrien Refinery',
  gallery: 'Operations, Furnace & Laboratory Gallery | Nutrien Refinery',
  contact: 'Kampala Head Office & Contact (info@nutrienrefinery.com) | Nutrien Refinery',
  portal: 'Client KYC, Tracking & Compliance Portal | Nutrien Refinery',
  privacy: 'Privacy Policy | Nutrien Refinery',
  terms: 'Terms & KYC/AML Compliance | Nutrien Refinery',
};

function QuotaAlertBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-amber-950 text-amber-100 border-b border-amber-500/40 px-4 py-2.5 text-xs no-print">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            This demo app uses a rate-limited Google Maps key whose quota is temporarily exhausted. Please reload the page, or create your own API key in Google Cloud Console to continue uninterrupted.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="p-1 rounded hover:bg-amber-900"
          aria-label="Dismiss Map Notice"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function ActivePageRouter() {
  const { page } = useApp();

  useEffect(() => {
    const pageTitle = ROUTE_TITLES[page] || ROUTE_TITLES.home;
    const canonicalUrl = `https://www.nutrienrefinery.com${ROUTE_PATHS[page] || '/'}`;
    document.title = pageTitle;

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const ogUrl = document.head.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const existing = document.getElementById('dynamic-breadcrumb-jsonld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'dynamic-breadcrumb-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.nutrienrefinery.com/',
        },
        ...(page !== 'home'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: pageTitle,
                item: getCanonicalUrlForRoute(page).includes('nutrienrefinery.com')
                  ? getCanonicalUrlForRoute(page)
                  : canonicalUrl,
              },
            ]
          : []),
      ],
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById('dynamic-breadcrumb-jsonld')?.remove();
    };
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'minerals':
        return <MineralDivisionsHubPage />;
      case 'mineral-gold':
        return <MineralDetailPage route="mineral-gold" />;
      case 'mineral-gemstones':
        return <MineralDetailPage route="mineral-gemstones" />;
      case 'mineral-coltan':
        return <MineralDetailPage route="mineral-coltan" />;
      case 'mineral-copper-cathode':
        return <MineralDetailPage route="mineral-copper-cathode" />;
      case 'services':
        return <ServicesPage />;
      case 'laboratory':
        return <LaboratoryPage />;
      case 'investment-programs':
        return <InvestmentProgramsPage />;
      case 'book-slot':
        return <SlotBookingPage />;
      case 'gold-trading':
        return <GoldTradingPage />;
      case 'news':
        return <NewsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage />;
      case 'portal':
        return <ClientPortal />;
      case 'privacy':
        return <LegalPage mode="privacy" />;
      case 'terms':
        return <LegalPage mode="terms" />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <LoadingScreen />
        <PageScrollProgress />
        <GoldSpotlightCursor />
        <div className="min-h-screen flex flex-col">
          <QuotaAlertBanner />
          <Navbar />
          <MarketUtilityBar />
          <main className="flex-1">
            <ActivePageRouter />
          </main>
          <Footer />
          <FloatingContactLauncher />
          <QuoteModal />
          <PrintableInvoiceModal />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
}
