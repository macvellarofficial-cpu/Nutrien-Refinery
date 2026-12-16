import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CalendarClock, CheckCircle2, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { REFINERY_SERVICES } from '../data/refineryData.ts';
import { ServiceGoldIcon } from './GoldIcons.tsx';
import { ScrollReveal } from './MotionPrimitives.tsx';

export function InteractiveServicesSection({ compact = false }: { compact?: boolean }) {
  const { setActiveQuoteService, setQuoteModalOpen, navigate, t } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(REFINERY_SERVICES[0].id);

  return (
    <section className="py-16 bg-[#F4F2EC] dark:bg-[#101010] border-y border-black/10 dark:border-white/10 bg-noise-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
          {compact && (
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] hover:underline shrink-0"
            >
              <span>Open Full Service Directory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REFINERY_SERVICES.map((svc, idx) => {
            const isExpanded = expandedId === svc.id;
            const supportsBooking = ['gold-assaying', 'gold-smelting', 'purity-testing', 'laboratory-analysis'].includes(svc.id);

            return (
              <ScrollReveal
                key={svc.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={Math.min(idx * 0.04, 0.25)}
                className={`luxury-card rounded-2xl border overflow-hidden transition-colors ${
                  isExpanded
                    ? 'border-[#D4AF37] bg-white dark:bg-[#181818] shadow-[0_18px_45px_rgba(212,175,55,0.12)]'
                    : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#161616] hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="p-5 sm:p-6 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#121212] border border-[#D4AF37]/30 shrink-0">
                    <ServiceGoldIcon serviceId={svc.id} className="w-9 h-9" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37]">
                        {svc.number}. {svc.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : svc.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-[#D4AF37]"
                      >
                        <span>{isExpanded ? 'Collapse' : 'Inspect Scope'}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {svc.summary}
                    </p>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-black/10 dark:border-white/10"
                    >
                      <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#FAF9F6] dark:bg-[#131313]">
                        <div className="sm:col-span-5 h-36 rounded-xl overflow-hidden border border-black/10 dark:border-white/10">
                          <img
                            src={svc.image}
                            alt={svc.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover hover:scale-105 transition duration-500"
                          />
                        </div>
                        <div className="sm:col-span-7 space-y-3">
                          <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                            {svc.deliverables.map((d) => (
                              <li key={d} className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B] dark:text-[#D4AF37] shrink-0" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveQuoteService(svc.title);
                                setQuoteModalOpen(true);
                              }}
                              className="px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-xs transition"
                            >
                              Request Quote
                            </button>
                            {supportsBooking && (
                              <button
                                type="button"
                                onClick={() => navigate('book-slot')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B5D3B]/40 dark:border-[#D4AF37]/40 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]"
                              >
                                <CalendarClock className="w-3.5 h-3.5" />
                                <span>Book Slot</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
