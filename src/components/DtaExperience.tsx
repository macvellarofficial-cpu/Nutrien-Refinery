import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Download, Lock, Send, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { COMPANY_INFO, DTA_TIERS } from '../data/refineryData.ts';
import { downloadKycChecklist } from '../lib/documents.ts';
import { submitInquiry } from '../lib/firebase.ts';
import { MagneticButton, ScrollReveal } from './MotionPrimitives.tsx';

const ENTITY_OPTIONS = [
  'Licensed Mining Cooperative / Producer',
  'Regional Mineral Dealer / Exporter',
  'International Bullion Buyer / Offtaker',
  'Institutional Treasury / Sovereign Desk',
];

const CORRIDOR_OPTIONS = [
  'Kampala → Dubai (DMCC / Sharjah)',
  'Kampala → Zurich / Geneva',
  'Kampala → London (LBMA Hub)',
  'East African Domestic Vault Custody',
];

export function DtaExperience() {
  const { t, navigate, user } = useApp();
  const [selectedTier, setSelectedTier] = useState<'Silver' | 'Gold' | 'Platinum'>('Gold');

  // Interactive 3-Step Eligibility Wizard State
  const [entityType, setEntityType] = useState(ENTITY_OPTIONS[1]);
  const [monthlyKg, setMonthlyKg] = useState<number>(18);
  const [corridor, setCorridor] = useState(CORRIDOR_OPTIONS[0]);

  // Application Form State
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [err, setErr] = useState('');

  const recommendedTier: 'Silver' | 'Gold' | 'Platinum' =
    monthlyKg >= 50 || entityType.includes('Sovereign') ? 'Platinum' : monthlyKg >= 12 ? 'Gold' : 'Silver';

  const applyRecommended = () => {
    setSelectedTier(recommendedTier);
    setNotes(
      `DTA Eligibility Profile: ${entityType} · Projected Volume: ${monthlyKg} kg/month · Corridor: ${corridor}. Requesting KYC & Fee Schedule disclosure.`
    );
  };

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
        estimatedVolume: `${monthlyKg} kg / month (${corridor})`,
        message: notes || `Formal application for ${selectedTier} Dedicated Transaction Account (${entityType}).`,
      });
      setSubmittedRef(res.refCode);
    } catch {
      setErr('Unable to submit application right now. Please contact info@nutrienrefinery.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      <ScrollReveal direction="up" className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Institutional Commercial Mandates
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.dtaTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Dedicated Transaction Accounts allow qualified mines, dealers, bullion banks, and global buyers to secure dedicated refining throughput, segregated Bwebajja vaulting, and priority Entebbe export dispatch.
        </p>
      </ScrollReveal>

      {/* Luxury Pricing & Mandate Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {DTA_TIERS.map((tier, idx) => {
          const active = selectedTier === tier.id;
          return (
            <ScrollReveal key={tier.id} direction="up" delay={idx * 0.06}>
              <div
                className={`luxury-card h-full p-6 rounded-2xl border flex flex-col justify-between gap-6 ${
                  active
                    ? 'border-[#D4AF37] bg-[#161616] text-white shadow-[0_20px_50px_rgba(212,175,55,0.16)]'
                    : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#171717]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-[0.18em] text-[#D4AF37]">{tier.id} Account</span>
                    <span className={`font-mono-tabular text-[11px] ${active ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {tier.turnaround}
                    </span>
                  </div>

                  <div>
                    <h2 className={`font-display font-extrabold text-2xl ${active ? 'text-white' : 'text-[#121212] dark:text-white'}`}>
                      {tier.name}
                    </h2>
                    <p className={`text-xs mt-1 ${active ? 'text-zinc-300' : 'text-zinc-600 dark:text-zinc-400'}`}>
                      {tier.subtitle}
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-xl text-xs space-y-1.5 ${active ? 'bg-white/5 border border-white/10' : 'bg-[#F8F7F4] dark:bg-[#121212] border border-black/5 dark:border-white/10'}`}>
                    <div className="flex justify-between gap-2">
                      <span className={active ? 'text-zinc-400' : 'text-zinc-500'}>Opening Fee</span>
                      <span className="font-semibold text-right">{tier.openingFee}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className={active ? 'text-zinc-400' : 'text-zinc-500'}>Volume Band</span>
                      <span className="font-semibold text-right">{tier.tradingVolume}</span>
                    </div>
                  </div>

                  <ul className={`space-y-2 text-xs ${active ? 'text-zinc-200' : 'text-zinc-700 dark:text-zinc-300'}`}>
                    {tier.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className={`w-full py-3 rounded-lg font-bold text-xs transition ${
                    active
                      ? 'bg-[#D4AF37] text-[#121212]'
                      : 'border border-[#D4AF37]/50 text-[#0B5D3B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10'
                  }`}
                >
                  {active ? `Active Selection: ${tier.name}` : `Select ${tier.name}`}
                </button>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Tier Benefit Comparison: Mobile Cards + Desktop Matrix */}
      <div className="md:hidden space-y-3">
        {[
          { label: 'Priority Refining', key: 'priorityRefining' as const },
          { label: 'Dedicated Production Slots', key: 'dedicatedSlots' as const },
          { label: 'Secure Vault Storage', key: 'vaultStorage' as const },
          { label: 'Export Handling', key: 'exportHandling' as const },
          { label: 'Laboratory Processing', key: 'fastProcessing' as const },
        ].map((row) => (
          <div key={row.key} className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616] space-y-2.5 text-xs">
            <p className="font-display font-bold text-sm text-[#121212] dark:text-white border-b border-black/10 dark:border-white/10 pb-2">
              {row.label}
            </p>
            <div className="space-y-1.5">
              {DTA_TIERS.map((tItem) => (
                <div key={tItem.id} className="flex items-start justify-between gap-3">
                  <span className={`font-semibold shrink-0 ${tItem.id === 'Gold' ? 'text-[#0B5D3B] dark:text-[#D4AF37]' : 'text-zinc-500'}`}>
                    {tItem.id}:
                  </span>
                  <span className="text-right text-zinc-700 dark:text-zinc-300">{tItem.benefits[row.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ScrollReveal direction="up" className="hidden md:block rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616] overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#121212]">
              <th className="p-4 font-display font-bold text-sm">Benefit Dimension</th>
              <th className="p-4 font-display font-bold text-sm">Silver Account</th>
              <th className="p-4 font-display font-bold text-sm text-[#0B5D3B] dark:text-[#D4AF37]">Gold Account</th>
              <th className="p-4 font-display font-bold text-sm">Platinum Account</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10 dark:divide-white/10">
            {[
              { label: 'Priority Refining', key: 'priorityRefining' as const },
              { label: 'Dedicated Production Slots', key: 'dedicatedSlots' as const },
              { label: 'Secure Vault Storage', key: 'vaultStorage' as const },
              { label: 'Export Handling', key: 'exportHandling' as const },
              { label: 'Laboratory Processing', key: 'fastProcessing' as const },
            ].map((row) => (
              <tr key={row.key} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                <td className="p-4 font-semibold">{row.label}</td>
                {DTA_TIERS.map((tItem) => (
                  <td key={tItem.id} className="p-4 text-zinc-600 dark:text-zinc-300">
                    {tItem.benefits[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollReveal>

      {/* Interactive Eligibility Wizard + Account Dashboard Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: DTA Eligibility Wizard */}
        <ScrollReveal direction="left" className="lg:col-span-6 p-6 sm:p-7 rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#161616] space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white">
                DTA Eligibility &amp; Tier Matching Wizard
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1.5">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">1. Organization Classification</span>
                <select
                  value={entityType}
                  onChange={(e) => setEntityType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                >
                  {ENTITY_OPTIONS.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">2. Projected Monthly Volume</span>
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

              <label className="block space-y-1.5">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">3. Preferred Settlement &amp; Export Corridor</span>
                <select
                  value={corridor}
                  onChange={(e) => setCorridor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                >
                  {CORRIDOR_OPTIONS.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0B5D3B]/10 dark:bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Recommended Mandate</p>
              <p className="font-display font-extrabold text-lg text-[#0B5D3B] dark:text-[#D4AF37]">
                {recommendedTier} Account ({(monthlyKg * 12).toLocaleString()} kg/yr)
              </p>
            </div>
            <button
              type="button"
              onClick={applyRecommended}
              className="px-4 py-2.5 rounded-lg bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] transition shrink-0"
            >
              Pre-Fill Application
            </button>
          </div>
        </ScrollReveal>

        {/* Right: DTA Account Dashboard Preview */}
        <ScrollReveal direction="right" className="lg:col-span-6 p-6 sm:p-7 rounded-2xl border border-white/15 bg-[#111318] text-white space-y-5 flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D4AF37]">
                Interactive Portal Preview · {selectedTier} Mandate
              </p>
              <h3 className="font-display font-bold text-lg text-white mt-0.5">
                Dedicated Transaction Account Console
              </h3>
            </div>
            <span className="font-mono-tabular text-xs text-emerald-400">KYC Ready</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="text-zinc-400">Allocated Monthly Capacity</p>
              <p className="font-mono-tabular font-bold text-xl text-[#F3DF8D] mt-1">{monthlyKg}.00 kg</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="text-zinc-400">Bwebajja Vault Custody</p>
              <p className="font-semibold text-base text-white mt-1">Segregated Allocation</p>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">Active Consignment Milestone</span>
              <span className="font-mono-tabular text-emerald-400">Stage 09 / 13 · Lab Assay</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: '40%' }}
                whileInView={{ width: '69%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="h-full bg-gradient-to-r from-[#0B5D3B] to-[#D4AF37]"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-100 leading-relaxed flex items-start gap-2">
            <Lock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <span>
              Notice: DTA accounts govern physical precious metals refining, smelting slots, vaulting, and export logistics under signed commercial contracts—never passive yield or speculative returns.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={downloadKycChecklist} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 text-xs font-semibold hover:border-[#D4AF37]">
              <Download className="w-3.5 h-3.5 text-[#D4AF37]" /> KYC Checklist
            </button>
            <button type="button" onClick={() => navigate('portal')} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B5D3B] text-white text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Open Live Client Portal
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* Onboarding Form */}
      <div className="p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717]">
        {submittedRef ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#0B5D3B] dark:text-emerald-400 mx-auto" />
            <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white">
              DTA Onboarding Request Routed to {COMPANY_INFO.email}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
              Reference <strong className="font-mono-tabular text-[#D4AF37]">{submittedRef}</strong> is logged. Sign into the Client Portal to upload beneficial ownership and corporate certificates.
            </p>
            <MagneticButton variant="gold" onClick={() => navigate('portal')}>
              Proceed to KYC Upload Portal
            </MagneticButton>
          </div>
        ) : (
          <form onSubmit={handleDtaSubmit} className="space-y-4 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 dark:border-white/10 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37] font-semibold">
                  Step 1 of Compliance Activation
                </p>
                <h3 className="font-display font-bold text-xl text-[#121212] dark:text-white mt-0.5">
                  Apply for {selectedTier} Dedicated Transaction Account
                </h3>
              </div>
              <span className="font-mono-tabular text-[11px] text-zinc-500">Channeled to {COMPANY_INFO.email}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="space-y-1 block">
                <span className="font-semibold">Applicant Full Name *</span>
                <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Corporate / Entity Name *</span>
                <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Corporate Email *</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Phone / WhatsApp *</span>
                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Country of Incorporation *</span>
                <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g. UAE, Switzerland, Uganda" className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">DTA Tier Selection</span>
                <select value={selectedTier} onChange={(e) => setSelectedTier(e.target.value as 'Silver' | 'Gold' | 'Platinum')} className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm">
                  <option value="Silver">Silver Account</option>
                  <option value="Gold">Gold Account</option>
                  <option value="Platinum">Platinum Account</option>
                </select>
              </label>
            </div>

            <label className="space-y-1 block">
              <span className="font-semibold">Commercial Scope &amp; Delivery Corridor *</span>
              <textarea rows={3} required value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Outline expected monthly refining volumes, origin documentation readiness, or destination vault..." className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
            </label>

            {err && <p className="text-red-500 text-xs">{err}</p>}

            <div className="flex justify-end pt-1">
              <MagneticButton type="submit" disabled={submitting} variant="gold">
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting Mandate...' : 'Submit DTA Onboarding Request'}</span>
              </MagneticButton>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
