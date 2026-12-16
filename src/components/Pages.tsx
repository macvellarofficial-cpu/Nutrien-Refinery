import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CalendarClock,
  CheckCircle2,
  Download,
  FileCheck2,
  FlaskConical,
  Globe,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  Play,
  Scale,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import {
  COMPANY_INFO,
  DTA_TIERS,
  GALLERY_ITEMS,
  LABORATORY_METHODS,
  NEWS_ARTICLES,
  OFFICIAL_ASSETS,
  REFINERY_SERVICES,
  TRUST_PILLARS,
  WHY_INVESTORS_CHOOSE,
  type GalleryItem,
  type NewsArticle,
} from '../data/refineryData.ts';
import { downloadAssayCertificate, downloadCorporateProfile, downloadKycChecklist } from '../lib/documents.ts';
import { submitInquiry } from '../lib/firebase.ts';
import { HeroSection } from './HeroSection.tsx';
import { LiveStatsSection } from './LiveStatsSection.tsx';
import { TransactionTimeline } from './TransactionTimeline.tsx';
import { GoldCalculator } from './GoldCalculator.tsx';
import { KampalaMap } from './KampalaMap.tsx';

export function HomePage() {
  const { navigate, setQuoteModalOpen, setActiveQuoteService, t } = useApp();

  return (
    <div>
      <HeroSection />
      <LiveStatsSection />

      {/* Refinery Operations Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Nutrien Minerals Limited · Kampala, Uganda
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white leading-tight">
              Institutional Gold Refining Built on Assay Precision &amp; Regulatory Clarity
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Operating from Akright City, Bwebajja along Entebbe Road under Precious Metals Dealer Licence{' '}
              <strong className="font-mono-tabular text-[#0B5D3B] dark:text-[#D4AF37]">{COMPANY_INFO.dealerLicence}</strong>{' '}
              and Company Registration{' '}
              <strong className="font-mono-tabular text-[#0B5D3B] dark:text-[#D4AF37]">{COMPANY_INFO.registrationNumber}</strong>,
              Nutrien Refinery bridges East African gold production with global bullion markets through auditable laboratory analysis and insured export logistics.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B5D3B] text-white font-semibold text-xs hover:bg-[#0e7047] transition"
              >
                <span>Our Credentials &amp; Governance</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('book-slot')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#D4AF37]/50 text-[#0B5D3B] dark:text-[#D4AF37] font-semibold text-xs hover:bg-[#D4AF37]/10 transition"
              >
                <CalendarClock className="w-4 h-4" />
                <span>Reserve Smelting / Assay Slot</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <img
              src={OFFICIAL_ASSETS.moltenPour}
              alt="Molten gold crucible pour at Nutrien Refinery"
              className="w-full h-48 sm:h-56 object-cover rounded-xl border border-black/10 dark:border-white/10"
            />
            <img
              src={OFFICIAL_ASSETS.xrfHandheld}
              alt="Handheld XRF gold purity testing"
              className="w-full h-48 sm:h-56 object-cover rounded-xl border border-black/10 dark:border-white/10"
            />
            <img
              src={OFFICIAL_ASSETS.popFourBars}
              alt="Four cast gold doré bars at Nutrien Refinery Kampala"
              className="w-full h-48 sm:h-56 object-cover rounded-xl border border-black/10 dark:border-white/10"
            />
            <img
              src={OFFICIAL_ASSETS.smeltingFurnace}
              alt="Induction gold smelting furnace"
              className="w-full h-48 sm:h-56 object-cover rounded-xl border border-black/10 dark:border-white/10"
            />
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="py-16 bg-white dark:bg-[#151515] border-y border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
                End-to-End Capabilities
              </p>
              <h2 className="font-display font-extrabold text-3xl text-[#121212] dark:text-white mt-1">
                {t.sections.servicesTitle}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                {t.sections.servicesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline shrink-0"
            >
              <span>View All 10 Refinery Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {REFINERY_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#1C1C1C] flex flex-col justify-between gap-4 hover:border-[#D4AF37]/60 transition"
              >
                <div className="space-y-2">
                  <span className="font-mono-tabular text-xs font-bold text-[#D4AF37]">{svc.number}</span>
                  <h3 className="font-display font-bold text-base text-[#121212] dark:text-white">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {svc.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveQuoteService(svc.title);
                    setQuoteModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TransactionTimeline />

      {/* Why Investors Choose Nutrien & Trust Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
                Institutional Advantage
              </p>
              <h2 className="font-display font-extrabold text-3xl text-[#121212] dark:text-white mt-1">
                {t.sections.whyTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_INVESTORS_CHOOSE.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-1.5"
                >
                  <p className="font-display font-bold text-sm text-[#121212] dark:text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item.title}</span>
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
                Compliance &amp; Traceability
              </p>
              <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white mt-1">
                {t.sections.trustTitle}
              </h3>
            </div>

            <div className="divide-y divide-black/10 dark:divide-white/10 text-xs">
              {TRUST_PILLARS.map((pillar) => (
                <div key={pillar.label} className="py-3 flex items-center justify-between gap-4">
                  <span className="text-zinc-500 dark:text-zinc-400">{pillar.label}</span>
                  <span className="font-semibold text-right text-[#121212] dark:text-white font-mono-tabular">
                    {pillar.value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('portal')}
              className="w-full py-3 rounded bg-[#0B5D3B] hover:bg-[#0e7047] text-white font-semibold text-xs transition flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Open Client KYC &amp; Compliance Portal</span>
            </button>
          </div>
        </div>
      </section>

      {/* DTA Tier Overview */}
      <section className="py-16 bg-[#EFECE5] dark:bg-[#0E0E0E] border-y border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
                Commercial Mandates
              </p>
              <h2 className="font-display font-extrabold text-3xl text-[#121212] dark:text-white mt-1">
                {t.sections.dtaTitle}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                Structured physical gold refining, dedicated production slots, vault custody, and export accounts for qualified institutional buyers and commercial partners.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('investment-programs')}
              className="px-5 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition self-start"
            >
              Compare Silver · Gold · Platinum Tiers
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DTA_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`p-6 rounded-xl border bg-white dark:bg-[#171717] flex flex-col justify-between gap-5 ${
                  tier.id === 'Gold'
                    ? 'border-[#D4AF37] shadow-lg'
                    : 'border-black/10 dark:border-white/10'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
                      {tier.id} Tier
                    </span>
                    <span className="font-mono-tabular text-[11px] text-zinc-500">{tier.turnaround}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#121212] dark:text-white">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{tier.subtitle}</p>
                  <div className="p-3 rounded bg-[#F8F7F4] dark:bg-[#121212] text-xs space-y-1">
                    <p className="text-zinc-500">Opening Fee &amp; Volume Band</p>
                    <p className="font-semibold text-[#121212] dark:text-white">{tier.openingFee}</p>
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300 pt-1">
                    <li>· {tier.benefits.priorityRefining}</li>
                    <li>· {tier.benefits.dedicatedSlots}</li>
                    <li>· {tier.benefits.vaultStorage}</li>
                    <li>· {tier.benefits.exportHandling}</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('investment-programs')}
                  className="w-full py-2.5 rounded border border-[#D4AF37]/60 text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#121212] transition"
                >
                  Apply for {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Gold Price & Currency Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
            Market Valuation Desk
          </p>
          <h2 className="font-display font-extrabold text-3xl text-[#121212] dark:text-white mt-1">
            {t.sections.tradingTitle}
          </h2>
        </div>
        <GoldCalculator />
      </section>

      {/* Facility Map & Slot Booking Banner */}
      <section className="py-16 bg-white dark:bg-[#151515] border-t border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Visit Our Kampala Facility
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white">
              Akright City, Bwebajja, Entebbe Road
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Positioned strategically along the Entebbe Airport corridor, enabling seamless armored dispatch from refinery vault to international cargo terminals.
            </p>
            <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              <p><strong>Official Email:</strong> {COMPANY_INFO.email}</p>
              <p><strong>Telephone / WhatsApp:</strong> <span className="font-mono-tabular">{COMPANY_INFO.phone}</span></p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('book-slot')}
                className="px-5 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition"
              >
                Book Smelting &amp; Assay Slot
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-5 py-2.5 rounded border border-black/15 dark:border-white/20 text-xs font-semibold hover:border-[#D4AF37] transition"
              >
                Contact Trade Desk
              </button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <KampalaMap heightClass="h-[340px]" />
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  const { navigate } = useApp();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
            About {COMPANY_INFO.companyName}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#121212] dark:text-white leading-tight">
            Strengthening Africa’s Precious Metals Integrity from Kampala to the World
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            <strong>Nutrien Refinery</strong> operates as the dedicated refining, assaying, and international bullion division of{' '}
            <strong>Nutrien Minerals Limited</strong>. Established to raise institutional transparency in East Africa’s mineral corridor, our Kampala facility unites induction smelting, ISO-aligned gravimetric fire assay, Thermo Scientific Niton XRF analysis, and insured Entebbe Airport export logistics under one governed compliance framework.
          </p>

          {/* Prominent Statutory Credentials Plaques */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-xl border-2 border-[#D4AF37]/60 bg-white dark:bg-[#171717]">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Company Registration Number</p>
              <p className="font-mono-tabular font-extrabold text-xl text-[#0B5D3B] dark:text-[#D4AF37] mt-1">
                {COMPANY_INFO.registrationNumber}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Incorporated in the Republic of Uganda
              </p>
            </div>
            <div className="p-5 rounded-xl border-2 border-[#D4AF37]/60 bg-white dark:bg-[#171717]">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Precious Metals Dealer Licence</p>
              <p className="font-mono-tabular font-extrabold text-xl text-[#0B5D3B] dark:text-[#D4AF37] mt-1">
                {COMPANY_INFO.dealerLicence}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Authorized Dealing, Assaying &amp; Export
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <img
            src={OFFICIAL_ASSETS.headOffice}
            alt="Nutrien Minerals Limited Head Office Reception in Kampala"
            className="w-full h-80 object-cover rounded-xl border border-[#D4AF37]/30 shadow-lg"
          />
          <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center">
            Executive Reception Suite · {COMPANY_INFO.fullAddress}
          </p>
        </div>
      </div>

      {/* Mission, Vision & Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <Building2 className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">Our Mission</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            To deliver verifiable, laboratory-certified gold assaying, smelting, refining, and compliant export execution that protects miners, commercial depositors, and international bullion buyers alike.
          </p>
        </div>
        <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <Globe className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">Our Vision</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            To stand as East and Central Africa’s benchmark precious metals refinery—recognized internationally for metallurgical accuracy, responsible OECD-aligned sourcing, and seamless institutional settlement.
          </p>
        </div>
        <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <Award className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">Core Values</h2>
          <ul className="text-sm text-zinc-600 dark:text-zinc-300 space-y-1.5">
            <li>· Uncompromising Assay Integrity</li>
            <li>· Full Chain-of-Custody Traceability</li>
            <li>· Strict KYC / AML Statutory Compliance</li>
            <li>· Dual-Control Vault Security</li>
          </ul>
        </div>
      </div>

      {/* Facility Proof Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <img src={OFFICIAL_ASSETS.popFourBars} alt="Verified Nutrien Gold Bars" className="h-56 w-full object-cover rounded-xl border border-black/10 dark:border-white/10" />
        <img src={OFFICIAL_ASSETS.vaultCaseBars} alt="Secure Gold Vault Case" className="h-56 w-full object-cover rounded-xl border border-black/10 dark:border-white/10" />
        <img src={OFFICIAL_ASSETS.stampedKiloBarsB} alt="1 Kilo Stamped Bullion Bars" className="h-56 w-full object-cover rounded-xl border border-black/10 dark:border-white/10" />
      </div>

      <div className="p-6 rounded-xl bg-[#0B5D3B]/10 dark:bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display font-bold text-lg text-[#121212] dark:text-white">
            Download Institutional Corporate Profile
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-300">
            Includes full licence details, laboratory standards, and compliance contacts for your due diligence file.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => downloadCorporateProfile()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Corporate Profile</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="px-5 py-2.5 rounded border border-black/15 dark:border-white/20 text-xs font-semibold"
          >
            Schedule Site Visit
          </button>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  const { setActiveQuoteService, setQuoteModalOpen, navigate, t } = useApp();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Industrial Refining &amp; Bullion Desk
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.servicesTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {t.sections.servicesSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {REFINERY_SERVICES.map((svc) => (
          <div
            key={svc.id}
            className="rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] overflow-hidden flex flex-col sm:flex-row"
          >
            <img
              src={svc.image}
              alt={svc.title}
              className="w-full sm:w-48 h-48 sm:h-auto object-cover shrink-0"
            />
            <div className="p-5 flex flex-col justify-between gap-4 flex-1">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-bold text-[#D4AF37]">{svc.number}</span>
                  <span className="text-[11px] text-zinc-500">Licence {COMPANY_INFO.dealerLicence}</span>
                </div>
                <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white">
                  {svc.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {svc.summary}
                </p>
                <ul className="space-y-1 pt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B] dark:text-[#D4AF37] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveQuoteService(svc.title);
                    setQuoteModalOpen(true);
                  }}
                  className="px-3.5 py-2 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition"
                >
                  Request Quote
                </button>
                {['gold-assaying', 'gold-smelting', 'purity-testing', 'laboratory-analysis'].includes(svc.id) && (
                  <button
                    type="button"
                    onClick={() => navigate('book-slot')}
                    className="px-3.5 py-2 rounded border border-[#0B5D3B]/40 dark:border-[#D4AF37]/40 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]"
                  >
                    Book Facility Slot
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LaboratoryPage() {
  const { navigate, t } = useApp();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
            Analytical Metallurgy · Kampala Facility
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
            {t.sections.labTitle}
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Every incoming alluvial parcel, cast doré bar, and finished 999.9‰ ingot undergoes witnessed dual-stage verification combining non-destructive Thermo Scientific Niton XL2 XRF spectroscopy with gravimetric ISO-11426 fire assay cupellation.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('book-slot')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition"
            >
              <CalendarClock className="w-4 h-4" />
              <span>Book Laboratory Assay Slot</span>
            </button>
            <button
              type="button"
              onClick={() => downloadAssayCertificate()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded border border-black/15 dark:border-white/20 text-xs font-semibold"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              <span>Sample Assay Certificate</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-[#D4AF37]/35 bg-black shadow-xl">
            <video controls playsInline muted className="w-full h-72 sm:h-80 object-cover">
              <source src={OFFICIAL_ASSETS.labXrfVideo} type="video/mp4" />
            </video>
            <div className="px-4 py-3 bg-[#151515] text-xs text-zinc-300 flex items-center justify-between">
              <span>Live Thermo Scientific Niton XL2 XRF Calibration &amp; Lot Readout</span>
              <span className="font-mono-tabular text-[#D4AF37]">ASTM-E1508</span>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Laboratory Analytical Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {LABORATORY_METHODS.map((method) => (
          <div
            key={method.id}
            className="rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] overflow-hidden flex flex-col"
          >
            <img src={method.image} alt={method.title} className="w-full h-44 object-cover" />
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono-tabular">
                  <span className="text-[#0B5D3B] dark:text-[#D4AF37] font-bold">{method.code}</span>
                  <span className="text-zinc-500">{method.turnaround}</span>
                </div>
                <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{method.title}</span>
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {method.description}
                </p>
              </div>
              <div className="pt-3 border-t border-black/10 dark:border-white/10 text-xs flex items-center justify-between">
                <span className="text-zinc-500">Tolerance</span>
                <span className="font-mono-tabular font-semibold text-[#121212] dark:text-white">{method.accuracy}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function InvestmentProgramsPage() {
  const { t, navigate, user } = useApp();
  const [selectedTier, setSelectedTier] = useState<'Silver' | 'Gold' | 'Platinum'>('Gold');
  const [monthlyKg, setMonthlyKg] = useState<number>(15);
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [err, setErr] = useState('');

  const refiningScheduleBand =
    selectedTier === 'Platinum' ? 'First-Priority Institutional Rate' : selectedTier === 'Gold' ? 'Priority Commercial Rate' : 'Standard Refinery Rate';

  const handleDtaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const res = await submitInquiry({
        inquiryType: 'dta_application',
        fullName,
        companyName,
        email,
        phone,
        country,
        serviceOrTier: `DTA ${selectedTier} Tier`,
        estimatedVolume: `${monthlyKg} kg / month`,
        message: notes || `Formal application to initiate KYC onboarding for a ${selectedTier} Dedicated Transaction Account.`,
      });
      setSubmittedRef(res.refCode);
    } catch {
      setErr('Unable to submit application right now. Please contact info@nutrienrefinery.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Institutional Commercial Mandates
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.dtaTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Dedicated Transaction Accounts enable licensed gold buyers, bullion banks, commercial mines, and institutional offtakers to secure structured refining throughput, segregated vaulting, and Entebbe export priority under formal commercial contracts.
        </p>
      </div>

      {/* Silver / Gold / Platinum Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {DTA_TIERS.map((tier) => {
          const active = selectedTier === tier.id;
          return (
            <div
              key={tier.id}
              className={`p-6 rounded-xl border bg-white dark:bg-[#171717] flex flex-col justify-between gap-6 transition ${
                active ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/25' : 'border-black/10 dark:border-white/10'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
                    {tier.id} Account
                  </span>
                  <span className="font-mono-tabular text-[11px] text-zinc-500">{tier.turnaround}</span>
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white">
                    {tier.name}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">{tier.subtitle}</p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#F8F7F4] dark:bg-[#121212] border border-black/5 dark:border-white/10 text-xs space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500">Opening Fee</span>
                    <span className="font-semibold text-right text-[#121212] dark:text-white">{tier.openingFee}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500">Trading Volume</span>
                    <span className="font-semibold text-right text-[#121212] dark:text-white">{tier.tradingVolume}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="font-semibold uppercase tracking-wider text-[11px] text-zinc-500">Account Benefits</p>
                  <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
                    <li><strong>Priority Refining:</strong> {tier.benefits.priorityRefining}</li>
                    <li><strong>Production Slots:</strong> {tier.benefits.dedicatedSlots}</li>
                    <li><strong>Vault Storage:</strong> {tier.benefits.vaultStorage}</li>
                    <li><strong>Export Handling:</strong> {tier.benefits.exportHandling}</li>
                    <li><strong>Lab Processing:</strong> {tier.benefits.fastProcessing}</li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                className={`w-full py-3 rounded font-bold text-xs transition ${
                  active
                    ? 'bg-[#D4AF37] text-[#121212]'
                    : 'border border-[#D4AF37]/50 text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10'
                }`}
              >
                {active ? `Selected: ${tier.name}` : `Select ${tier.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Non-Speculative Volume & Throughput Planner + DTA Application Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-5">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-display font-bold text-lg text-[#121212] dark:text-white">
              Commercial Throughput &amp; Mandate Planner
            </h3>
          </div>
          <label className="block text-xs space-y-2">
            <div className="flex justify-between">
              <span className="font-semibold">Estimated Monthly Refining Volume</span>
              <span className="font-mono-tabular font-bold text-[#0B5D3B] dark:text-[#D4AF37]">{monthlyKg} kg / month</span>
            </div>
            <input
              type="range"
              min={2}
              max={250}
              value={monthlyKg}
              onChange={(e) => setMonthlyKg(Number(e.target.value))}
              className="w-full accent-[#D4AF37]"
            />
          </label>
          <div className="p-4 rounded bg-[#F8F7F4] dark:bg-[#121212] text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-zinc-500">Selected Tier</span>
              <span className="font-bold text-[#121212] dark:text-white">{selectedTier} DTA</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Annualized Throughput</span>
              <span className="font-mono-tabular font-bold">{(monthlyKg * 12).toLocaleString()} kg / yr</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Fee Schedule Classification</span>
              <span className="font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">{refiningScheduleBand}</span>
            </div>
          </div>

          {/* Mandatory Non-Speculative Compliance Notice */}
          <div className="p-4 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs space-y-1.5 text-zinc-700 dark:text-zinc-200">
            <p className="font-bold flex items-center gap-1.5 text-[#121212] dark:text-[#D4AF37]">
              <Lock className="w-4 h-4 shrink-0" />
              <span>Regulatory &amp; Commercial Compliance Notice</span>
            </p>
            <p className="leading-relaxed">
              Nutrien Minerals Limited does not offer speculative financial securities, passive yield schemes, or guaranteed returns. Dedicated Transaction Accounts govern physical precious metals refining, assaying, bullion purchase, and export execution subject strictly to KYC/AML clearance and bilateral signed commercial agreements.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => downloadKycChecklist()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-black/15 dark:border-white/20 text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Download KYC Checklist</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('portal')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0B5D3B] text-white text-xs font-semibold"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Open Client Portal</span>
            </button>
          </div>
        </div>

        {/* DTA Application Form */}
        <div className="lg:col-span-7 p-6 rounded-xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717]">
          {submittedRef ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#0B5D3B] dark:text-emerald-400 mx-auto" />
              <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white">
                DTA Onboarding Application Received
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
                Application Reference <strong className="font-mono-tabular text-[#D4AF37]">{submittedRef}</strong> has been transmitted to our compliance desk at <strong>{COMPANY_INFO.email}</strong>. You may now sign into the Client Portal to upload KYC &amp; corporate registry documents.
              </p>
              <button
                type="button"
                onClick={() => navigate('portal')}
                className="px-6 py-3 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs"
              >
                Proceed to KYC Document Portal
              </button>
            </div>
          ) : (
            <form onSubmit={handleDtaSubmit} className="space-y-4 text-xs">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37] font-semibold">
                  Step 1 of Account Activation
                </p>
                <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white mt-0.5">
                  Apply for {selectedTier} Dedicated Transaction Account
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 block">
                  <span className="font-semibold">Applicant Full Name *</span>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Corporate / Entity Name *</span>
                  <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Corporate Email *</span>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Phone / WhatsApp *</span>
                  <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Jurisdiction / Country *</span>
                  <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g. UAE, Switzerland, Uganda" className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Selected DTA Tier</span>
                  <select value={selectedTier} onChange={(e) => setSelectedTier(e.target.value as 'Silver' | 'Gold' | 'Platinum')} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm">
                    <option value="Silver">Silver Account</option>
                    <option value="Gold">Gold Account</option>
                    <option value="Platinum">Platinum Account</option>
                  </select>
                </label>
              </div>

              <label className="space-y-1 block">
                <span className="font-semibold">Operational Scope &amp; Delivery Corridor *</span>
                <textarea rows={3} required value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Outline expected monthly refining volumes, origin documentation readiness, or destination delivery airport..." className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>

              {err && <p className="text-red-500 text-xs">{err}</p>}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] text-zinc-500">Channeled to {COMPANY_INFO.email}</span>
                <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition">
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting Mandate...' : 'Submit DTA Onboarding Request'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function GoldTradingPage() {
  const { t, navigate } = useApp();
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          LBMA Spot Benchmarks &amp; Bullion Settlement
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.tradingTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Transparent physical bullion buying, doré smelting settlement, and multi-currency valuation anchored to global spot pricing and verified laboratory fineness.
        </p>
      </div>

      <GoldCalculator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white">Direct Miner &amp; Licensed Dealer Buying</h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Licensed suppliers and cooperatives can bring alluvial or doré parcels directly to our Bwebajja facility for witnessed smelting, XRF/Fire Assay testing, and same-day commercial bank settlement.
          </p>
          <button
            type="button"
            onClick={() => navigate('book-slot')}
            className="text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
          >
            Schedule Drop-Off &amp; Assay Slot →
          </button>
        </div>
        <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white">International Bullion Export &amp; Offtake</h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Registered foreign buyers operate through KYC-cleared commercial contracts with DGSM export permits, URA customs sealing, and insured air transport from Entebbe International Airport.
          </p>
          <button
            type="button"
            onClick={() => navigate('investment-programs')}
            className="text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
          >
            Explore Dedicated Transaction Accounts →
          </button>
        </div>
      </div>
    </section>
  );
}

export function NewsPage() {
  const { t } = useApp();
  const [category, setCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const categories = ['All', 'Gold Market News', 'LBMA Updates', 'Uganda Mining News', 'Investment Education', 'Gold Price Analysis', 'Responsible Sourcing'];
  const filtered = category === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.category === category);

  useEffect(() => {
    const existing = document.getElementById('dynamic-article-jsonld');
    if (existing) existing.remove();
    if (!selectedArticle) return;

    const script = document.createElement('script');
    script.id = 'dynamic-article-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: selectedArticle.title,
      description: selectedArticle.excerpt,
      image: selectedArticle.image,
      publisher: {
        '@type': 'Organization',
        name: COMPANY_INFO.companyName,
      },
    });
    document.head.appendChild(script);
    return () => {
      document.getElementById('dynamic-article-jsonld')?.remove();
    };
  }, [selectedArticle]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Research &amp; Briefings
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.newsTitle}
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded text-xs font-semibold border transition ${
              category === cat
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#121212]'
                : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#171717] text-zinc-700 dark:text-zinc-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] text-[#0B5D3B] dark:text-[#D4AF37] font-semibold">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span className="text-zinc-500">{article.date}</span>
                  <span>·</span>
                  <span className="text-zinc-500">{article.readTime}</span>
                </div>
                <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline"
              >
                <Newspaper className="w-3.5 h-3.5" />
                <span>Read Briefing</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-xl border border-[#D4AF37]/40 bg-white dark:bg-[#171717] overflow-hidden my-6">
            <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-56 object-cover" />
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                  {selectedArticle.category} · {selectedArticle.date}
                </span>
                <button type="button" onClick={() => setSelectedArticle(null)} className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h2 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white">
                {selectedArticle.title}
              </h2>
              <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {selectedArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function GalleryPage() {
  const { t } = useApp();
  const [filter, setFilter] = useState<string>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const cats = ['All', 'Operations', 'Laboratory', 'Bullion', 'Head Office'];
  const items = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Verified Refinery Visual Archive
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.galleryTitle}
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded text-xs font-semibold border transition ${
              filter === c
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#121212]'
                : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#171717]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightbox(item)}
            className="group rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] overflow-hidden text-left hover:border-[#D4AF37] transition"
          >
            <div className="relative h-56 bg-black overflow-hidden">
              {item.type === 'video' ? (
                <video muted loop playsInline poster={item.poster} className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-300">
                  <source src={item.src} type="video/mp4" />
                </video>
              ) : (
                <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
              )}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <span className="p-3 rounded-full bg-[#D4AF37] text-[#121212]">
                    <Play className="w-5 h-5" />
                  </span>
                </div>
              )}
            </div>
            <div className="p-4 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B5D3B] dark:text-[#D4AF37]">
                {item.category} · {item.type === 'video' ? 'Video' : 'Photography'}
              </p>
              <p className="font-display font-bold text-sm text-[#121212] dark:text-white">{item.title}</p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[85] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl rounded-xl bg-[#151515] border border-[#D4AF37]/35 overflow-hidden text-white">
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10">
              <div>
                <p className="text-xs text-[#D4AF37] font-semibold">{lightbox.category}</p>
                <p className="font-display font-bold text-sm">{lightbox.title}</p>
              </div>
              <button type="button" onClick={() => setLightbox(null)} className="p-1.5 rounded hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              {lightbox.type === 'video' ? (
                <video controls autoPlay playsInline className="w-full max-h-[68vh]">
                  <source src={lightbox.src} type="video/mp4" />
                </video>
              ) : (
                <img src={lightbox.src} alt={lightbox.title} className="max-h-[68vh] w-auto object-contain" />
              )}
            </div>
            <p className="px-5 py-3.5 text-xs text-zinc-300">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export function ContactPage() {
  const { t, user } = useApp();
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [serviceOrTier, setServiceOrTier] = useState('General Refining / Assay Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [doneRef, setDoneRef] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const res = await submitInquiry({
        inquiryType: 'contact',
        fullName,
        companyName,
        email,
        phone,
        serviceOrTier,
        message,
      });
      setDoneRef(res.refCode);
    } catch {
      setErr(`Unable to send inquiry right now. Email us directly at ${COMPANY_INFO.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Direct Communications Desk
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.contactTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300">
          All website inquiries, trade desk messages, and institutional partnership requests are routed directly to{' '}
          <strong className="text-[#0B5D3B] dark:text-[#D4AF37]">{COMPANY_INFO.email}</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4 text-xs">
            <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white">
              {COMPANY_INFO.companyName}
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold hover:text-[#D4AF37]">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="font-mono-tabular font-semibold">
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="p-3.5 rounded bg-[#F8F7F4] dark:bg-[#121212] font-mono-tabular text-[11px] space-y-1">
              <p>Registration No: {COMPANY_INFO.registrationNumber}</p>
              <p>Dealer Licence: {COMPANY_INFO.dealerLicence}</p>
            </div>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded bg-[#0B5D3B] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#0e7047] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp Trade Desk</span>
            </a>
          </div>

          <KampalaMap heightClass="h-[300px]" />
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717]">
          {doneRef ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#0B5D3B] dark:text-emerald-400 mx-auto" />
              <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white">
                Inquiry Dispatched to {COMPANY_INFO.email}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Tracking Reference: <strong className="font-mono-tabular text-[#D4AF37]">{doneRef}</strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  setDoneRef('');
                  setMessage('');
                }}
                className="px-5 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">
                Direct Inquiry Form
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 block">
                  <span className="font-semibold">Full Name *</span>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Company / Organization</span>
                  <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Email Address *</span>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Telephone / WhatsApp *</span>
                  <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
              </div>
              <label className="space-y-1 block">
                <span className="font-semibold">Department / Subject</span>
                <select value={serviceOrTier} onChange={(e) => setServiceOrTier(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm">
                  <option>General Refining / Assay Inquiry</option>
                  <option>Smelting Slot Scheduling</option>
                  <option>Dedicated Transaction Account (DTA)</option>
                  <option>Export Documentation &amp; Logistics</option>
                  <option>KYC &amp; Compliance Desk</option>
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Message *</span>
                <textarea rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your inquiry for the Nutrien Refinery operations & compliance team..." className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              {err && <p className="text-red-500 text-xs">{err}</p>}
              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-zinc-500">Recipient: {COMPANY_INFO.email}</span>
                <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition">
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'Send to info@nutrienrefinery.com'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function LegalPage({ mode }: { mode: 'privacy' | 'terms' }) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
      <div className="space-y-2 border-b border-black/10 dark:border-white/10 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          {COMPANY_INFO.companyName} · Reg. {COMPANY_INFO.registrationNumber} · Licence {COMPANY_INFO.dealerLicence}
        </p>
        <h1 className="font-display font-extrabold text-3xl text-[#121212] dark:text-white">
          {mode === 'privacy' ? 'Privacy Policy & Data Protection' : 'Terms of Service & KYC/AML Compliance'}
        </h1>
      </div>

      {mode === 'privacy' ? (
        <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <p>
            Nutrien Minerals Limited (“Nutrien Refinery”) collects corporate onboarding credentials, statutory identification documents, slot booking particulars, and transaction correspondence exclusively for regulatory KYC/AML screening, precious metals refining execution, and client account administration.
          </p>
          <p>
            Access to submitted KYC documents, assay certificates, and client communications is restricted to authorized compliance personnel operating under Ugandan statutory obligations and the Ugandan Financial Intelligence Authority (FIA) anti-money laundering framework.
          </p>
          <p>
            To request data inspection or compliance updates, contact our Data &amp; Compliance Officer at{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#D4AF37] underline">
              {COMPANY_INFO.email}
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <p>
            All assaying, smelting, refining, vaulting, gold trading, and Dedicated Transaction Account (DTA) services provided by Nutrien Refinery are governed by Ugandan law, Precious Metals Dealer Licence{' '}
            <strong>{COMPANY_INFO.dealerLicence}</strong>, and bilateral signed commercial agreements.
          </p>
          <p>
            Nutrien Refinery strictly enforces OECD Due Diligence Guidance for Responsible Supply Chains of Minerals. No bullion transaction or export consignment proceeds without completed beneficial ownership verification and verified mineral origin documentation.
          </p>
          <p>
            Dedicated Transaction Accounts are commercial processing and bullion trade mandates—not investment securities, collective investment schemes, or guaranteed-return financial products.
          </p>
        </div>
      )}
    </section>
  );
}
