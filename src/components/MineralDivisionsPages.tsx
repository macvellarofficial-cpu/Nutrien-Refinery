import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { ROUTE_PATHS, useApp, type PageRoute } from '../context/AppContext.tsx';
import {
  MINERAL_DIVISIONS,
  MINERAL_HUB_CORE_STATEMENT,
  MINERAL_HUB_SEO,
  type MineralDivisionProfile,
  type MineralRouteId,
} from '../data/mineralsData.ts';
import { COMPANY_INFO } from '../data/refineryData.ts';
import { MagneticButton, ScrollReveal } from './MotionPrimitives.tsx';

function updateSeoMeta(opts: {
  title: string;
  description: string;
  keywords?: string;
  route: PageRoute;
  image?: string;
}) {
  document.title = opts.title;

  const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', opts.description);
  if (opts.keywords) {
    setMeta('meta[name="keywords"]', 'name', 'keywords', opts.keywords);
  }
  setMeta('meta[property="og:title"]', 'property', 'og:title', opts.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', opts.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', opts.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', opts.description);

  const canonicalPath = ROUTE_PATHS[opts.route] || '/';
  const canonicalUrl = `https://www.nutrienrefinery.com${canonicalPath}`;
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  if (opts.image) {
    const absImage = `https://www.nutrienrefinery.com${opts.image}`;
    setMeta('meta[property="og:image"]', 'property', 'og:image', absImage);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absImage);
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}

export function MineralDivisionsHubPage() {
  const { navigate } = useApp();

  useEffect(() => {
    updateSeoMeta({
      title: MINERAL_HUB_SEO.title,
      description: MINERAL_HUB_SEO.description,
      keywords:
        'Nutrien Refinery Minerals, African Gold Refining, Ethical Gemstone Export, Coltan Ta2O5 Processing, 99.99% Copper Cathode Africa',
      route: 'minerals',
      image: MINERAL_DIVISIONS[0].heroImage,
    });

    const existing = document.getElementById('mineral-jsonld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'mineral-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: MINERAL_HUB_SEO.title,
      description: MINERAL_HUB_SEO.description,
      url: 'https://www.nutrienrefinery.com/minerals',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: MINERAL_DIVISIONS.map((m, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: m.name,
          url: `https://www.nutrienrefinery.com${ROUTE_PATHS[m.route]}`,
        })),
      },
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById('mineral-jsonld')?.remove();
    };
  }, []);

  return (
    <div className="bg-[#F7F6F2] dark:bg-[#0D0D0D]">
      {/* Dark Institutional Hero Banner */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white border-b border-white/10">
        <div className="absolute inset-0 bg-blueprint-grid opacity-55 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
            <button type="button" onClick={() => navigate('home')} className="hover:text-[#D4AF37] transition-colors">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#D4AF37] font-medium">Mineral Divisions</span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Nutrien Minerals Limited · Reg. {COMPANY_INFO.registrationNumber} · Licence {COMPANY_INFO.dealerLicence}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-[1.12]">
              African Strategic Minerals, Precious Metals &amp; Gemstone Processing Divisions
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
              {MINERAL_HUB_CORE_STATEMENT}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <MagneticButton variant="gold" onClick={() => navigate('book-slot')}>
              <CalendarClock className="w-4 h-4" />
              <span>Book Assay &amp; Processing Slot</span>
            </MagneticButton>
            <button
              type="button"
              onClick={() => navigate('gold-trading', { quoteService: 'Multi-Mineral Export Inquiry' })}
              className="px-5 py-3 rounded-lg border border-white/25 text-xs font-semibold text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition whitespace-nowrap shrink-0"
            >
              Open Live Precious Metals Desk
            </button>
          </div>
        </div>
      </section>

      {/* Four Mineral Divisions Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Four Core Commodity Lines
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white mt-1">
              Explore Each Mineral Processing Page &amp; Technical Standard
            </h2>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-sm">
            Select any division below for full metallurgical specifications, external compliance references, and commodity FAQs.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {MINERAL_DIVISIONS.map((division, idx) => (
            <ScrollReveal
              key={division.route}
              direction="up"
              delay={idx * 0.06}
              className="luxury-card rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 sm:h-72 bg-[#121212] overflow-hidden group">
                  <img
                    src={division.heroImage}
                    alt={division.heroAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 space-y-1">
                    <p className="font-mono-tabular text-[11px] text-[#F3DF8D] tracking-wide">
                      {division.number}. {division.shortName} · {division.chemicalOrGrade}
                    </p>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                      {division.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                    {division.corridorRegion}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {division.executiveOverview}
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/10 dark:border-white/10 text-xs">
                    {division.specs.slice(0, 2).map((s) => (
                      <div key={s.parameter}>
                        <p className="text-zinc-500 dark:text-zinc-400">{s.parameter}</p>
                        <p className="font-mono-tabular font-semibold text-[#121212] dark:text-white mt-0.5">
                          {s.specification}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate(division.route)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B5D3B] hover:bg-[#0e7047] text-white font-semibold text-xs whitespace-nowrap shrink-0 transition"
                >
                  <span>Explore {division.shortName} Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(division.route)}
                  className="text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-[#0B5D3B] dark:hover:text-[#D4AF37] transition"
                >
                  Specs · Backlinks · 5 FAQs
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Cross-Divisional Internal Links & Compliance Summary */}
      <section className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Integrated Assay, Traceability &amp; Export Desk
            </p>
            <h2 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white">
              Single-Window Metallurgical Testing &amp; Statutory Clearance in Kampala
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Whether consigning doré gold bars, parcel gemstones, Ta₂O₅ coltan concentrates, or electrolytic copper cathode sheets, Nutrien Minerals Limited coordinates weighing, analytical certification, KYC verification, and international freight under Ugandan statutory oversight.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => navigate('laboratory')}
              className="px-4 py-2.5 rounded-lg border border-black/15 dark:border-white/20 text-xs font-semibold text-[#121212] dark:text-white hover:border-[#D4AF37] transition whitespace-nowrap shrink-0"
            >
              Assay Laboratory
            </button>
            <button
              type="button"
              onClick={() => navigate('investment-programs')}
              className="px-4 py-2.5 rounded-lg border border-black/15 dark:border-white/20 text-xs font-semibold text-[#121212] dark:text-white hover:border-[#D4AF37] transition whitespace-nowrap shrink-0"
            >
              DTA Accounts
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition whitespace-nowrap shrink-0"
            >
              Contact Trade Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function MineralDetailPage({ route }: { route: MineralRouteId }) {
  const { navigate, setQuoteModalOpen } = useApp();
  const division: MineralDivisionProfile =
    MINERAL_DIVISIONS.find((m) => m.route === route) ?? MINERAL_DIVISIONS[0];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIdx(0);
    updateSeoMeta({
      title: division.seoTitle,
      description: division.seoDescription,
      keywords: division.seoKeywords,
      route: division.route,
      image: division.heroImage,
    });

    const existing = document.getElementById('mineral-jsonld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'mineral-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: division.name,
          description: division.seoDescription,
          image: `https://www.nutrienrefinery.com${division.heroImage}`,
          brand: {
            '@type': 'Brand',
            name: 'Nutrien Refinery',
          },
          manufacturer: {
            '@type': 'Organization',
            name: COMPANY_INFO.companyName,
            url: 'https://www.nutrienrefinery.com',
          },
          category: 'Precious Metals & Strategic Minerals Processing',
          additionalProperty: division.specs.map((spec) => ({
            '@type': 'PropertyValue',
            name: spec.parameter,
            value: `${spec.specification} (${spec.standardOrMethod})`,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: division.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.nutrienrefinery.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Mineral Divisions',
              item: 'https://www.nutrienrefinery.com/minerals',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: division.shortName,
              item: `https://www.nutrienrefinery.com${ROUTE_PATHS[division.route]}`,
            },
          ],
        },
      ],
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById('mineral-jsonld')?.remove();
    };
  }, [division]);

  const openQuoteForDivision = () => {
    navigate(division.route, { quoteService: division.quoteServiceName });
    setQuoteModalOpen(true);
  };

  return (
    <div className="bg-[#F7F6F2] dark:bg-[#0D0D0D]">
      {/* Mineral Hero Section */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white border-b border-white/10">
        <img
          src={division.heroImage}
          alt={division.heroAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/95 via-[#090909]/85 to-[#090909]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#090909]/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 space-y-6">
          {/* SEO Breadcrumb & Quick Commodity Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <button type="button" onClick={() => navigate('home')} className="hover:text-[#D4AF37] transition-colors">
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button type="button" onClick={() => navigate('minerals')} className="hover:text-[#D4AF37] transition-colors">
                Mineral Divisions
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#D4AF37] font-semibold">{division.shortName}</span>
            </nav>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5" role="navigation" aria-label="Switch Mineral Division">
              {MINERAL_DIVISIONS.map((item) => {
                const active = item.route === division.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className={`px-3 py-2 sm:py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] sm:min-h-0 ${
                      active
                        ? 'bg-[#D4AF37] text-[#121212]'
                        : 'bg-white/10 text-zinc-200 hover:bg-white/20'
                    }`}
                  >
                    {item.number}. {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="max-w-4xl space-y-4 pt-2">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Division {division.number} · {division.chemicalOrGrade}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-[1.12]">
              {division.name}
            </h1>
            <p className="text-sm sm:text-lg text-zinc-200 font-medium">
              {division.summaryHeadline}
            </p>
            <p className="text-xs sm:text-sm text-zinc-400">
              Supply Corridor: {division.corridorRegion} · Licence {COMPANY_INFO.dealerLicence}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <MagneticButton variant="gold" onClick={openQuoteForDivision}>
              <FileCheck2 className="w-4 h-4" />
              <span>Request {division.shortName} Quote</span>
            </MagneticButton>
            <MagneticButton variant="emerald" onClick={() => navigate('book-slot')}>
              <CalendarClock className="w-4 h-4" />
              <span>Book Assay &amp; Processing Slot</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Executive Overview & Curated Mineral Imagery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
                African Resource Processing &amp; Global Supply
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white leading-tight">
                {division.sustainabilitySectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {division.executiveOverview}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {division.sustainabilityNarrative}
              </p>
            </div>

            {/* Institutional Philosophy Statement */}
            <div className="p-5 rounded-xl border border-black/10 dark:border-[#D4AF37]/30 bg-white dark:bg-[#141414] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                <ShieldCheck className="w-4 h-4" />
                <span>Nutrien Minerals Limited Processing Standard</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {MINERAL_HUB_CORE_STATEMENT}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {division.galleryImages.map((img, i) => (
              <figure
                key={img.src + i}
                className={`overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] ${
                  i === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full ${i === 0 ? 'h-60 sm:h-72' : 'h-48'} object-cover`}
                />
                <figcaption className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-300">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </ScrollReveal>
        </div>

        {/* 4-Stage Processing Pipeline */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Chain-of-Custody Methodology
            </p>
            <h2 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white mt-1">
              {division.shortName} Processing &amp; Export Sequence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {division.processStages.map((stage) => (
              <div
                key={stage.step}
                className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] space-y-2"
              >
                <p className="font-mono-tabular text-xs font-bold text-[#D4AF37]">
                  {stage.step}. Stage
                </p>
                <h3 className="font-display font-bold text-sm text-[#121212] dark:text-white">
                  {stage.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metallurgical & Grade Specification Table */}
      <section className="border-y border-black/10 dark:border-white/10 bg-white dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
                Analytical Benchmarks
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white mt-1">
                {division.shortName} Technical Specifications &amp; Assay Tolerances
              </h2>
            </div>
            <button
              type="button"
              onClick={openQuoteForDivision}
              className="text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline whitespace-nowrap shrink-0"
            >
              Request Custom Offtake Spec Sheet →
            </button>
          </div>

          {/* Mobile Stacked Specification Cards */}
          <div className="md:hidden space-y-3">
            {division.specs.map((row) => (
              <div
                key={row.parameter}
                className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-[#F9F8F5] dark:bg-[#171717] space-y-1.5 text-xs"
              >
                <p className="font-semibold text-[#121212] dark:text-white">{row.parameter}</p>
                <p className="font-mono-tabular font-bold text-sm text-[#0B5D3B] dark:text-[#D4AF37]">
                  {row.specification}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">{row.standardOrMethod}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F4F2EC] dark:bg-[#1A1A1A] border-b border-black/10 dark:border-white/10">
                  <th className="py-3.5 px-4 font-display font-bold text-[#121212] dark:text-white">
                    Parameter
                  </th>
                  <th className="py-3.5 px-4 font-display font-bold text-[#121212] dark:text-white">
                    Commercial Specification
                  </th>
                  <th className="py-3.5 px-4 font-display font-bold text-[#121212] dark:text-white">
                    Standard / Analytical Method
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10 bg-white dark:bg-[#141414]">
                {division.specs.map((row) => (
                  <tr key={row.parameter}>
                    <td className="py-3.5 px-4 font-semibold text-[#121212] dark:text-white">
                      {row.parameter}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-[#0B5D3B] dark:text-[#D4AF37] font-medium">
                      {row.specification}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-300">
                      {row.standardOrMethod}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Internal Ecosystem Links & Authoritative External Reference Backlinks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Internal Refinery Links */}
        <div className="p-5 sm:p-7 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Internal Trade &amp; Facility Links
            </p>
            <h2 className="font-display font-extrabold text-xl text-[#121212] dark:text-white mt-1">
              Connected Nutrien Services &amp; Tools
            </h2>
          </div>

          <div className="space-y-3">
            {division.internalLinks.map((link) => (
              <button
                key={link.route + link.label}
                type="button"
                onClick={() => navigate(link.route)}
                className="w-full p-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/70 bg-[#F9F8F5] dark:bg-[#1A1A1A] text-left flex items-center justify-between gap-4 transition group"
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-[#121212] dark:text-white group-hover:text-[#0B5D3B] dark:group-hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                    {link.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* External Statutory & Industry Authority References */}
        <div className="p-5 sm:p-7 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              External Regulatory &amp; Industry References
            </p>
            <h2 className="font-display font-extrabold text-xl text-[#121212] dark:text-white mt-1">
              Authoritative Governing &amp; Standards Links
            </h2>
          </div>

          <div className="space-y-3">
            {division.externalLinks.map((ext) => (
              <a
                key={ext.url + ext.organization}
                href={ext.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/70 bg-[#F9F8F5] dark:bg-[#1A1A1A] transition group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display font-bold text-sm text-[#121212] dark:text-white group-hover:text-[#0B5D3B] dark:group-hover:text-[#D4AF37] transition-colors">
                    {ext.organization}
                  </p>
                  <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[#0B5D3B] dark:text-[#D4AF37] shrink-0">
                    {ext.domainLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {ext.context}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive SEO FAQ Accordion */}
      <section className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#111111]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white">
              {division.shortName} Processing, Assaying &amp; Compliance FAQ
            </h2>
          </div>

          <div className="space-y-3">
            {division.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-black/10 dark:border-white/10 bg-[#F9F8F5] dark:bg-[#171717] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#121212] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-black/5 dark:border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Sibling Divisions & Direct Conversion Footer CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
            <Layers className="w-4 h-4" />
            <span>Other Mineral Divisions</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('minerals')}
            className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-[#D4AF37] transition"
          >
            View All 4 Mineral Divisions →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MINERAL_DIVISIONS.filter((m) => m.route !== division.route).map((sibling) => (
            <button
              key={sibling.route}
              type="button"
              onClick={() => navigate(sibling.route)}
              className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] hover:border-[#D4AF37]/70 flex items-center gap-3.5 text-left transition group"
            >
              <img
                src={sibling.heroImage}
                alt={sibling.shortName}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-lg object-cover shrink-0 border border-black/10 dark:border-white/10"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono-tabular text-[11px] text-[#0B5D3B] dark:text-[#D4AF37]">
                  {sibling.number}. {sibling.shortName}
                </p>
                <p className="font-display font-bold text-sm text-[#121212] dark:text-white truncate group-hover:text-[#D4AF37] transition-colors">
                  {sibling.name}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  Specs · Traceability · FAQ
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
