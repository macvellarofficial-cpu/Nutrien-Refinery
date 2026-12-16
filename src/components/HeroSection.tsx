import { ArrowRight, CalendarClock, Download, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.tsx';
import { OFFICIAL_ASSETS } from '../data/refineryData.ts';
import { downloadCorporateProfile } from '../lib/documents.ts';

export function HeroSection() {
  const { t, navigate, setQuoteModalOpen } = useApp();

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#0A0A0A] text-white">
      {/* Full-Screen Cinematic Refinery Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={OFFICIAL_ASSETS.heroPoster}
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      >
        <source src={OFFICIAL_ASSETS.heroVideo} type="video/mp4" />
      </video>

      {/* Directional Editorial Scrim for Clear Typography Contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/92 via-[#090909]/72 to-[#090909]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#090909]/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl space-y-6"
        >
          {/* Editorial Eyebrow (No Pill Box) */}
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            {t.hero.eyebrow}
          </p>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] tracking-tight text-white">
            {t.hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-2xl">
            {t.hero.subheading}
          </p>

          {/* Primary Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                setQuoteModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-sm tracking-wide transition shadow-lg"
            >
              <span>{t.hero.ctaAssay}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => navigate('book-slot')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#0B5D3B] hover:bg-[#0e7047] text-white font-semibold text-sm tracking-wide transition border border-[#0B5D3B]"
            >
              <CalendarClock className="w-4 h-4" />
              <span>{t.hero.ctaBookSlot}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('investment-programs')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded border border-white/30 bg-white/5 hover:bg-white/15 text-white font-semibold text-sm transition"
            >
              <span>{t.hero.ctaAccount}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadCorporateProfile()}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-semibold text-[#D4AF37] hover:text-[#F3DF8D] transition"
            >
              <Download className="w-4 h-4" />
              <span>{t.hero.ctaProfile}</span>
            </button>
          </div>

          {/* Operational Trust Strip */}
          <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs">
            <div>
              <p className="text-zinc-400 uppercase tracking-wider text-[10px]">Purity Standard</p>
              <p className="font-mono-tabular font-semibold text-white mt-0.5">Up to 999.9‰ Au</p>
            </div>
            <div>
              <p className="text-zinc-400 uppercase tracking-wider text-[10px]">Lab Verification</p>
              <p className="font-semibold text-white mt-0.5">Fire Assay &amp; Niton XRF</p>
            </div>
            <div>
              <p className="text-zinc-400 uppercase tracking-wider text-[10px]">Export Corridor</p>
              <p className="font-semibold text-white mt-0.5">Entebbe (EBB) Worldwide</p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => navigate('laboratory')}
                className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:underline font-semibold mt-2"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Watch Lab XRF Footage</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
