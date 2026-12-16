import { motion } from 'framer-motion';
import { CalendarClock, Download, FlaskConical } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { LAB_TELEMETRY_SPECS, LABORATORY_METHODS, OFFICIAL_ASSETS } from '../data/refineryData.ts';
import { downloadAssayCertificate } from '../lib/documents.ts';
import { GoldAtomLatticeSvg, MicroscopePrecisionSvg } from './GoldIcons.tsx';
import { MagneticButton, ScrollReveal } from './MotionPrimitives.tsx';

const SPECTRAL_ELEMENTS = [
  { el: 'Au (Gold)', pct: 96.0, color: 'from-[#F3DF8D] to-[#D4AF37]' },
  { el: 'Ag (Silver)', pct: 3.29, color: 'from-zinc-300 to-zinc-500' },
  { el: 'Cu (Copper)', pct: 0.42, color: 'from-amber-500 to-amber-700' },
  { el: 'Pt / Pd Trace', pct: 0.29, color: 'from-emerald-400 to-[#0B5D3B]' },
];

export function LaboratoryConsole({ showFullHeader = true }: { showFullHeader?: boolean }) {
  const { navigate, t } = useApp();

  return (
    <section className="py-16 bg-[#07090E] text-white border-y border-white/10 bg-lab-grid relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 relative z-10">
        {/* Precision Telemetry Header */}
        <ScrollReveal direction="up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Metallurgical Precision · ISO-11426 &amp; ASTM-E1508
            </p>
            {showFullHeader ? (
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                {t.sections.labTitle}
              </h1>
            ) : (
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                {t.sections.labTitle}
              </h2>
            )}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Dual-stage analytical verification pairing non-destructive Thermo Scientific Niton XL2 XRF spectroscopy with gravimetric cupellation fire assay inside our climate-stabilized Kampala laboratory.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <MagneticButton variant="gold" onClick={() => navigate('book-slot')}>
              <CalendarClock className="w-4 h-4" />
              <span>Book Lab Assay Slot</span>
            </MagneticButton>
            <button
              type="button"
              onClick={() => downloadAssayCertificate()}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-white/20 hover:border-[#D4AF37] text-xs font-semibold text-zinc-200 transition"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              <span>Sample Assay Certificate</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Top Telemetry Spec Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {LAB_TELEMETRY_SPECS.map((spec) => (
            <div key={spec.label} className="p-4 rounded-xl border border-white/10 bg-[#0E131D]/90">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">{spec.label}</p>
              <p className="font-mono-tabular font-bold text-base sm:text-lg text-[#F3DF8D] mt-1">{spec.value}</p>
              <p className="font-mono-tabular text-[11px] text-emerald-400 mt-0.5">{spec.unit}</p>
            </div>
          ))}
        </div>

        {/* Main Scientific Split Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Live XRF Footage & Elemental Readout */}
          <ScrollReveal direction="left" className="lg:col-span-7 rounded-2xl border border-[#D4AF37]/30 bg-[#0B0F17] overflow-hidden flex flex-col justify-between">
            <div className="relative bg-black">
              <video controls playsInline muted className="w-full h-64 sm:h-80 object-cover">
                <source src={OFFICIAL_ASSETS.labXrfVideo} type="video/mp4" />
              </video>
            </div>
            <div className="p-5 space-y-3 border-t border-white/10">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Sample XRF Elemental Spectrum Breakdown</span>
                <span className="font-mono-tabular text-[#D4AF37]">23.04 Karat · Verified</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPECTRAL_ELEMENTS.map((item) => (
                  <div key={item.el} className="space-y-1 text-xs">
                    <div className="flex justify-between font-mono-tabular">
                      <span className="text-zinc-300">{item.el}</span>
                      <span className="font-semibold text-white">{item.pct.toFixed(2)}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.max(item.pct, 4)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Animated Gold Atomic Lattice & Optical Inspection Panel */}
          <ScrollReveal direction="right" className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#0E131D]/90 p-6 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-emerald-400 font-mono-tabular">
                  ● Calibration Nominal
                </p>
                <h3 className="font-display font-bold text-lg text-white mt-0.5">
                  Crystallographic &amp; Fire Assay Precision
                </h3>
              </div>
              <MicroscopePrecisionSvg className="w-12 h-12 shrink-0" />
            </div>

            <div className="flex flex-col items-center justify-center py-2">
              <GoldAtomLatticeSvg className="w-44 h-44" />
              <p className="font-mono-tabular text-xs text-zinc-400 text-center mt-2">
                Atomic No. 79 · Melting Point 1,064.18 °C · Target Bullion ≥ 999.9‰
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs border-t border-white/10 pt-4">
              <div className="p-3 rounded-lg bg-white/[0.04]">
                <p className="text-zinc-400 text-[10px] uppercase">Duplicate Witness</p>
                <p className="font-semibold text-white mt-0.5">Sealed Umpire Pins</p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.04]">
                <p className="text-zinc-400 text-[10px] uppercase">Certificate Security</p>
                <p className="font-mono-tabular font-semibold text-[#D4AF37] mt-0.5">Licence MDL20260675</p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* 6 Laboratory Analytical Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LABORATORY_METHODS.map((method, idx) => (
            <ScrollReveal
              key={method.id}
              direction="up"
              delay={idx * 0.05}
              className="luxury-card rounded-2xl border border-white/10 bg-[#101521] overflow-hidden flex flex-col hover:border-[#D4AF37]/50"
            >
              <img src={method.image} alt={method.title} referrerPolicy="no-referrer" className="w-full h-44 object-cover" />
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono-tabular">
                    <span className="text-[#D4AF37] font-bold">{method.code}</span>
                    <span className="text-zinc-400">{method.turnaround}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{method.title}</span>
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">{method.description}</p>
                </div>
                <div className="pt-3 border-t border-white/10 text-xs flex items-center justify-between">
                  <span className="text-zinc-400">Tolerance</span>
                  <span className="font-mono-tabular font-semibold text-emerald-400">{method.accuracy}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
