import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { COMPANY_INFO, NEWS_ARTICLES, OFFICIAL_ASSETS } from '../data/refineryData.ts';
import { submitInquiry } from '../lib/firebase.ts';

export function Footer() {
  const { navigate, goldSpot, t } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribedRef, setSubscribedRef] = useState('');
  const [subErr, setSubErr] = useState('');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubErr('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setSubErr('Please enter a valid corporate or personal email.');
      return;
    }
    setSubscribing(true);
    try {
      const res = await submitInquiry({
        inquiryType: 'contact',
        fullName: 'Newsletter Subscriber',
        email: newsletterEmail.trim(),
        phone: '+256 705 657 294',
        serviceOrTier: 'Newsletter Subscription',
        message: `Subscriber ${newsletterEmail.trim()} opted into Nutrien Refinery Market & Operations Briefings.`,
      });
      setSubscribedRef(res.refCode);
      setNewsletterEmail('');
    } catch {
      setSubErr(`Could not subscribe right now. Email ${COMPANY_INFO.email}.`);
    } finally {
      setSubscribing(false);
    }
  };

  const tickerItems = [
    `LBMA Spot Gold (XAU): $${goldSpot.spotUsdPerOz.toFixed(2)}/oz`,
    ...(goldSpot.metals?.XAG ? [`Silver (XAG): $${goldSpot.metals.XAG.usdPerOz.toFixed(2)}/oz`] : []),
    ...(goldSpot.metals?.XPT ? [`Platinum (XPT): $${goldSpot.metals.XPT.usdPerOz.toFixed(2)}/oz`] : []),
    ...NEWS_ARTICLES.slice(0, 4).map((a) => `${a.category}: ${a.title}`),
  ];

  return (
    <footer className="border-t border-white/10 bg-[#090909] text-zinc-300 no-print">
      {/* Latest News & Market Ticker */}
      <div className="border-b border-white/10 bg-[#111111] py-2.5 overflow-hidden">
        <div className="animate-ticker flex items-center gap-8 text-[11px] font-mono-tabular text-zinc-300">
          {[...tickerItems, ...tickerItems].map((text, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => navigate('news')}
              className="whitespace-nowrap hover:text-[#D4AF37] transition-colors flex items-center gap-3"
            >
              <span className="text-[#D4AF37]">◆</span>
              <span>{text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Column 1: Animated Logo & Statutory Credentials */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <motion.img
              src={OFFICIAL_ASSETS.logoDark}
              alt="Nutrien Refinery"
              whileHover={{ scale: 1.06, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 260 }}
              className="h-12 w-12 object-contain cursor-pointer"
              onClick={() => navigate('home')}
            />
            <div>
              <p className="font-display font-extrabold text-sm uppercase tracking-wider text-white">
                {COMPANY_INFO.brandName}
              </p>
              <p className="text-xs text-zinc-400">
                A Division of {COMPANY_INFO.companyName}
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-zinc-400">
            Uganda&apos;s licensed precious metals refinery delivering ISO-aligned gold assaying, induction smelting, electrolytic refining, bullion production, and insured global export.
          </p>

          <div className="p-4 rounded-xl border border-[#D4AF37]/30 bg-[#141414] space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Statutory Trust Credentials</span>
            </div>
            <p className="font-mono-tabular text-[11px] text-zinc-200">{t.common.regNumber}</p>
            <p className="font-mono-tabular text-[11px] text-zinc-200">{t.common.licenceNumber}</p>
          </div>
        </div>

        {/* Column 2: Mineral Divisions & Operations */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-white">
            Minerals
          </h3>
          <ul className="space-y-2 text-xs">
            {[
              { label: 'All Mineral Divisions', route: 'minerals' as const },
              { label: '01. Gold Refining', route: 'mineral-gold' as const },
              { label: '02. Gemstones', route: 'mineral-gemstones' as const },
              { label: '03. Coltan (Ta2O5)', route: 'mineral-coltan' as const },
              { label: '04. Copper Cathode', route: 'mineral-copper-cathode' as const },
              { label: t.nav.services, route: 'services' as const },
            ].map((item) => (
              <li key={item.route}>
                <button
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="hover:text-[#D4AF37] transition-colors text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Operations & Governance */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-white">
            Governance
          </h3>
          <ul className="space-y-2 text-xs">
            {[
              { label: t.nav.laboratory, route: 'laboratory' as const },
              { label: t.nav.programs, route: 'investment-programs' as const },
              { label: t.nav.bookSlot, route: 'book-slot' as const },
              { label: t.nav.portal, route: 'portal' as const },
              { label: t.nav.news, route: 'news' as const },
              { label: 'Terms & KYC/AML', route: 'terms' as const },
            ].map((item) => (
              <li key={item.route}>
                <button
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="hover:text-[#D4AF37] transition-colors text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Kampala Head Office & Newsletter routed to info@nutrienrefinery.com */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-white">
            Head Office &amp; Briefings
          </h3>

          <div className="space-y-2 text-xs">
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="flex items-start gap-2.5 text-left hover:text-[#D4AF37] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.fullAddress}</span>
            </button>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#D4AF37] font-medium">
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="font-mono-tabular hover:text-[#D4AF37]">
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>

          {/* Newsletter Signup -> info@nutrienrefinery.com */}
          <form onSubmit={handleNewsletter} className="p-3.5 rounded-xl border border-white/10 bg-[#141414] space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
              Bullion &amp; Market Intelligence Dispatch
            </p>
            {subscribedRef ? (
              <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed ({subscribedRef}) via {COMPANY_INFO.email}</span>
              </p>
            ) : (
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter institutional email..."
                  aria-label="Newsletter email address"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-white/15 bg-[#0B0B0B] text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="px-3.5 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-xs transition shrink-0 inline-flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </div>
            )}
            {subErr && <p className="text-[11px] text-rose-400">{subErr}</p>}
          </form>

          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent('Hello Nutrien Refinery Trade Desk, I would like to inquire about refining / assaying services.')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B5D3B] text-white font-semibold text-xs hover:bg-[#0e7047] transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Trade Desk</span>
          </a>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 text-[11px] text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.companyName} ({COMPANY_INFO.brandName}). Reg. {COMPANY_INFO.registrationNumber} · Dealer Licence {COMPANY_INFO.dealerLicence}.
          </p>
          <p className="text-center sm:text-right">
            All refining, bullion trading, and Dedicated Transaction Account mandates operate strictly under Ugandan statutory regulations and mandatory KYC/AML due diligence.
          </p>
        </div>
      </div>
    </footer>
  );
}
