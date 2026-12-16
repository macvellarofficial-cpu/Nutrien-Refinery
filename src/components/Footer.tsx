import { Mail, MapPin, Phone, ShieldCheck, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { COMPANY_INFO, OFFICIAL_ASSETS } from '../data/refineryData.ts';

export function Footer() {
  const { navigate, theme, t } = useApp();

  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#EFECE5] dark:bg-[#0B0B0B] text-zinc-700 dark:text-zinc-300 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand & Statutory Credentials */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={theme === 'dark' ? OFFICIAL_ASSETS.logoDark : OFFICIAL_ASSETS.logoLight}
              alt="Nutrien Refinery"
              className="h-11 w-auto object-contain"
            />
            <div>
              <p className="font-display font-extrabold text-sm uppercase tracking-wider text-[#121212] dark:text-white">
                {COMPANY_INFO.brandName}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                A Division of {COMPANY_INFO.companyName}
              </p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Licensed Ugandan precious metals refinery providing ISO-aligned gold assaying, induction smelting, electrolytic refining, bullion production, and insured export logistics.
          </p>
          <div className="p-3.5 rounded border border-[#D4AF37]/30 bg-white/60 dark:bg-[#151515] space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[#0B5D3B] dark:text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Statutory Trust Credentials</span>
            </div>
            <p className="font-mono-tabular text-[11px]">
              {t.common.regNumber}
            </p>
            <p className="font-mono-tabular text-[11px]">
              {t.common.licenceNumber}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#121212] dark:text-white">
            Refinery Divisions
          </h3>
          <ul className="space-y-2 text-xs">
            {[
              { label: t.nav.about, route: 'about' as const },
              { label: t.nav.services, route: 'services' as const },
              { label: t.nav.laboratory, route: 'laboratory' as const },
              { label: t.nav.programs, route: 'investment-programs' as const },
              { label: t.nav.bookSlot, route: 'book-slot' as const },
              { label: t.nav.goldTrading, route: 'gold-trading' as const },
            ].map((item) => (
              <li key={item.route}>
                <button
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="hover:text-[#0B5D3B] dark:hover:text-[#D4AF37] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Governance & Media */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#121212] dark:text-white">
            Governance & Resources
          </h3>
          <ul className="space-y-2 text-xs">
            {[
              { label: t.nav.portal, route: 'portal' as const },
              { label: t.nav.news, route: 'news' as const },
              { label: t.nav.gallery, route: 'gallery' as const },
              { label: t.nav.contact, route: 'contact' as const },
              { label: 'Privacy Policy & Data Protection', route: 'privacy' as const },
              { label: 'Terms & KYC/AML Compliance', route: 'terms' as const },
            ].map((item) => (
              <li key={item.route}>
                <button
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="hover:text-[#0B5D3B] dark:hover:text-[#D4AF37] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Kampala Head Office & Direct Desk */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#121212] dark:text-white">
            Head Office & Trade Desk
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.fullAddress}</span>
            </div>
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
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent('Hello Nutrien Refinery Trade Desk, I would like to inquire about refining / assaying services.')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-1 px-3.5 py-2 rounded bg-[#0B5D3B] text-white font-semibold text-xs hover:bg-[#0e7047] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Trade Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-black/10 dark:border-white/10 py-5 px-4 sm:px-6 text-[11px] text-zinc-600 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.companyName} ({COMPANY_INFO.brandName}). Reg. {COMPANY_INFO.registrationNumber} · Dealer Licence {COMPANY_INFO.dealerLicence}.
          </p>
          <p className="text-center sm:text-right">
            All refining, bullion trading, and Dedicated Transaction Account mandates are subject to Ugandan statutory regulations and mandatory KYC/AML due diligence.
          </p>
        </div>
      </div>
    </footer>
  );
}
