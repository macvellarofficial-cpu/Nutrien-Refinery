import { COMPANY_INFO, OFFICIAL_ASSETS } from '../data/refineryData.ts';
import type { SlotBookingRecord, TransactionRecord } from './firebase.ts';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function triggerHtmlDownload(filename: string, htmlContent: string) {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCorporateProfile() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Nutrien Refinery — Corporate Profile 2026</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; color: #121212; margin: 40px auto; max-width: 820px; line-height: 1.6; }
  .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #D4AF37; padding-bottom: 20px; margin-bottom: 28px; }
  .header img { height: 64px; }
  .meta { font-size: 12px; color: #4b5563; text-align: right; }
  h1 { font-size: 24px; margin: 0 0 8px; color: #121212; }
  h2 { font-size: 16px; margin-top: 26px; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; color: #0B5D3B; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
  th, td { border: 1px solid #e5e7eb; padding: 8px 12px; text-align: left; }
  th { background: #f8f7f4; }
  .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; }
</style>
</head>
<body>
  <div class="header">
    <img src="${window.location.origin}${OFFICIAL_ASSETS.logoLight}" alt="Nutrien Refinery" />
    <div class="meta">
      <strong>${COMPANY_INFO.companyName}</strong><br/>
      Reg. No: ${COMPANY_INFO.registrationNumber}<br/>
      Dealer Licence: ${COMPANY_INFO.dealerLicence}<br/>
      ${COMPANY_INFO.fullAddress}
    </div>
  </div>
  <h1>Corporate Profile &amp; Refinery Capabilities Dossier</h1>
  <p><strong>${COMPANY_INFO.brandName}</strong> is a division of <strong>${COMPANY_INFO.companyName}</strong>, operating a licensed precious metals refinery, analytical laboratory, and export logistics desk in Kampala, Uganda.</p>
  <h2>Core Services</h2>
  <ul>
    <li>Gold Buying &amp; Traceable Sourcing</li>
    <li>ISO-Aligned Fire Assay &amp; XRF Spectroscopy</li>
    <li>Induction Smelting &amp; Electrolytic Refining (999.9‰)</li>
    <li>Bullion Manufacturing, Vault Storage &amp; Armored Export Logistics</li>
    <li>Dedicated Transaction Accounts (Silver, Gold &amp; Platinum Institutional Mandates)</li>
  </ul>
  <h2>Compliance &amp; Traceability Framework</h2>
  <table>
    <tr><th>Statutory Registration</th><td>Republic of Uganda Registration No. ${COMPANY_INFO.registrationNumber}</td></tr>
    <tr><th>Precious Metals Licence</th><td>Precious Metals Dealer Licence ${COMPANY_INFO.dealerLicence}</td></tr>
    <tr><th>Due Diligence Standard</th><td>Mandatory KYC, AML, Beneficial Ownership &amp; OECD Chain-of-Custody</td></tr>
    <tr><th>Official Trade &amp; Compliance Desk</th><td>${COMPANY_INFO.email} · ${COMPANY_INFO.phone}</td></tr>
  </table>
  <div class="footer">
    Issued by ${COMPANY_INFO.companyName} · ${COMPANY_INFO.fullAddress} · ${COMPANY_INFO.website}<br/>
    Participation in all refining or DTA mandates is governed strictly by signed commercial agreements and applicable KYC/AML laws.
  </div>
</body>
</html>`;
  triggerHtmlDownload('Nutrien_Refinery_Corporate_Profile_2026.html', html);
}

export function downloadKycChecklist() {
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8" /><title>Nutrien Refinery — KYC & AML Onboarding Checklist</title>
<style>body{font-family:Arial,sans-serif;max-width:780px;margin:40px auto;color:#121212;line-height:1.6}h1{border-bottom:2px solid #D4AF37;padding-bottom:10px}li{margin:8px 0}</style>
</head>
<body>
  <h1>Nutrien Refinery — Institutional KYC &amp; AML Onboarding Checklist</h1>
  <p><strong>${COMPANY_INFO.companyName}</strong> · Reg: ${COMPANY_INFO.registrationNumber} · Licence: ${COMPANY_INFO.dealerLicence}</p>
  <ol>
    <li>Certificate of Incorporation / Business Registration Certificate</li>
    <li>Valid Precious Metals / Mining / Import-Export Licence (where applicable)</li>
    <li>Memorandum &amp; Articles of Association and Register of Beneficial Owners (&ge; 10% UBO)</li>
    <li>Valid Government Passport or National ID for All Directors &amp; Authorized Signatories</li>
    <li>Proof of Registered Corporate Address (Utility Bill or Lease Agreement &le; 90 days)</li>
    <li>Signed Source of Funds &amp; Mineral Origin / Chain-of-Custody Declaration</li>
  </ol>
  <p>Submit documents securely via the Client Portal or dispatch certified copies to <strong>${COMPANY_INFO.email}</strong>.</p>
</body></html>`;
  triggerHtmlDownload('Nutrien_Refinery_KYC_AML_Checklist.html', html);
}

export function downloadAssayCertificate(tx?: Partial<TransactionRecord>) {
  const ref = esc(tx?.assayReportRef || tx?.txRef || 'NTR-ASSAY-2026-0842');
  const client = esc(tx?.clientName || 'Authorized Commercial Counterparty');
  const material = esc(tx?.materialType || 'Refined Gold Bullion / Cast Doré');
  const gross = tx?.grossWeightGrams ?? 5000;
  const refined = tx?.refinedWeightGrams ?? 4820;
  const fineness = esc(tx?.assayFineness || '995.0‰ / 23.88K');

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8" /><title>Assay Certificate — ${ref}</title>
<style>
  body{font-family:Arial,sans-serif;max-width:800px;margin:36px auto;color:#111;border:2px solid #D4AF37;padding:32px}
  .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #121212;padding-bottom:16px}
  .top img{height:58px}
  table{width:100%;border-collapse:collapse;margin:20px 0}
  td,th{border:1px solid #d1d5db;padding:10px;text-align:left;font-size:13px}
  th{background:#f3f4f6}
</style>
</head>
<body>
  <div class="top">
    <img src="${window.location.origin}${OFFICIAL_ASSETS.logoLight}" alt="Nutrien Refinery" />
    <div style="text-align:right;font-size:12px">
      <strong>NUTRIEN MINERALS LIMITED</strong><br/>
      Reg. No: ${COMPANY_INFO.registrationNumber}<br/>
      Dealer Licence: ${COMPANY_INFO.dealerLicence}<br/>
      Kampala, Uganda · ${COMPANY_INFO.email}
    </div>
  </div>
  <h2 style="color:#0B5D3B;margin-top:24px;">OFFICIAL LABORATORY ASSAY CERTIFICATE</h2>
  <p>Certificate Reference: <strong>${ref}</strong></p>
  <table>
    <tr><th>Client / Counterparty</th><td>${client}</td></tr>
    <tr><th>Material Description</th><td>${material}</td></tr>
    <tr><th>Analytical Methods</th><td>ISO-11426 Fire Assay Cupellation &amp; Thermo Scientific Niton XL2 XRF</td></tr>
    <tr><th>Incoming Gross Weight</th><td>${gross.toLocaleString()} g</td></tr>
    <tr><th>Certified Fine Gold Weight</th><td>${refined.toLocaleString()} g</td></tr>
    <tr><th>Certified Fineness</th><td><strong>${fineness}</strong></td></tr>
  </table>
  <p style="font-size:12px;color:#4b5563;">Verified under Ugandan Precious Metals Dealer Licence ${COMPANY_INFO.dealerLicence}. For authentication inquiries contact ${COMPANY_INFO.email} or ${COMPANY_INFO.phone}.</p>
</body></html>`;
  triggerHtmlDownload(`Nutrien_Assay_Certificate_${ref}.html`, html);
}

export function downloadExportDossier(tx?: Partial<TransactionRecord>) {
  const ref = esc(tx?.exportDocRef || tx?.txRef || 'NTR-EXP-2026-0842');
  const client = esc(tx?.clientName || 'Authorized International Offtaker');
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8" /><title>Export &amp; Origin Dossier — ${ref}</title>
<style>body{font-family:Arial,sans-serif;max-width:780px;margin:36px auto;color:#111;padding:24px;border:1px solid #ccc}th,td{border:1px solid #ddd;padding:8px 10px;text-align:left}table{width:100%;border-collapse:collapse;margin-top:16px}</style>
</head>
<body>
  <h2>NUTRIEN REFINERY — EXPORT &amp; CHAIN-OF-CUSTODY DOSSIER</h2>
  <p>Exporter: ${COMPANY_INFO.companyName} (Reg. ${COMPANY_INFO.registrationNumber} · Licence ${COMPANY_INFO.dealerLicence})</p>
  <table>
    <tr><th>Export Dossier Ref</th><td>${ref}</td></tr>
    <tr><th>Consignee</th><td>${client}</td></tr>
    <tr><th>Port of Dispatch</th><td>Entebbe International Airport (EBB), Uganda</td></tr>
    <tr><th>Enclosed Clearances</th><td>DGSM Export Permit · URA Customs Release · Certificate of Origin · ICGLR Verification · Assay Certificate</td></tr>
    <tr><th>Compliance Contact</th><td>${COMPANY_INFO.email} · ${COMPANY_INFO.phone}</td></tr>
  </table>
</body></html>`;
  triggerHtmlDownload(`Nutrien_Export_Dossier_${ref}.html`, html);
}

export function downloadBookingInvoiceHtml(booking: SlotBookingRecord) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Invoice ${esc(booking.invoiceNumber)} — Nutrien Refinery</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; color: #111827; max-width: 820px; margin: 32px auto; padding: 32px; border: 1px solid #d1d5db; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #D4AF37; padding-bottom: 18px; }
  .top img { height: 60px; }
  table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
  th, td { border: 1px solid #e5e7eb; padding: 10px 12px; text-align: left; }
  th { background: #f8f7f4; }
  .total { font-size: 16px; font-weight: bold; background: #fefce8; }
</style>
</head>
<body>
  <div class="top">
    <div>
      <img src="${window.location.origin}${OFFICIAL_ASSETS.logoLight}" alt="Nutrien Refinery" />
      <p style="font-size:12px;margin:8px 0 0;color:#4b5563;">
        ${COMPANY_INFO.companyName}<br/>
        Reg. No: ${COMPANY_INFO.registrationNumber} · Licence: ${COMPANY_INFO.dealerLicence}<br/>
        ${COMPANY_INFO.fullAddress}<br/>
        ${COMPANY_INFO.email} · ${COMPANY_INFO.phone}
      </p>
    </div>
    <div style="text-align:right;">
      <h1 style="margin:0;font-size:22px;color:#0B5D3B;">PRO-FORMA INVOICE</h1>
      <p style="font-size:13px;margin:6px 0;">
        <strong>Invoice No:</strong> ${esc(booking.invoiceNumber)}<br/>
        <strong>Booking Ref:</strong> ${esc(booking.bookingRef)}<br/>
        <strong>Slot (EAT):</strong> ${esc(booking.slotDate)} at ${esc(booking.slotTime)}<br/>
        <strong>Status:</strong> ${esc(booking.status.toUpperCase())}
      </p>
    </div>
  </div>
  <h3 style="margin-top:24px;">Client &amp; Consignment Details</h3>
  <table>
    <tr><th>Client Name</th><td>${esc(booking.clientName)}</td><th>Company</th><td>${esc(booking.companyName || 'Individual / Direct')}</td></tr>
    <tr><th>ID / Reg Number</th><td>${esc(booking.idOrRegNo)}</td><th>Phone / Email</th><td>${esc(booking.clientPhone)} · ${esc(booking.clientEmail)}</td></tr>
    <tr><th>Material Type</th><td>${esc(booking.materialType)}</td><th>Estimated Weight</th><td>${booking.estimatedWeightGrams.toLocaleString()} g</td></tr>
  </table>
  <h3 style="margin-top:24px;">Itemized Service Charges</h3>
  <table>
    <tr><th>Description</th><th style="text-align:right;">Amount (USD)</th></tr>
    <tr><td>${esc(booking.serviceType)} (${booking.estimatedWeightGrams.toLocaleString()} g batch)</td><td style="text-align:right;">$${booking.serviceFeeUsd.toFixed(2)}</td></tr>
    <tr><td>Laboratory Chain-of-Custody, Crucible &amp; Security Handling</td><td style="text-align:right;">$${booking.handlingFeeUsd.toFixed(2)}</td></tr>
    <tr class="total"><td>Total Due (USD)</td><td style="text-align:right;">$${booking.totalUsd.toFixed(2)} USD</td></tr>
    <tr><td>Indicative UGX Equivalent</td><td style="text-align:right;">UGX ${booking.ugxEquivalent.toLocaleString()}</td></tr>
  </table>
  <p style="margin-top:22px;font-size:12px;color:#4b5563;">
    Present this printed invoice and original government ID at Akright City, Bwebajja, Entebbe Road, Kampala 15 minutes prior to your reserved slot. Copy routed to ${COMPANY_INFO.email}.
  </p>
</body>
</html>`;
  triggerHtmlDownload(`${booking.invoiceNumber}.html`, html);
}
