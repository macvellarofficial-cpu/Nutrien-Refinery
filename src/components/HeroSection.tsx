import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CalendarClock, Download, Play, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { OFFICIAL_ASSETS } from '../data/refineryData.ts';
import { downloadCorporateProfile } from '../lib/documents.ts';
import { MagneticButton } from './MotionPrimitives.tsx';

const HERO_SHOWCASE_SLIDES = [
  {
    id: 'pour',
    label: 'Foundry Pour',
    title: 'Induction Melting & Crucible Casting',
    metric: '1,150 °C Homogenized Melt',
    image: OFFICIAL_ASSETS.moltenPour,
  },
  {
    id: 'xrf',
    label: 'Niton XRF',
    title: 'Multi-Point Elemental Spectroscopy',
    metric: '±0.05 % Instant Readout',
    image: OFFICIAL_ASSETS.xrfHandheld,
  },
  {
    id: 'dore',
    label: 'Doré Lots',
    title: 'Sealed & Verified Doré Consignments',
    metric: 'Chain-of-Custody Tagged',
    image: OFFICIAL_ASSETS.popFourBars,
  },
  {
    id: 'bullion',
    label: '1 kg Bars',
    title: 'Serialized Fine Bullion Minting',
    metric: '999.9‰ · 995.0‰ Trade Grade',
    image: OFFICIAL_ASSETS.stampedKiloBarsA,
  },
];

const AMBIENT_PARTICLES = [
  { left: '8%', top: '18%', size: 3, dur: 7 },
  { left: '22%', top: '65%', size: 4, dur: 9 },
  { left: '38%', top: '28%', size: 2.5, dur: 6 },
  { left: '54%', top: '76%', size: 3.5, dur: 8 },
  { left: '72%', top: '20%', size: 3, dur: 10 },
  { left: '88%', top: '62%', size: 4, dur: 7.5 },
];

