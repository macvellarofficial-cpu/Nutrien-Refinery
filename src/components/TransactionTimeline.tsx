import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { TRANSACTION_STAGES } from '../data/refineryData.ts';
import { useApp } from '../context/AppContext.tsx';
import { ScrollReveal } from './MotionPrimitives.tsx';

export function TransactionTimeline({ activeStage }: { activeStage?: number }) {
  const { t, navigate } = useApp();
  const [selectedStep, setSelectedStep] = useState<number>(activeStage ?? 1);
  const current = TRANSACTION_STAGES.find((s) => s.step === selectedStep) ?? TRANSACTION_STAGES[0];
  const flowPercent = Math.round((selectedStep / TRANSACTION_STAGES.length) * 100);

  return (
    <section className="py-14 sm:py-16 bg-white dark:bg-[#131313] border-b border-black/10 dark:border-white/10 bg-blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Chain-of-Custody Governance
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#121212] dark:text-white mt-1">
              {t.sections.timelineTitle}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              {t.sections.timelineSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('portal')}
            className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-lg border border-[#D4AF37]/50 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition self-start"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Track Live Consignments in Portal</span>
          </button>
        </ScrollReveal>

        {/* Mobile / Tablet Interactive Stage Stepper (Zero Horizontal Overflow) */}
        <div className="lg:hidden space-y-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={selectedStep <= 1}
              onClick={() => setSelectedStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#191919] text-xs font-semibold disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Stage</span>
            </button>

            <span className="font-mono-tabular text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37]">
              {String(selectedStep).padStart(2, '0')} / 13
            </span>

            <button
              type="button"
              disabled={selectedStep >= TRANSACTION_STAGES.length}
              onClick={() => setSelectedStep((s) => Math.min(TRANSACTION_STAGES.length, s + 1))}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#191919] text-xs font-semibold disabled:opacity-40"
            >
              <span>Next Stage</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="h-2 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#0B5D3B] via-[#D4AF37] to-[#F7E594]"
              animate={{ width: `${flowPercent}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
            {TRANSACTION_STAGES.map((stage) => {
              const isSelected = selectedStep === stage.step;
              const isPassed = stage.step <= selectedStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedStep(stage.step)}
                  aria-label={`Stage ${stage.step}: ${stage.title}`}
                  className={`min-h-[40px] rounded-lg border font-mono-tabular text-xs font-bold transition ${
                    isSelected
                      ? 'border-[#F7E594] bg-[#D4AF37] text-[#121212] shadow'
                      : isPassed
                        ? 'border-[#D4AF37]/60 bg-[#0B5D3B] text-white'
                        : 'border-black/15 dark:border-white/15 bg-white dark:bg-[#191919] text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {String(stage.step).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Horizontal Interactive Gold-Flow Timeline Rail */}
        <div className="hidden lg:block relative overflow-x-auto pb-4">
          <div className="min-w-[960px] relative pt-4">
            {/* Background Connecting Track */}
            <div className="absolute top-[26px] left-6 right-6 h-[2px] bg-black/10 dark:bg-white/15 rounded-full" />
            {/* Animated Flowing Gold Track */}
            <motion.div
              className="absolute top-[26px] left-6 h-[2px] bg-gradient-to-r from-[#0B5D3B] via-[#D4AF37] to-[#F7E594] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.65)]"
              initial={{ width: '0%' }}
              animate={{ width: `calc(${flowPercent}% - 24px)` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />

            <div className="grid grid-cols-13 gap-2 relative z-10">
              {TRANSACTION_STAGES.map((stage) => {
                const isSelected = selectedStep === stage.step;
                const isPassed = stage.step <= selectedStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setSelectedStep(stage.step)}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <motion.div
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono-tabular text-xs font-bold transition-colors ${
                        isSelected
                          ? 'border-[#F7E594] bg-[#D4AF37] text-[#121212] shadow-[0_0_20px_rgba(212,175,55,0.55)]'
                          : isPassed
                            ? 'border-[#D4AF37] bg-[#0B5D3B] text-white'
                            : 'border-black/15 dark:border-white/20 bg-white dark:bg-[#191919] text-zinc-500 group-hover:border-[#D4AF37]'
                      }`}
                    >
                      {isPassed && !isSelected ? (
                        <CheckCircle2 className="w-4 h-4 text-[#F3DF8D]" />
                      ) : (
                        String(stage.step).padStart(2, '0')
                      )}
                    </motion.div>
                    <span
                      className={`mt-2.5 text-[11px] leading-tight font-semibold px-1 transition-colors ${
                        isSelected
                          ? 'text-[#0B5D3B] dark:text-[#D4AF37]'
                          : 'text-zinc-600 dark:text-zinc-400 group-hover:text-[#121212] dark:group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Synchronized Stage Specification Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="p-5 sm:p-7 rounded-2xl border border-[#D4AF37]/40 bg-[#F8F7F4]/95 dark:bg-[#191919]/95 luxury-glass flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B5D3B] dark:text-[#D4AF37]">
                <span className="font-mono-tabular">Stage {String(current.step).padStart(2, '0')} / 13</span>
                <span aria-hidden="true">·</span>
                <span>{current.phase}</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#121212] dark:text-white">
                {current.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {current.summary}
              </p>
            </div>
            <div className="w-full md:w-auto md:min-w-[250px] shrink-0 p-4 rounded-xl bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Mandatory Control Gate</p>
              <p className="text-sm font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
                {current.controls}
              </p>
              <p className="font-mono-tabular text-[11px] text-zinc-500 pt-1">
                Completion Benchmark: {flowPercent}%
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
