import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CalendarClock,
  CheckCircle2,
  Download,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  Play,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import {
  COMPANY_INFO,
  DTA_TIERS,
  GALLERY_ITEMS,
  NEWS_ARTICLES,
  OFFICIAL_ASSETS,
  TRUST_PILLARS,
  WHY_INVESTORS_CHOOSE,
  type GalleryItem,
  type NewsArticle,
} from '../data/refineryData.ts';
import { downloadCorporateProfile } from '../lib/documents.ts';
import { submitInquiry } from '../lib/firebase.ts';
import { HeroSection } from './HeroSection.tsx';
import { InstitutionalTrustMarquee } from './InstitutionalTrustMarquee.tsx';
import { LiveStatsSection } from './LiveStatsSection.tsx';
import { InteractiveServicesSection } from './InteractiveServicesSection.tsx';
import { LaboratoryConsole } from './LaboratoryConsole.tsx';
import { TransactionTimeline } from './TransactionTimeline.tsx';
import { GoldCalculator } from './GoldCalculator.tsx';
import { BeforeAfterSlider } from './BeforeAfterSlider.tsx';
import { TestimonialsSlider } from './TestimonialsSlider.tsx';
import { DtaExperience } from './DtaExperience.tsx';
import { KampalaMap } from './KampalaMap.tsx';
import { MagneticButton, ScrollReveal } from './MotionPrimitives.tsx';

