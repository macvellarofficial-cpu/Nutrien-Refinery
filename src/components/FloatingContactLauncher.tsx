import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarClock, Mail, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/refineryData.ts';
import { useApp } from '../context/AppContext.tsx';

export function FloatingContactLauncher() {
  const { navigate, setQuoteModalOpen } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[60] no-print flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[calc(100vw-2rem)] sm:w-64 rounded-2xl border border-[#D4AF37]/40 bg-[#121212]/95 luxury-glass text-white p-3.5 shadow-2xl space-y-2 text-xs"
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="font-display font-bold text-[#F3DF8D]">Trade &amp; Operations Desk</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded hover:bg-white/10"
                aria-label="Close Trade Menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent('Hello Nutrien Refinery Trade Desk, I have an inquiry.')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 p-2.5 min-h-[42px] rounded-lg bg-[#0B5D3B] hover:bg-[#0e7047] text-white font-semibold transition"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Desk ({COMPANY_INFO.phone})</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate('book-slot');
              }}
              className="w-full flex items-center gap-2.5 p-2.5 min-h-[42px] rounded-lg bg-white/5 hover:bg-white/10 text-left font-medium transition"
            >
              <CalendarClock className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Book Smelting &amp; Assay Slot</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setQuoteModalOpen(true);
              }}
              className="w-full flex items-center gap-2.5 p-2.5 min-h-[42px] rounded-lg bg-white/5 hover:bg-white/10 text-left font-medium transition"
            >
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="truncate">Email {COMPANY_INFO.email}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="h-11 px-4 rounded-full gold-shimmer text-[#121212] font-bold text-xs shadow-[0_8px_28px_rgba(212,175,55,0.4)] hover:scale-105 transition-transform flex items-center gap-2"
        aria-label="Contact Nutrien Trade Desk"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Trade Desk</span>
      </button>
    </div>
  );
}
