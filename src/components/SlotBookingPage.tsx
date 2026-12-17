import { useState, useEffect } from 'react';
import { CalendarClock, CheckCircle2, Clock, FileCheck2, ShieldCheck, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { BOOKING_SERVICES, COMPANY_INFO, FACILITY_TIME_SLOTS } from '../data/refineryData.ts';
import { createSlotBookingWithLock, fetchReservedSlotsForDate } from '../lib/firebase.ts';

function getTodayIso(): string {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export function SlotBookingPage() {
  const { goldSpot, user, setActiveInvoice, t } = useApp();

  const [selectedServiceId, setSelectedServiceId] = useState(BOOKING_SERVICES[3].id);
  const [slotDate, setSlotDate] = useState(getTodayIso());
  const [slotTime, setSlotTime] = useState<'09:00' | '11:00' | '14:00' | '16:00'>('11:00');
  const [reservedSlots, setReservedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [materialType, setMaterialType] = useState('Cast Gold Doré Bars');
  const [estimatedWeightGrams, setEstimatedWeightGrams] = useState<number>(1500);
  const [clientName, setClientName] = useState(user?.displayName || '');
  const [companyName, setCompanyName] = useState('');
  const [idOrRegNo, setIdOrRegNo] = useState('');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const service = BOOKING_SERVICES.find((s) => s.id === selectedServiceId) ?? BOOKING_SERVICES[0];

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    fetchReservedSlotsForDate(slotDate)
      .then((taken) => {
        if (!active) return;
        setReservedSlots(taken);
        if (taken.includes(slotTime)) {
          const nextFree = FACILITY_TIME_SLOTS.find((s) => !taken.includes(s));
          if (nextFree) setSlotTime(nextFree);
        }
      })
      .catch(() => {
        if (active) setReservedSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [slotDate, slotTime]);

  const weightKg = Math.max(0.1, estimatedWeightGrams / 1000);
  const serviceFeeUsd = Number((service.baseFeeUsd + weightKg * service.perKgFeeUsd).toFixed(2));
  const handlingFeeUsd = service.handlingFeeUsd;
  const totalUsd = Number((serviceFeeUsd + handlingFeeUsd).toFixed(2));
  const ugxRate = goldSpot.fxRates.UGX ?? 3695;
  const ugxEquivalent = Math.round(totalUsd * ugxRate);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (reservedSlots.includes(slotTime)) {
      setErrorMsg('The selected Kampala EAT time window is already reserved. Please pick another window.');
      return;
    }
    if (!clientName.trim() || !idOrRegNo.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      setErrorMsg('Please complete all required depositor identification and contact fields.');
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createSlotBookingWithLock({
        slotDate,
        slotTime,
        serviceCategory: service.category,
        serviceType: service.name,
        materialType,
        estimatedWeightGrams,
        clientName,
        companyName,
        idOrRegNo,
        clientEmail,
        clientPhone,
        serviceFeeUsd,
        handlingFeeUsd,
        totalUsd,
        ugxEquivalent,
        notes,
      });
      setReservedSlots((prev) => [...prev, slotTime]);
      setActiveInvoice(booking);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message.includes('already')
          ? 'Slot just became unavailable. Please choose another window.'
          : 'Unable to complete booking right now. Please verify details or choose a free time slot.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
          Kampala Facility Scheduling · Akright City, Bwebajja
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#121212] dark:text-white">
          {t.sections.bookingTitle}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Reserve a dedicated smelting furnace or metallurgical assay laboratory slot in Kampala (East Africa Time). Confirmed reservations lock the time window, notify{' '}
          <strong className="text-[#0B5D3B] dark:text-[#D4AF37]">{COMPANY_INFO.email}</strong>, and generate an official printable pro-forma invoice.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Booking Steps */}
        <div className="lg:col-span-8 space-y-6">
          {/* Step 1: Service Selection */}
          <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4">
            <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white flex items-center gap-2">
              <span className="font-mono-tabular text-xs px-2 py-0.5 rounded bg-[#D4AF37] text-[#121212]">01</span>
              <span>Select Laboratory or Smelting Service</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BOOKING_SERVICES.map((opt) => {
                const selected = opt.id === selectedServiceId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedServiceId(opt.id)}
                    className={`p-4 rounded-lg border text-left transition ${
                      selected
                        ? 'border-[#D4AF37] bg-[#D4AF37]/12 dark:bg-[#D4AF37]/10'
                        : 'border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#121212] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-bold text-sm text-[#121212] dark:text-white">
                        {opt.name}
                      </p>
                      <span className="font-mono-tabular text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37] shrink-0">
                        ${opt.baseFeeUsd}+
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                      {opt.description}
                    </p>
                    <p className="text-[11px] font-mono-tabular text-zinc-500 mt-2">
                      Duration: {opt.duration} · +${opt.perKgFeeUsd}/kg
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Date & EAT Slot Selection */}
          <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4">
            <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white flex items-center gap-2">
              <span className="font-mono-tabular text-xs px-2 py-0.5 rounded bg-[#D4AF37] text-[#121212]">02</span>
              <span>Choose Facility Date &amp; Time Window (EAT)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <label className="block text-xs space-y-1.5">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Appointment Date</span>
                <input
                  type="date"
                  min={getTodayIso()}
                  value={slotDate}
                  onChange={(e) => setSlotDate(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm text-[#121212] dark:text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </label>

              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {loadingSlots ? 'Checking Kampala furnace schedule...' : `${FACILITY_TIME_SLOTS.length - reservedSlots.length} of ${FACILITY_TIME_SLOTS.length} windows available on ${slotDate}`}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {FACILITY_TIME_SLOTS.map((slot) => {
                const isTaken = reservedSlots.includes(slot);
                const isPicked = slotTime === slot && !isTaken;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isTaken}
                    onClick={() => setSlotTime(slot)}
                    className={`p-3 min-h-[60px] rounded-lg border text-center transition ${
                      isTaken
                        ? 'border-red-500/30 bg-red-500/10 text-zinc-400 cursor-not-allowed opacity-65'
                        : isPicked
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#121212] font-bold shadow'
                          : 'border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#121212] text-[#121212] dark:text-zinc-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 font-mono-tabular text-sm">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{slot} EAT</span>
                    </div>
                    <span className="block text-[10px] mt-1 uppercase tracking-wider">
                      {isTaken ? 'Reserved' : isPicked ? 'Selected' : 'Available'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Consignment & Depositor Credentials */}
          <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4">
            <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white flex items-center gap-2">
              <span className="font-mono-tabular text-xs px-2 py-0.5 rounded bg-[#D4AF37] text-[#121212]">03</span>
              <span>Depositor &amp; Consignment Particulars</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="space-y-1.5 block">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Material Form *</span>
                <select
                  value={materialType}
                  onChange={(e) => setMaterialType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white"
                >
                  <option>Cast Gold Doré Bars</option>
                  <option>Alluvial Gold Dust / Nuggets</option>
                  <option>Smelted Gold Buttons</option>
                  <option>Refined Bullion / Trade Kilobars</option>
                  <option>Gold Scrap / Jewelry Lot</option>
                </select>
              </label>

              <label className="space-y-1.5 block">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Estimated Gross Weight (grams) *</span>
                <input
                  type="number"
                  min={10}
                  max={500000}
                  step={10}
                  value={estimatedWeightGrams}
                  onChange={(e) => setEstimatedWeightGrams(Math.max(10, Number(e.target.value)))}
                  required
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm text-[#121212] dark:text-white"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Full Name / Authorized Representative *</span>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Samuel Kato"
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Company / Cooperative Name</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Optional corporate entity"
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Passport / National ID / Company Reg No. *</span>
                <input
                  type="text"
                  required
                  value={idOrRegNo}
                  onChange={(e) => setIdOrRegNo(e.target.value)}
                  placeholder="Required for vault gate clearance"
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm text-[#121212] dark:text-white"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Phone / WhatsApp Number *</span>
                <input
                  type="tel"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+256 7XX XXX XXX"
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm text-[#121212] dark:text-white"
                />
              </label>

              <label className="space-y-1.5 block sm:col-span-2">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Official Email Address (Receives Invoice Copy) *</span>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white"
                />
              </label>

              <label className="space-y-1.5 block sm:col-span-2">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Special Witness / Export Notes</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Specify witness attendance, bar size preference, or Entebbe export timing..."
                  className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm text-[#121212] dark:text-white"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right: Live Pro-Forma Summary & Submit */}
        <div className="lg:col-span-4 space-y-5">
          <div className="sticky top-24 p-6 rounded-xl border border-[#D4AF37]/40 bg-white dark:bg-[#171717] space-y-5 shadow-lg">
            <div className="flex items-center gap-2.5 border-b border-black/10 dark:border-white/10 pb-4">
              <FileCheck2 className="w-5 h-5 text-[#D4AF37]" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#0B5D3B] dark:text-[#D4AF37] font-semibold">
                  Pro-Forma Fee Schedule
                </p>
                <h3 className="font-display font-bold text-base text-[#121212] dark:text-white">
                  Instant Invoice Preview
                </h3>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Service</span>
                <span className="font-semibold text-right text-[#121212] dark:text-white max-w-[190px]">{service.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Scheduled Window</span>
                <span className="font-mono-tabular font-semibold text-[#121212] dark:text-white">
                  {slotDate} · {slotTime} EAT
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Lot Weight</span>
                <span className="font-mono-tabular font-semibold text-[#121212] dark:text-white">
                  {estimatedWeightGrams.toLocaleString('en-US')} g
                </span>
              </div>
              <div className="border-t border-black/10 dark:border-white/10 pt-2.5 flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">Refining / Assay Fee</span>
                <span className="font-mono-tabular font-semibold">${serviceFeeUsd.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">Lab &amp; Custody Handling</span>
                <span className="font-mono-tabular font-semibold">${handlingFeeUsd.toFixed(2)}</span>
              </div>
              <div className="border-t border-black/10 dark:border-white/10 pt-3 flex justify-between items-baseline">
                <span className="font-bold text-sm text-[#121212] dark:text-white">Total Due (USD)</span>
                <span className="font-mono-tabular font-extrabold text-xl text-[#0B5D3B] dark:text-[#D4AF37]">
                  ${totalUsd.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-zinc-500">
                <span>UGX Indicative Total</span>
                <span className="font-mono-tabular">UGX {ugxEquivalent.toLocaleString('en-US')}</span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || reservedSlots.includes(slotTime)}
              className="w-full py-3.5 px-5 rounded bg-[#D4AF37] hover:bg-[#e5c24f] disabled:opacity-50 text-[#121212] font-bold text-sm tracking-wide transition flex items-center justify-center gap-2 shadow"
            >
              <CalendarClock className="w-4 h-4" />
              <span>{submitting ? 'Confirming Slot...' : 'Confirm Booking & Generate Invoice'}</span>
            </button>

            <div className="space-y-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 pt-1">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B] dark:text-emerald-400 shrink-0" />
                <span>Generates printable A4 invoice immediately</span>
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>Dispatched directly to {COMPANY_INFO.email}</span>
              </p>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
