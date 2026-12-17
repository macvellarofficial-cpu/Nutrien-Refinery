import { Download, Mail, Printer, X, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { COMPANY_INFO, OFFICIAL_ASSETS } from '../data/refineryData.ts';
import { downloadBookingInvoiceHtml } from '../lib/documents.ts';

export function PrintableInvoiceModal() {
  const { activeInvoice, setActiveInvoice, t } = useApp();
  if (!activeInvoice) return null;

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Booking Confirmation ${activeInvoice.invoiceNumber} (${activeInvoice.slotDate} ${activeInvoice.slotTime} EAT)`
  )}&body=${encodeURIComponent(
    `Booking Reference: ${activeInvoice.bookingRef}\nInvoice Number: ${activeInvoice.invoiceNumber}\nService: ${activeInvoice.serviceType}\nSlot: ${activeInvoice.slotDate} at ${activeInvoice.slotTime} EAT\nClient: ${activeInvoice.clientName}\nID / Reg: ${activeInvoice.idOrRegNo}\nEstimated Weight: ${activeInvoice.estimatedWeightGrams} g\nTotal Due: $${activeInvoice.totalUsd.toFixed(2)} USD (UGX ${activeInvoice.ugxEquivalent.toLocaleString()})`
  )}`;

  return (
    <div className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-2.5 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-3xl max-h-[94dvh] overflow-y-auto bg-white text-[#121212] rounded-xl shadow-2xl my-auto border border-[#D4AF37]/40">
        {/* Top Action Toolbar (Hidden when printing) */}
        <div className="sticky top-0 z-10 no-print flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 sm:px-6 py-3.5 bg-[#121212] text-white border-b border-white/10">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="truncate">Dispatched to {COMPANY_INFO.email}</span>
            </div>
            <button
              type="button"
              onClick={() => setActiveInvoice(null)}
              className="sm:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded hover:bg-white/10 text-zinc-300 shrink-0"
              aria-label="Close Invoice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-xs transition"
            >
              <Printer className="w-4 h-4" />
              <span>{t.common.printInvoice}</span>
            </button>
            <button
              type="button"
              onClick={() => downloadBookingInvoiceHtml(activeInvoice)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded border border-white/20 hover:bg-white/10 text-white font-semibold text-xs transition"
            >
              <Download className="w-4 h-4" />
              <span>Download HTML</span>
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded border border-white/20 hover:bg-white/10 text-zinc-200 text-xs transition"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>Email Copy</span>
            </a>
            <button
              type="button"
              onClick={() => setActiveInvoice(null)}
              className="hidden sm:inline-flex min-w-[40px] min-h-[40px] items-center justify-center rounded hover:bg-white/10 text-zinc-300"
              aria-label="Close Invoice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 Invoice Document */}
        <div id="printable-invoice-root" className="p-5 sm:p-10 space-y-6 bg-white text-[#121212]">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b-2 border-[#D4AF37] pb-6">
            <div className="space-y-2">
              <img
                src={OFFICIAL_ASSETS.logoLight}
                alt="Nutrien Refinery"
                className="h-14 w-auto object-contain"
              />
              <div className="text-xs text-zinc-600 space-y-0.5">
                <p className="font-bold text-sm text-[#121212]">{COMPANY_INFO.companyName}</p>
                <p>Reg. No: {COMPANY_INFO.registrationNumber} · Dealer Licence: {COMPANY_INFO.dealerLicence}</p>
                <p>{COMPANY_INFO.fullAddress}</p>
                <p>{COMPANY_INFO.email} · {COMPANY_INFO.phone}</p>
              </div>
            </div>

            <div className="sm:text-right space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B5D3B]">
                Official Pro-Forma Invoice
              </p>
              <p className="font-display font-extrabold text-xl font-mono-tabular text-[#121212]">
                {activeInvoice.invoiceNumber}
              </p>
              <div className="text-xs text-zinc-600 space-y-0.5 pt-1 font-mono-tabular">
                <p>Booking Ref: <strong className="text-[#121212]">{activeInvoice.bookingRef}</strong></p>
                <p>Scheduled Slot: <strong className="text-[#121212]">{activeInvoice.slotDate} · {activeInvoice.slotTime} EAT</strong></p>
                <p>Issued: {new Date(activeInvoice.createdAtLocal || Date.now()).toLocaleDateString('en-GB')}</p>
              </div>
            </div>
          </div>

          {/* Client & Consignment Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="p-4 rounded bg-zinc-50 border border-zinc-200 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Billed To / Depositor</p>
              <p className="font-bold text-sm text-[#121212]">{activeInvoice.clientName}</p>
              {activeInvoice.companyName && <p className="text-zinc-700">{activeInvoice.companyName}</p>}
              <p className="font-mono-tabular text-zinc-600">ID / Reg No: {activeInvoice.idOrRegNo}</p>
              <p className="text-zinc-600">{activeInvoice.clientEmail} · {activeInvoice.clientPhone}</p>
            </div>

            <div className="p-4 rounded bg-zinc-50 border border-zinc-200 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Facility Intake Summary</p>
              <p className="font-bold text-sm text-[#121212]">{activeInvoice.serviceType}</p>
              <p className="text-zinc-700">Material: {activeInvoice.materialType}</p>
              <p className="font-mono-tabular text-zinc-600">
                Declared Gross Weight: {activeInvoice.estimatedWeightGrams.toLocaleString('en-US')} g
              </p>
              <p className="text-[#0B5D3B] font-semibold uppercase">Status: {activeInvoice.status}</p>
            </div>
          </div>

          {/* Itemized Fee Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse border border-zinc-200">
              <thead>
                <tr className="bg-zinc-100 text-zinc-700">
                  <th className="border border-zinc-200 px-4 py-3 text-left font-bold">Service Description</th>
                  <th className="border border-zinc-200 px-4 py-3 text-right font-bold">Lot Weight</th>
                  <th className="border border-zinc-200 px-4 py-3 text-right font-bold">Amount (USD)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-zinc-200 px-4 py-3">
                    <p className="font-semibold text-[#121212]">{activeInvoice.serviceType}</p>
                    <p className="text-zinc-500 mt-0.5">Scheduled furnace / analytical laboratory window ({activeInvoice.slotDate} {activeInvoice.slotTime} EAT)</p>
                  </td>
                  <td className="border border-zinc-200 px-4 py-3 text-right font-mono-tabular">
                    {activeInvoice.estimatedWeightGrams.toLocaleString('en-US')} g
                  </td>
                  <td className="border border-zinc-200 px-4 py-3 text-right font-mono-tabular font-semibold">
                    ${activeInvoice.serviceFeeUsd.toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className="border border-zinc-200 px-4 py-3">
                    <p className="font-semibold text-[#121212]">Laboratory Chain-of-Custody, Crucible &amp; Security Handling</p>
                    <p className="text-zinc-500 mt-0.5">Witness sampling, weighbridge logging &amp; certificate issuance</p>
                  </td>
                  <td className="border border-zinc-200 px-4 py-3 text-right font-mono-tabular">Flat</td>
                  <td className="border border-zinc-200 px-4 py-3 text-right font-mono-tabular font-semibold">
                    ${activeInvoice.handlingFeeUsd.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-[#FAF6E8]">
                  <td colSpan={2} className="border border-zinc-200 px-4 py-3 text-right font-bold text-sm text-[#121212]">
                    Total Due (USD)
                  </td>
                  <td className="border border-zinc-200 px-4 py-3 text-right font-mono-tabular font-extrabold text-base text-[#0B5D3B]">
                    ${activeInvoice.totalUsd.toFixed(2)} USD
                  </td>
                </tr>
                <tr>
                  <td colSpan={2} className="border border-zinc-200 px-4 py-2.5 text-right text-zinc-600">
                    Indicative UGX Settlement Equivalent
                  </td>
                  <td className="border border-zinc-200 px-4 py-2.5 text-right font-mono-tabular font-semibold text-zinc-700">
                    UGX {activeInvoice.ugxEquivalent.toLocaleString('en-US')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {activeInvoice.notes && (
            <div className="p-3.5 rounded bg-zinc-50 border border-zinc-200 text-xs">
              <p className="font-semibold text-zinc-700">Depositor Notes:</p>
              <p className="text-zinc-600 mt-0.5">{activeInvoice.notes}</p>
            </div>
          )}

          {/* Check-in & Authorization Footer */}
          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row justify-between gap-4 text-[11px] text-zinc-600">
            <div className="space-y-1 max-w-md">
              <p className="font-bold text-[#121212]">Facility Check-In Instructions</p>
              <p>
                Please present this printed pro-forma invoice and original Government Passport / National ID at Akright City, Bwebajja, Entebbe Road 15 minutes prior to your reserved slot. All fees are payable at the refinery accounts desk or via commercial bank transfer prior to melt initiation.
              </p>
            </div>
            <div className="sm:text-right space-y-1">
              <p className="font-bold text-[#121212]">Authorized By</p>
              <p>Nutrien Minerals Limited · Operations Desk</p>
              <p className="font-mono-tabular">Licence {COMPANY_INFO.dealerLicence} · {COMPANY_INFO.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