export function HeroSection() {
  const { t, navigate, setQuoteModalOpen, goldSpot } = useApp();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const parallaxCardX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const parallaxCardY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const parallaxFloatX = useTransform(smoothX, [-1, 1], [16, -16]);
  const parallaxFloatY = useTransform(smoothY, [-1, 1], [12, -12]);

  const activeSlide = HERO_SHOWCASE_SLIDES[activeSlideIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#090909] text-white border-b border-white/10"
    >
      {/* Background Refinery Video + Blueprint + Noise Texture */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={OFFICIAL_ASSETS.heroPoster}
        className="absolute inset-0 w-full h-full object-cover opacity-45 scale-[1.02]"
      >
        <source src={OFFICIAL_ASSETS.heroVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-blueprint-grid opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-noise-subtle pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#090909]/82 to-[#090909]/68" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#090909]/55" />

      {/* Subtle Ambient Gold Light Ray & Particles */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-[#D4AF37]/10 blur-[140px] pointer-events-none"
      />
      {!prefersReduced &&
        AMBIENT_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [-12, 14, -12], opacity: [0.25, 0.75, 0.25] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full bg-[#F3DF8D] pointer-events-none"
          />
        ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12 lg:pt-20 lg:pb-16 space-y-12">
        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Authority Typography & Luxury CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.09] tracking-tight text-white">
              Uganda&apos;s Trusted{' '}
              <span className="gold-gradient-text">Gold Refinery</span>{' '}
              for Assaying, Smelting &amp; International Trade
            </h1>

            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-2xl">
              {t.hero.subheading}
            </p>

            {/* Primary Magnetic Action Cluster */}
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <MagneticButton variant="gold" onClick={() => setQuoteModalOpen(true)} className="w-full sm:w-auto justify-center">
                <span>{t.hero.ctaAssay}</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton variant="emerald" onClick={() => navigate('book-slot')} className="w-full sm:w-auto justify-center">
                <CalendarClock className="w-4 h-4" />
                <span>{t.hero.ctaBookSlot}</span>
              </MagneticButton>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('investment-programs')}
                  className="flex-1 sm:flex-none px-5 py-3 min-h-[44px] rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm transition whitespace-nowrap"
                >
                  {t.hero.ctaAccount}
                </button>

                <button
                  type="button"
                  onClick={() => downloadCorporateProfile()}
                  className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] text-xs font-semibold text-[#F3DF8D] hover:text-white transition whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.hero.ctaProfile}</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Parallax Interactive Bullion & Facility Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              style={{ x: parallaxCardX, y: parallaxCardY }}
              className="rounded-2xl border border-[#D4AF37]/35 bg-[#141414]/85 luxury-glass p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.65)] space-y-3"
            >
              {/* Active Viewport Image */}
              <div className="relative h-60 sm:h-72 rounded-xl overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.id}
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono-tabular text-[11px] text-[#F3DF8D]">{activeSlide.metric}</p>
                    <p className="font-display font-bold text-sm text-white mt-0.5">{activeSlide.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('laboratory')}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#D4AF37] text-[#121212] hover:bg-[#F3DF8D] transition shrink-0"
                    title="Open Laboratory Video"
                    aria-label="Open Laboratory Video"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Gallery Switcher Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {HERO_SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`px-2 py-2 min-h-[40px] rounded-lg text-[11px] font-semibold transition truncate ${
                      idx === activeSlideIdx
                        ? 'bg-[#D4AF37] text-[#121212]'
                        : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                    }`}
                  >
                    {slide.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Floating Parallax Bullion Inset Card (Desktop Only) */}
            <motion.div
              style={{ x: parallaxFloatX, y: parallaxFloatY }}
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden xl:flex items-center gap-3 absolute -bottom-6 -left-8 p-3 rounded-xl border border-[#D4AF37]/45 bg-[#121212]/90 luxury-glass shadow-2xl"
            >
              <img
                src={OFFICIAL_ASSETS.handDoreBars}
                alt="Freshly cast doré bullion"
                className="w-12 h-12 rounded-lg object-cover border border-[#D4AF37]/40"
              />
              <div className="pr-2">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">LBMA Gold Spot</p>
                <p className="font-mono-tabular font-bold text-sm text-[#F3DF8D]">
                  ${goldSpot.spotUsdPerOz.toLocaleString('en-US', { minimumFractionDigits: 2 })}/oz
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Glassmorphism Operational Credentials Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 p-4 rounded-xl border border-white/15 bg-white/[0.04] luxury-glass text-xs">
          <div className="px-2 pb-2 sm:pb-0 border-b sm:border-b-0 border-white/10">
            <p className="text-zinc-400 text-[11px]">Statutory Licence</p>
            <p className="font-mono-tabular font-semibold text-white mt-0.5 break-words">MDL20260675 · Reg. 80034175038612</p>
          </div>
          <div className="px-2 pb-2 sm:pb-0 border-b sm:border-b-0 border-white/10">
            <p className="text-zinc-400 text-[11px]">Refined Purity Output</p>
            <p className="font-mono-tabular font-semibold text-[#F3DF8D] mt-0.5">Up to 999.9‰ Fine Bullion</p>
          </div>
          <div className="px-2 pb-2 sm:pb-0 border-b sm:border-b-0 border-white/10">
            <p className="text-zinc-400 text-[11px]">Analytical Standards</p>
            <p className="font-semibold text-white mt-0.5">ISO-11426 Fire Assay &amp; Niton XRF</p>
          </div>
          <div className="px-2 flex items-center justify-between gap-2">
            <div>
              <p className="text-zinc-400 text-[11px]">Client Portal &amp; KYC</p>
              <p className="font-semibold text-emerald-400 mt-0.5">Verified Custody Desk</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('portal')}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#D4AF37] transition shrink-0"
              title="Open Client Portal"
              aria-label="Open Client Portal"
            >
              <ShieldCheck className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
