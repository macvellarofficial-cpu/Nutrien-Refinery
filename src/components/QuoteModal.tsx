import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { COMPANY_INFO, REFINERY_SERVICES } from '../data/refineryData.ts';
import { MINERAL_DIVISIONS } from '../data/mineralsData.ts';
import { submitInquiry } from '../lib/firebase.ts';

export function QuoteModal() {
  const { quoteModalOpen, setQuoteModalOpen, activeQuoteService, user } = useApp();
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [serviceOrTier, setServiceOrTier] = useState(activeQuoteService || 'Gold Assaying');
  const [estimatedVolume, setEstimatedVolume] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ refCode: string; routedTo: string } | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (activeQuoteService) {
      setServiceOrTier(activeQuoteService);
    }
  }, [activeQuoteService]);

  if (!quoteModalOpen) return null;

  const onClose = () => {
    setQuoteModalOpen(false);
    setResult(null);
    setErr('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const res = await submitInquiry({
        inquiryType: 'quote',
        fullName,
        companyName,
        email,
        phone,
        serviceOrTier,
        estimatedVolume,
        message: message || `Commercial quote request for ${serviceOrTier}.`,
      });
      setResult({ refCode: res.refCode, routedTo: res.routedTo });
    } catch {
      setErr('Unable to submit quote request. Please check your fields or email info@nutrienrefinery.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] text-[#121212] dark:text-white shadow-2xl my-auto">
        <div className="sticky top-0 z-10 bg-white dark:bg-[#171717] px-5 sm:px-6 py-4 border-b border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37] font-semibold">
              Nutrien Trade &amp; Assay Desk
            </p>
            <h2 className="font-display font-bold text-base sm:text-lg">Request Assay or Commercial Quote</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
            aria-label="Close Quote Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {result ? (
          <div className="p-6 sm:p-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#0B5D3B] dark:text-emerald-400 mx-auto" />
            <h3 className="font-display font-bold text-xl">Quote Request Logged</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Reference <strong className="font-mono-tabular text-[#0B5D3B] dark:text-[#D4AF37]">{result.refCode}</strong> has been channeled to{' '}
              <strong>{result.routedTo}</strong>. Our operations desk responds promptly during Kampala business hours.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(`Quote Follow-up ${result.refCode}`)}`}
                className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded border border-[#D4AF37]/40 text-xs font-semibold text-[#0B5D3B] dark:text-[#D4AF37]"
              >
                <Mail className="w-4 h-4" />
                <span>Open Direct Email</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 min-h-[42px] rounded bg-[#D4AF37] text-[#121212] font-bold text-xs"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="space-y-1 block">
                <span className="font-semibold">Full Name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Company / Entity</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Email Address *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Phone / WhatsApp *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Service / Mandate</span>
                <select
                  value={serviceOrTier}
                  onChange={(e) => setServiceOrTier(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                >
                  {MINERAL_DIVISIONS.map((m) => (
                    <option key={m.route} value={m.quoteServiceName}>
                      {m.quoteServiceName}
                    </option>
                  ))}
                  {REFINERY_SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Dedicated Transaction Account (DTA)">Dedicated Transaction Account (DTA)</option>
                  <option value="Multi-Mineral Export Inquiry">Multi-Mineral Export Inquiry</option>
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Estimated Lot Weight / Volume</span>
                <input
                  type="text"
                  value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(e.target.value)}
                  placeholder="e.g. 5 kg doré / month"
                  className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
                />
              </label>
            </div>

            <label className="space-y-1 block">
              <span className="font-semibold">Consignment &amp; Compliance Details *</span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe origin, purity expectations, assay needs, or destination vault..."
                className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm"
              />
            </label>

            {err && <p className="text-red-500 text-xs">{err}</p>}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <span className="text-[11px] text-zinc-500">
                Delivered to {COMPANY_INFO.email}
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-xs transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Routing...' : 'Submit Quote Request'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
