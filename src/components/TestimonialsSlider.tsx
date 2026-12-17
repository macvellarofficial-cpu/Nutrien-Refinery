import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Star, X } from 'lucide-react';
import { PARTNER_TESTIMONIALS, type PartnerTestimonial } from '../data/refineryData.ts';
import { QuoteOrnamentSvg } from './GoldIcons.tsx';
import { ScrollReveal } from './MotionPrimitives.tsx';

export function TestimonialsSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [videoModal, setVideoModal] = useState<PartnerTestimonial | null>(null);
  const current = PARTNER_TESTIMONIALS[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + PARTNER_TESTIMONIALS.length) % PARTNER_TESTIMONIALS.length);
  const next = () => setActiveIdx((i) => (i + 1) % PARTNER_TESTIMONIALS.length);

  return (
    <section className="py-16 bg-white dark:bg-[#141414] border-y border-black/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              International Trade Corridors
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white">
              Verified Counterparty &amp; Corridor Perspectives
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Representative case reviews across Dubai, Zurich, and Great Lakes refining mandates with facility verification previews.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prev}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-black/10 dark:border-white/15 hover:border-[#D4AF37] transition"
              aria-label="Previous Partner Story"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-black/10 dark:border-white/15 hover:border-[#D4AF37] transition"
              aria-label="Next Partner Story"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-2xl border border-[#D4AF37]/35 bg-[#F8F7F4] dark:bg-[#191919] p-5 sm:p-8 shadow-lg"
          >
            {/* Left Quote & Institutional Identity */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <QuoteOrnamentSvg className="w-8 h-8" />
                  <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-base sm:text-xl font-medium text-[#121212] dark:text-white leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <p className="font-mono-tabular text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                  {current.outcomeMetric}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#121212] border border-[#D4AF37]/50 text-[#F3DF8D] font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {current.monogram}
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-[#121212] dark:text-white">
                      {current.flag} {current.representative}
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      {current.role} · {current.organization}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-zinc-500">
                  {current.corridor}
                </span>
              </div>
            </div>

            {/* Right Verification Media Preview */}
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden bg-black min-h-[240px]">
              <img
                src={current.photo}
                alt={current.videoTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <button
                type="button"
                onClick={() => setVideoModal(current)}
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white group"
              >
                <span className="p-3.5 rounded-full bg-[#D4AF37] text-[#121212] group-hover:scale-110 transition shadow-lg">
                  <Play className="w-5 h-5" />
                </span>
                <span className="text-xs font-semibold tracking-wide px-4 text-center">
                  Preview Corridor Verification Clip
                </span>
              </button>
              <p className="absolute bottom-3 left-4 right-4 text-[11px] text-zinc-300">
                {current.videoTitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Corridor Selector Indicators */}
        <div className="flex items-center justify-center gap-2">
          {PARTNER_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIdx ? 'w-8 bg-[#D4AF37]' : 'w-2.5 bg-black/15 dark:bg-white/20'
              }`}
              aria-label={`Select ${item.corridor}`}
            />
          ))}
        </div>
      </div>

      {videoModal && (
        <div className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-xl bg-[#151515] border border-[#D4AF37]/40 text-white my-auto">
            <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[11px] text-[#D4AF37]">{videoModal.corridor}</p>
                <p className="font-display font-bold text-sm truncate">{videoModal.videoTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setVideoModal(null)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded hover:bg-white/10 shrink-0"
                aria-label="Close Video"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <video controls autoPlay playsInline className="w-full max-h-[68vh] bg-black">
              <source src={videoModal.videoPreviewSrc} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