export function HomePage() {
  const { navigate, t } = useApp();

  return (
    <div>
      <HeroSection />
      <InstitutionalTrustMarquee />
      <LiveStatsSection />

      {/* Operations Spotlight & Before/After Refining Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-5">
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
              <MagneticButton variant="emerald" onClick={() => navigate('about')}>
                <span>Our Credentials &amp; Governance</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => navigate('book-slot')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D4AF37]/50 text-[#0B5D3B] dark:text-[#D4AF37] font-semibold text-xs hover:bg-[#D4AF37]/10 transition"
              >
                <CalendarClock className="w-4 h-4" />
                <span>Reserve Smelting / Assay Slot</span>
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 group">
              <img
                src={OFFICIAL_ASSETS.moltenPour}
                alt="Molten gold crucible pour at Nutrien Refinery"
                referrerPolicy="no-referrer"
                className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 group">
              <img
                src={OFFICIAL_ASSETS.xrfHandheld}
                alt="Handheld XRF gold purity testing"
                referrerPolicy="no-referrer"
                className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 group">
              <img
                src={OFFICIAL_ASSETS.popFourBars}
                alt="Four cast gold doré bars at Nutrien Refinery Kampala"
                referrerPolicy="no-referrer"
                className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 group">
              <img
                src={OFFICIAL_ASSETS.smeltingFurnace}
                alt="Induction gold smelting furnace"
                referrerPolicy="no-referrer"
                className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="up">
          <BeforeAfterSlider />
        </ScrollReveal>
      </section>

      {/* Expandable Services With Custom Gold SVGs */}
      <InteractiveServicesSection compact />

      {/* High-Tech Dark Laboratory Section */}
      <LaboratoryConsole showFullHeader={false} />

      {/* Horizontal Gold-Flow 13-Stage Timeline */}
      <TransactionTimeline />

      {/* Why Investors Choose Nutrien & Trust Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ScrollReveal direction="left" className="lg:col-span-7 space-y-6">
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
                  className="luxury-card p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] hover:border-[#D4AF37]/50 space-y-1.5"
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
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] space-y-5 shadow-lg">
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

            <MagneticButton variant="emerald" onClick={() => navigate('portal')} className="w-full">
              <ShieldCheck className="w-4 h-4" />
              <span>Open Client KYC &amp; Compliance Portal</span>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>

      {/* Representative Trade Corridor Testimonials */}
      <TestimonialsSlider />

      {/* DTA Tier Overview */}
      <section className="py-16 bg-[#EFECE5] dark:bg-[#0F0F0F] border-b border-black/10 dark:border-white/10 bg-noise-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
            <MagneticButton variant="gold" onClick={() => navigate('investment-programs')}>
              <span>Launch DTA Wizard &amp; Comparison</span>
            </MagneticButton>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DTA_TIERS.map((tier, idx) => (
              <ScrollReveal
                key={tier.id}
                direction="up"
                delay={idx * 0.06}
                className={`luxury-card p-6 rounded-2xl border bg-white dark:bg-[#171717] flex flex-col justify-between gap-5 ${
                  tier.id === 'Gold'
                    ? 'border-[#D4AF37] shadow-[0_14px_40px_rgba(212,175,55,0.12)]'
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
                  <div className="p-3 rounded-lg bg-[#F8F7F4] dark:bg-[#121212] text-xs space-y-1">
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
                  className="w-full py-2.5 rounded-lg border border-[#D4AF37]/60 text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#121212] transition"
                >
                  Apply for {tier.name}
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Live Multi-Metal Market Desk */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <ScrollReveal direction="up">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
            Market Valuation Desk
          </p>
          <h2 className="font-display font-extrabold text-3xl text-[#121212] dark:text-white mt-1">
            {t.sections.tradingTitle}
          </h2>
        </ScrollReveal>
        <GoldCalculator />
      </section>

      {/* Facility Map & Slot Booking Banner */}
      <section className="py-16 bg-white dark:bg-[#151515] border-t border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-4">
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
              <MagneticButton variant="gold" onClick={() => navigate('book-slot')}>
                <span>Book Smelting &amp; Assay Slot</span>
              </MagneticButton>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-5 py-3 rounded-lg border border-black/15 dark:border-white/20 text-xs font-semibold hover:border-[#D4AF37] transition"
              >
                Contact Trade Desk
              </button>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" className="lg:col-span-7">
            <KampalaMap heightClass="h-[340px]" />
          </ScrollReveal>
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
        <ScrollReveal direction="left" className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
            About {COMPANY_INFO.companyName}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#121212] dark:text-white leading-tight">
            Strengthening Africa&apos;s Precious Metals Integrity from Kampala to the World
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            <strong>Nutrien Refinery</strong> operates as the dedicated refining, assaying, and international bullion division of{' '}
            <strong>Nutrien Minerals Limited</strong>. Established to raise institutional transparency in East Africa&apos;s mineral corridor, our Kampala facility unites induction smelting, ISO-aligned gravimetric fire assay, Thermo Scientific Niton XRF analysis, and insured Entebbe Airport export logistics under one governed compliance framework.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="luxury-card p-5 rounded-2xl border-2 border-[#D4AF37]/60 bg-white dark:bg-[#171717]">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Company Registration Number</p>
              <p className="font-mono-tabular font-extrabold text-xl text-[#0B5D3B] dark:text-[#D4AF37] mt-1">
                {COMPANY_INFO.registrationNumber}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Incorporated in the Republic of Uganda
              </p>
            </div>
            <div className="luxury-card p-5 rounded-2xl border-2 border-[#D4AF37]/60 bg-white dark:bg-[#171717]">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Precious Metals Dealer Licence</p>
              <p className="font-mono-tabular font-extrabold text-xl text-[#0B5D3B] dark:text-[#D4AF37] mt-1">
                {COMPANY_INFO.dealerLicence}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Authorized Dealing, Assaying &amp; Export
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" className="lg:col-span-5 space-y-4">
          <img
            src={OFFICIAL_ASSETS.headOffice}
            alt="Nutrien Minerals Limited Head Office Reception in Kampala"
            referrerPolicy="no-referrer"
            className="w-full h-80 object-cover rounded-2xl border border-[#D4AF37]/30 shadow-xl"
          />
          <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center">
            Executive Reception Suite · {COMPANY_INFO.fullAddress}
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScrollReveal direction="up" delay={0.05} className="luxury-card p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <Building2 className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">Our Mission</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            To deliver verifiable, laboratory-certified gold assaying, smelting, refining, and compliant export execution that protects miners, commercial depositors, and international bullion buyers alike.
          </p>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1} className="luxury-card p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <Globe className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">Our Vision</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            To stand as East and Central Africa&apos;s benchmark precious metals refinery—recognized internationally for metallurgical accuracy, responsible OECD-aligned sourcing, and seamless institutional settlement.
          </p>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.15} className="luxury-card p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
          <Award className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display font-bold text-xl text-[#121212] dark:text-white">Core Values</h2>
          <ul className="text-sm text-zinc-600 dark:text-zinc-300 space-y-1.5">
            <li>· Uncompromising Assay Integrity</li>
            <li>· Full Chain-of-Custody Traceability</li>
            <li>· Strict KYC / AML Statutory Compliance</li>
            <li>· Dual-Control Vault Security</li>
          </ul>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <img src={OFFICIAL_ASSETS.popFourBars} alt="Verified Nutrien Gold Bars" referrerPolicy="no-referrer" className="h-56 w-full object-cover rounded-2xl border border-black/10 dark:border-white/10" />
        <img src={OFFICIAL_ASSETS.vaultCaseBars} alt="Secure Gold Vault Case" referrerPolicy="no-referrer" className="h-56 w-full object-cover rounded-2xl border border-black/10 dark:border-white/10" />
        <img src={OFFICIAL_ASSETS.stampedKiloBarsB} alt="1 Kilo Stamped Bullion Bars" referrerPolicy="no-referrer" className="h-56 w-full object-cover rounded-2xl border border-black/10 dark:border-white/10" />
      </div>

      <div className="p-6 rounded-2xl bg-[#0B5D3B]/10 dark:bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display font-bold text-lg text-[#121212] dark:text-white">
            Download Institutional Corporate Profile
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-300">
            Includes full licence details, laboratory standards, and compliance contacts for your due diligence file.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <MagneticButton variant="gold" onClick={() => downloadCorporateProfile()}>
            <Download className="w-4 h-4" />
            <span>Download Corporate Profile</span>
          </MagneticButton>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="px-5 py-3 rounded-lg border border-black/15 dark:border-white/20 text-xs font-semibold"
          >
            Schedule Site Visit
          </button>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  return <InteractiveServicesSection />;
}

export function LaboratoryPage() {
  return <LaboratoryConsole showFullHeader />;
}

export function InvestmentProgramsPage() {
  return <DtaExperience />;
}

export function GoldTradingPage() {
  const { t, navigate } = useApp();
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <ScrollReveal direction="up" className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          LBMA Spot Benchmarks &amp; Bullion Settlement
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.tradingTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Transparent physical bullion buying, doré smelting settlement, and multi-metal valuation anchored to global spot pricing and verified laboratory fineness.
        </p>
      </ScrollReveal>

      <GoldCalculator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="luxury-card p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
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
        <div className="luxury-card p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-3">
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
  const [readProgress, setReadProgress] = useState(0);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  const categories = ['All', 'Gold Market News', 'LBMA Updates', 'Uganda Mining News', 'Investment Education', 'Gold Price Analysis', 'Responsible Sourcing'];
  const featured = NEWS_ARTICLES[0];
  const trending = NEWS_ARTICLES.slice(1, 4);
  const filtered = category === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.category === category);

  useEffect(() => {
    const existing = document.getElementById('dynamic-article-jsonld');
    if (existing) existing.remove();
    setReadProgress(0);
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

  const handleModalScroll = () => {
    const el = modalBodyRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <ScrollReveal direction="up" className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Research &amp; Market Intelligence Journal
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.newsTitle}
        </h1>
      </ScrollReveal>

      {/* Magazine Feature + Trending Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <ScrollReveal direction="left" className="lg:col-span-8">
          <div className="luxury-card h-full rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <img
              src={featured.image}
              alt={featured.title}
              referrerPolicy="no-referrer"
              className="md:col-span-6 w-full h-64 md:h-full object-cover"
            />
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                  Featured Briefing · {featured.category} · {featured.date}
                </div>
                <h2 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white leading-snug">
                  {featured.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(featured)}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline self-start"
              >
                <span>Read Featured Report</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" className="lg:col-span-4 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] p-6 space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37]">
            Trending Briefings
          </p>
          <div className="divide-y divide-black/10 dark:divide-white/10">
            {trending.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedArticle(item)}
                className="w-full py-3.5 text-left group space-y-1 block"
              >
                <div className="text-[11px] font-mono-tabular text-zinc-500">
                  0{idx + 1} · {item.category}
                </div>
                <p className="font-display font-bold text-sm text-[#121212] dark:text-white group-hover:text-[#0B5D3B] dark:group-hover:text-[#D4AF37] transition-colors">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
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
        {filtered.map((article, idx) => (
          <ScrollReveal key={article.id} direction="up" delay={idx * 0.04}>
            <article className="luxury-card h-full rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="overflow-hidden h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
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
          </ScrollReveal>
        ))}
      </div>

      {selectedArticle && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-2xl max-h-[90dvh] rounded-2xl border border-[#D4AF37]/40 bg-white dark:bg-[#171717] overflow-hidden flex flex-col my-auto">
            {/* Article Reading Progress Bar */}
            <div className="h-1 bg-black/10 dark:bg-white/10 shrink-0">
              <div
                className="h-full bg-gradient-to-r from-[#0B5D3B] to-[#D4AF37] transition-all duration-150"
                style={{ width: `${Math.max(8, readProgress)}%` }}
              />
            </div>

            <div
              ref={modalBodyRef}
              onScroll={handleModalScroll}
              className="overflow-y-auto flex-1"
            >
              <img src={selectedArticle.image} alt={selectedArticle.title} referrerPolicy="no-referrer" className="w-full h-48 sm:h-56 object-cover" />
              <div className="p-5 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                    {selectedArticle.category} · {selectedArticle.date} · {selectedArticle.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
                    aria-label="Close Article"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white">
                  {selectedArticle.title}
                </h2>
                <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedArticle.body.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                  <p className="pt-2 text-xs text-zinc-500 border-t border-black/10 dark:border-white/10">
                    Published by {COMPANY_INFO.companyName} · Dealer Licence {COMPANY_INFO.dealerLicence} · Inquiries: {COMPANY_INFO.email}
                  </p>
                </div>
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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <ScrollReveal direction="up" className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Verified Refinery Visual Archive
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.galleryTitle}
        </h1>
      </ScrollReveal>

      <BeforeAfterSlider />

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border transition ${
              filter === c
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#121212]'
                : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#171717]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Masonry / Multi-Span Gallery Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightbox(item)}
            className="break-inside-avoid w-full group rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] overflow-hidden text-left hover:border-[#D4AF37] shadow-md hover:shadow-2xl transition block"
          >
            <div className="relative bg-black overflow-hidden">
              {item.type === 'video' ? (
                <video muted loop playsInline poster={item.poster} className="w-full h-60 object-cover opacity-85 group-hover:scale-105 transition duration-500">
                  <source src={item.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-80 object-cover group-hover:scale-105 transition duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition" />
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="p-3.5 rounded-full bg-[#D4AF37] text-[#121212] shadow-lg group-hover:scale-110 transition">
                    <Play className="w-5 h-5" />
                  </span>
                </div>
              )}
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F3DF8D]">
                  {item.category} · {item.type === 'video' ? 'Facility Video' : 'Facility Photo'}
                </p>
                <p className="font-display font-bold text-sm mt-0.5">{item.title}</p>
              </div>
            </div>
            <p className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {item.caption}
            </p>
          </button>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[85] bg-black/85 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#151515] border border-[#D4AF37]/35 text-white shadow-2xl my-auto">
            <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-xs text-[#D4AF37] font-semibold">{lightbox.category}</p>
                <p className="font-display font-bold text-sm truncate">{lightbox.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded hover:bg-white/10 shrink-0"
                aria-label="Close Media Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              {lightbox.type === 'video' ? (
                <video controls autoPlay playsInline className="w-full max-h-[68vh]">
                  <source src={lightbox.src} type="video/mp4" />
                </video>
              ) : (
                <img src={lightbox.src} alt={lightbox.title} referrerPolicy="no-referrer" className="max-h-[68vh] w-auto object-contain" />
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
      <ScrollReveal direction="up" className="max-w-3xl space-y-3">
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
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <ScrollReveal direction="left" className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4 text-xs shadow-sm">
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

            <div className="p-3.5 rounded-lg bg-[#F8F7F4] dark:bg-[#121212] font-mono-tabular text-[11px] space-y-1">
              <p>Registration No: {COMPANY_INFO.registrationNumber}</p>
              <p>Dealer Licence: {COMPANY_INFO.dealerLicence}</p>
            </div>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-lg bg-[#0B5D3B] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#0e7047] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp Trade Desk</span>
            </a>
          </div>

          <KampalaMap heightClass="h-[300px]" />
        </ScrollReveal>

        <ScrollReveal direction="right" className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] shadow-lg">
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
                className="px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#121212] font-bold text-xs"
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
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Company / Organization</span>
                  <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Email Address *</span>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold">Telephone / WhatsApp *</span>
                  <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
                </label>
              </div>
              <label className="space-y-1 block">
                <span className="font-semibold">Department / Subject</span>
                <select value={serviceOrTier} onChange={(e) => setServiceOrTier(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm">
                  <option>General Refining / Assay Inquiry</option>
                  <option>Smelting Slot Scheduling</option>
                  <option>Dedicated Transaction Account (DTA)</option>
                  <option>Export Documentation &amp; Logistics</option>
                  <option>KYC &amp; Compliance Desk</option>
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Message *</span>
                <textarea rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your inquiry for the Nutrien Refinery operations & compliance team..." className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              {err && <p className="text-red-500 text-xs">{err}</p>}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="text-[11px] text-zinc-500">Recipient: {COMPANY_INFO.email}</span>
                <MagneticButton type="submit" disabled={submitting} variant="gold" className="w-full sm:w-auto justify-center">
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'Send to info@nutrienrefinery.com'}</span>
                </MagneticButton>
              </div>
            </form>
          )}
        </ScrollReveal>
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
            Nutrien Minerals Limited (&ldquo;Nutrien Refinery&rdquo;) collects corporate onboarding credentials, statutory identification documents, slot booking particulars, and transaction correspondence exclusively for regulatory KYC/AML screening, precious metals refining execution, and client account administration.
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
