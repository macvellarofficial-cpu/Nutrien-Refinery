import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { TRANSACTION_STAGES } from '../data/refineryData.ts';
import { useApp } from '../context/AppContext.tsx';

export function TransactionTimeline({ activeStage }: { activeStage?: number }) {
  const { t, navigate } = useApp();
  const [selectedStep, setSelectedStep] = useState<number>(activeStage ?? 1);
  const current = TRANSACTION_STAGES.find((s) => s.step === selectedStep) ?? TRANSACTION_STAGES[0];

  return (
    <section className="py-16 bg-[#F4F1EA] dark:bg-[#111111] border-y border-black/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#D4AF37]/50 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition self-start"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Track Live Consignments in Portal</span>
          </button>
        </div>

        {/* Interactive Stage Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-2.5">
          {TRANSACTION_STAGES.map((stage) => {
            const isSelected = selectedStep === stage.step;
            const isCompleted = activeStage ? stage.step <= activeStage : false;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedStep(stage.step)}
                className={`p-3 rounded-lg border text-left transition ${
                  isSelected
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 dark:bg-[#D4AF37]/15 shadow-sm'
                    : isCompleted
                      ? 'border-[#0B5D3B]/40 bg-[#0B5D3B]/10'
                      : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#181818] hover:border-[#D4AF37]/40'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-tabular">
                  <span className={isSelected ? 'text-[#0B5D3B] dark:text-[#D4AF37] font-bold' : 'text-zinc-500'}>
                    {String(stage.step).padStart(2, '0')}
                  </span>
                  {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B] dark:text-emerald-400" />}
                </div>
                <p className="font-semibold text-xs text-[#121212] dark:text-white mt-1.5 leading-snug">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Details */}
        <div className="p-6 rounded-lg border border-[#D4AF37]/35 bg-white dark:bg-[#181818] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B5D3B] dark:text-[#D4AF37]">
              <span className="font-mono-tabular">Stage {String(current.step).padStart(2, '0')} / 13</span>
              <span>·</span>
              <span>{current.phase}</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white">
              {current.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {current.summary}
            </p>
          </div>
          <div className="shrink-0 p-4 rounded bg-[#F8F7F4] dark:bg-[#121212] border border-black/10 dark:border-white/10 min-w-[240px]">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Mandatory Control Gate</p>
            <p className="text-sm font-semibold text-[#0B5D3B] dark:text-[#D4AF37] mt-1">
              {current.controls}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
