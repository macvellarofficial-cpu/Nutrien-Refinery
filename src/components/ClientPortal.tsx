import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  LogOut,
  MessageSquare,
  Plus,
  Printer,
  Send,
  ShieldCheck,
  Upload,
  UserCheck,
  CalendarClock,
  Inbox,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { COMPANY_INFO, OFFICIAL_ASSETS, TRANSACTION_STAGES } from '../data/refineryData.ts';
import {
  createClientTransaction,
  fetchAllBookingsForAdmin,
  fetchAllInquiriesForAdmin,
  fetchAllKycForAdmin,
  fetchAllTransactionsForAdmin,
  fetchMyBookings,
  fetchMyKyc,
  fetchMyTransactions,
  logOut,
  sendGeneralMessage,
  signInWithGoogle,
  submitKycSubmission,
  subscribeGeneralMessages,
  updateBookingStatusForAdmin,
  updateInquiryStatusForAdmin,
  updateKycStatusForAdmin,
  updateTransactionStageForAdmin,
  type InquiryRecord,
  type KycRecord,
  type SecureMessageRecord,
  type SlotBookingRecord,
  type TransactionRecord,
} from '../lib/firebase.ts';
import {
  downloadAssayCertificate,
  downloadCorporateProfile,
  downloadExportDossier,
  downloadKycChecklist,
} from '../lib/documents.ts';

type PortalTab = 'overview' | 'kyc' | 'transactions' | 'bookings' | 'messages' | 'admin';

async function compressFileToDataUrl(file: File): Promise<string> {
  if (file.type.startsWith('image/')) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 900;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas unavailable'));
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.65).slice(0, 180000));
        };
        img.onerror = () => reject(new Error('Invalid image file'));
        img.src = String(reader.result);
      };
      reader.onerror = () => reject(new Error('Unable to read file'));
      reader.readAsDataURL(file);
    });
  }

  return new Promise((resolve, reject) => {
    if (file.size > 130_000) {
      reject(new Error('Non-image files must be <= 130 KB for encrypted portal storage, or upload a photo/scan (JPG/PNG).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).slice(0, 180000));
    reader.onerror = () => reject(new Error('Failed to read document'));
    reader.readAsDataURL(file);
  });
}

export function ClientPortal() {
  const { user, authReady, isAdmin, navigate, setActiveInvoice, t } = useApp();
  const [tab, setTab] = useState<PortalTab>('overview');
  const [authError, setAuthError] = useState('');

  // Client Data
  const [kyc, setKyc] = useState<KycRecord | null>(null);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [bookings, setBookings] = useState<SlotBookingRecord[]>([]);
  const [messages, setMessages] = useState<SecureMessageRecord[]>([]);

  // KYC Form State
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [country, setCountry] = useState('');
  const [idType, setIdType] = useState<KycRecord['idType']>('Passport');
  const [idNumber, setIdNumber] = useState('');
  const [idDocumentName, setIdDocumentName] = useState('Passport_Scan.jpg');
  const [idDocumentData, setIdDocumentData] = useState('');
  const [companyDocName, setCompanyDocName] = useState('Certificate_of_Incorporation.pdf');
  const [companyDocData, setCompanyDocData] = useState('');
  const [sourceOfFunds, setSourceOfFunds] = useState('');
  const [kycSaving, setKycSaving] = useState(false);
  const [kycMsg, setKycMsg] = useState('');

  // New Consignment Form
  const [txClientName, setTxClientName] = useState('');
  const [txTier, setTxTier] = useState<TransactionRecord['dtaTier']>('Gold');
  const [txMaterial, setTxMaterial] = useState('Cast Gold Doré Bars');
  const [txWeight, setTxWeight] = useState(2500);
  const [txNotes, setTxNotes] = useState('');
  const [txCreating, setTxCreating] = useState(false);

  // Messaging
  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [msgTargetUid, setMsgTargetUid] = useState('');

  // Admin Desk State
  const [adminKycs, setAdminKycs] = useState<KycRecord[]>([]);
  const [adminTxs, setAdminTxs] = useState<TransactionRecord[]>([]);
  const [adminBookings, setAdminBookings] = useState<SlotBookingRecord[]>([]);
  const [adminInquiries, setAdminInquiries] = useState<InquiryRecord[]>([]);
  const [adminSection, setAdminSection] = useState<'kyc' | 'tx' | 'bookings' | 'inquiries'>('kyc');

  useEffect(() => {
    if (!user) return;
    setFullName((prev) => prev || user.displayName || '');
    setTxClientName((prev) => prev || user.displayName || '');

    void fetchMyKyc(user.uid).then((rec) => {
      if (rec) {
        setKyc(rec);
        setFullName(rec.fullName);
        setCompanyName(rec.companyName);
        setRegistrationNumber(rec.registrationNumber);
        setCountry(rec.country);
        setIdType(rec.idType);
        setIdNumber(rec.idNumber);
        setIdDocumentName(rec.idDocumentName);
        setCompanyDocName(rec.companyDocName);
        setSourceOfFunds(rec.sourceOfFunds);
      }
    });

    void fetchMyTransactions(user.uid).then(setTransactions).catch(() => {});
    void fetchMyBookings(user.uid).then(setBookings).catch(() => {});

    const unsub = subscribeGeneralMessages(user.uid, isAdmin, setMessages);
    return () => unsub();
  }, [user, isAdmin]);

  useEffect(() => {
    if (!user || !isAdmin || tab !== 'admin') return;
    void fetchAllKycForAdmin().then(setAdminKycs).catch(() => {});
    void fetchAllTransactionsForAdmin().then(setAdminTxs).catch(() => {});
    void fetchAllBookingsForAdmin().then(setAdminBookings).catch(() => {});
    void fetchAllInquiriesForAdmin().then(setAdminInquiries).catch(() => {});
  }, [user, isAdmin, tab]);

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch {
      setAuthError('Sign-in popup was closed or blocked. Please enable popups and try again.');
    }
  };

  const handleKycFile = async (e: React.ChangeEvent<HTMLInputElement>, target: 'id' | 'corp') => {
    const file = e.target.files?.[0];
    if (!file) return;
    setKycMsg('');
    try {
      const encoded = await compressFileToDataUrl(file);
      if (target === 'id') {
        setIdDocumentName(file.name);
        setIdDocumentData(encoded);
      } else {
        setCompanyDocName(file.name);
        setCompanyDocData(encoded);
      }
    } catch (err) {
      setKycMsg(err instanceof Error ? err.message : 'File upload rejected.');
    }
  };

  const handleKycSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setKycSaving(true);
    setKycMsg('');
    try {
      await submitKycSubmission(user, {
        fullName,
        companyName,
        registrationNumber,
        country,
        idType,
        idNumber,
        idDocumentName,
        ...(idDocumentData ? { idDocumentData } : {}),
        companyDocName,
        ...(companyDocData ? { companyDocData } : {}),
        sourceOfFunds,
      });
      const updated = await fetchMyKyc(user.uid);
      setKyc(updated);
      setKycMsg(`KYC dossier submitted and compliance alert sent to ${COMPANY_INFO.email}.`);
    } catch {
      setKycMsg('Failed to save KYC submission. Please check all required fields.');
    } finally {
      setKycSaving(false);
    }
  };

  const handleCreateTx = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setTxCreating(true);
    try {
      await createClientTransaction(user, {
        clientName: txClientName || user.displayName || 'Authorized Client',
        dtaTier: txTier,
        materialType: txMaterial,
        grossWeightGrams: txWeight,
        notes: txNotes,
      });
      const next = await fetchMyTransactions(user.uid);
      setTransactions(next);
      setTxNotes('');
    } finally {
      setTxCreating(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !msgSubject.trim() || !msgBody.trim()) return;
    const ownerUid = isAdmin && msgTargetUid.trim() ? msgTargetUid.trim() : user.uid;
    await sendGeneralMessage(user, {
      ownerUid,
      senderRole: isAdmin ? 'admin' : 'client',
      subject: msgSubject,
      body: msgBody,
    });
    setMsgSubject('');
    setMsgBody('');
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center text-sm text-zinc-500">
        Initializing Nutrien Client Portal...
      </div>
    );
  }

  if (!user) {
    return (
      <section className="max-w-xl mx-auto px-4 py-20">
        <div className="p-8 rounded-2xl border border-[#D4AF37]/35 bg-white dark:bg-[#171717] shadow-xl text-center space-y-6">
          <div className="inline-flex p-2.5 rounded-xl bg-[#121212] border border-[#D4AF37]/40 shadow-md mx-auto">
            <img
              src={OFFICIAL_ASSETS.logoDark}
              alt="Nutrien Refinery"
              className="h-12 w-12 object-contain"
            />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B5D3B] dark:text-[#D4AF37]">
              Encrypted Client &amp; Compliance Desk
            </p>
            <h1 className="font-display font-extrabold text-2xl text-[#121212] dark:text-white">
              {t.sections.portalTitle}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Sign in with Google to submit institutional KYC documents, track 13-stage bullion transactions, download signed Assay Reports, view your booked smelting invoices, and message{' '}
              <strong>{COMPANY_INFO.email}</strong>.
            </p>
          </div>

          {authError && <p className="text-xs text-red-500">{authError}</p>}

          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3.5 px-5 rounded bg-[#D4AF37] hover:bg-[#e5c24f] text-[#121212] font-bold text-sm transition flex items-center justify-center gap-2 shadow"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Sign In with Google</span>
          </button>

          <p className="text-[11px] text-zinc-500">
            Protected under Nutrien Minerals Limited Compliance · Reg. {COMPANY_INFO.registrationNumber}
          </p>
        </div>
      </section>
    );
  }

  const tabs: Array<{ id: PortalTab; label: string; icon: typeof ShieldCheck }> = [
    { id: 'overview', label: 'Overview', icon: ShieldCheck },
    { id: 'kyc', label: 'KYC & Documents', icon: UserCheck },
    { id: 'transactions', label: '13-Stage Tracker', icon: ClipboardCheck },
    { id: 'bookings', label: 'Booked Invoices', icon: CalendarClock },
    { id: 'messages', label: 'Secure Messages', icon: MessageSquare },
    ...(isAdmin ? [{ id: 'admin' as const, label: 'Compliance Admin Desk', icon: Inbox }] : []),
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Portal Header */}
      <div className="p-4 sm:p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div className="p-1.5 rounded-xl bg-[#121212] border border-[#D4AF37]/40 dark:bg-transparent dark:border-transparent shrink-0">
            <img
              src={OFFICIAL_ASSETS.logoDark}
              alt="Nutrien Refinery"
              className="h-10 w-10 object-contain"
            />
          </div>
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#0B5D3B] dark:text-[#D4AF37] truncate">
              {isAdmin ? 'Compliance Administrator' : 'Verified Client Account'} · {user.email}
            </p>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#121212] dark:text-white truncate">
              Welcome, {user.displayName || user.email}
            </h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate('book-slot')}
            className="flex-1 sm:flex-none px-4 min-h-[42px] rounded bg-[#D4AF37] text-[#121212] font-bold text-xs"
          >
            Book Smelting Slot
          </button>
          <button
            type="button"
            onClick={() => void logOut()}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[42px] rounded border border-black/15 dark:border-white/15 text-xs font-semibold hover:border-red-500/50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 border-b border-black/10 dark:border-white/10 pb-3">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 sm:px-4 min-h-[42px] rounded text-xs font-semibold transition ${
                active
                  ? 'bg-[#D4AF37] text-[#121212]'
                  : 'bg-white dark:bg-[#171717] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-2">
            <p className="text-xs text-zinc-500">KYC Verification Status</p>
            <p className="font-display font-bold text-lg text-[#0B5D3B] dark:text-[#D4AF37] uppercase">
              {kyc?.status ? kyc.status.replace('_', ' ') : 'Not Submitted'}
            </p>
            <button type="button" onClick={() => setTab('kyc')} className="text-xs font-semibold underline">
              Manage KYC &amp; Uploads →
            </button>
          </div>
          <div className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-2">
            <p className="text-xs text-zinc-500">Active Consignments</p>
            <p className="font-mono-tabular font-extrabold text-2xl text-[#121212] dark:text-white">
              {transactions.length}
            </p>
            <button type="button" onClick={() => setTab('transactions')} className="text-xs font-semibold underline">
              Open 13-Stage Tracker →
            </button>
          </div>
          <div className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-2">
            <p className="text-xs text-zinc-500">Reserved Smelting / Assay Invoices</p>
            <p className="font-mono-tabular font-extrabold text-2xl text-[#121212] dark:text-white">
              {bookings.length}
            </p>
            <button type="button" onClick={() => setTab('bookings')} className="text-xs font-semibold underline">
              Print / Download Invoices →
            </button>
          </div>

          <div className="md:col-span-3 p-6 rounded-xl border border-[#D4AF37]/30 bg-white dark:bg-[#171717] flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base text-[#121212] dark:text-white">
                Compliance Document Kit
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Download official corporate credentials, onboarding checklists, and sample laboratory reports.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={downloadCorporateProfile} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-black/15 dark:border-white/15 text-xs font-semibold">
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" /> Corporate Profile
              </button>
              <button type="button" onClick={downloadKycChecklist} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-black/15 dark:border-white/15 text-xs font-semibold">
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" /> KYC Checklist
              </button>
              <button type="button" onClick={() => downloadAssayCertificate()} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-black/15 dark:border-white/15 text-xs font-semibold">
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" /> Sample Assay Cert
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: KYC & Document Uploads */}
      {tab === 'kyc' && (
        <form onSubmit={handleKycSubmit} className="p-6 sm:p-8 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-[#121212] dark:text-white">
                Institutional KYC &amp; Beneficial Ownership Dossier
              </h2>
              <p className="text-zinc-500">Reviewed directly by Nutrien Minerals Limited Compliance ({COMPANY_INFO.email})</p>
            </div>
            {kyc && (
              <span className="font-mono-tabular font-bold uppercase text-xs text-[#0B5D3B] dark:text-[#D4AF37]">
                Status: {kyc.status.replace('_', ' ')}
              </span>
            )}
          </div>

          {kyc?.reviewerNote && (
            <div className="p-3.5 rounded bg-amber-500/10 border border-amber-500/30 text-xs">
              <strong>Compliance Officer Note:</strong> {kyc.reviewerNote}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1 block">
              <span className="font-semibold">Authorized Signatory Full Name *</span>
              <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Legal Company / Cooperative Name *</span>
              <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Company Registration / Mining Licence No. *</span>
              <input type="text" required value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Country of Incorporation *</span>
              <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Primary Identification Type *</span>
              <select value={idType} onChange={(e) => setIdType(e.target.value as KycRecord['idType'])} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm">
                <option value="Passport">Passport</option>
                <option value="National ID">National ID</option>
                <option value="Corporate Certificate">Corporate Certificate</option>
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Identification Number *</span>
              <input type="text" required value={idNumber} onChange={(e) => setIdNumber(e.target.value)} className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm" />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="p-4 rounded-lg border border-dashed border-[#D4AF37]/50 bg-[#F8F7F4] dark:bg-[#121212] block cursor-pointer space-y-1.5">
              <span className="font-semibold flex items-center gap-2 text-[#0B5D3B] dark:text-[#D4AF37]">
                <Upload className="w-4 h-4" />
                <span>Upload Signatory ID / Passport Scan (Image)</span>
              </span>
              <span className="block text-[11px] text-zinc-500">Current: {idDocumentName}</span>
              <input type="file" accept="image/*,.pdf" onChange={(e) => void handleKycFile(e, 'id')} className="sr-only" />
            </label>

            <label className="p-4 rounded-lg border border-dashed border-[#D4AF37]/50 bg-[#F8F7F4] dark:bg-[#121212] block cursor-pointer space-y-1.5">
              <span className="font-semibold flex items-center gap-2 text-[#0B5D3B] dark:text-[#D4AF37]">
                <Upload className="w-4 h-4" />
                <span>Upload Corporate Registration / Origin Doc</span>
              </span>
              <span className="block text-[11px] text-zinc-500">Current: {companyDocName}</span>
              <input type="file" accept="image/*,.pdf" onChange={(e) => void handleKycFile(e, 'corp')} className="sr-only" />
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="font-semibold">Source of Funds &amp; Mineral Provenance Declaration *</span>
            <textarea rows={3} required value={sourceOfFunds} onChange={(e) => setSourceOfFunds(e.target.value)} placeholder="Describe banking provenance or mining concession licence origin..." className="w-full px-3.5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
          </label>

          {kycMsg && (
            <p className="text-xs font-semibold text-[#0B5D3B] dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{kycMsg}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={kycSaving || kyc?.status === 'approved'}
            className="px-6 py-3 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs hover:bg-[#e5c24f] disabled:opacity-50 transition"
          >
            {kyc?.status === 'approved' ? 'KYC Approved & Locked' : kycSaving ? 'Submitting Dossier...' : 'Submit KYC for Compliance Review'}
          </button>
        </form>
      )}

      {/* Tab 3: 13-Stage Transaction Tracker */}
      {tab === 'transactions' && (
        <div className="space-y-6">
          <form onSubmit={handleCreateTx} className="p-4 sm:p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end text-xs">
            <label className="space-y-1 block">
              <span className="font-semibold">Mandate Tier</span>
              <select value={txTier} onChange={(e) => setTxTier(e.target.value as TransactionRecord['dtaTier'])} className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm">
                <option value="Silver">Silver DTA</option>
                <option value="Gold">Gold DTA</option>
                <option value="Platinum">Platinum DTA</option>
                <option value="Spot">Spot Refining</option>
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Material</span>
              <input type="text" value={txMaterial} onChange={(e) => setTxMaterial(e.target.value)} className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Gross Weight (g)</span>
              <input type="number" min={10} value={txWeight} onChange={(e) => setTxWeight(Number(e.target.value))} className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular text-sm" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Consignment Note</span>
              <input type="text" value={txNotes} onChange={(e) => setTxNotes(e.target.value)} placeholder="Lot description" className="w-full px-3 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] text-sm" />
            </label>
            <button type="submit" disabled={txCreating} className="sm:col-span-2 lg:col-span-1 min-h-[44px] py-2.5 px-4 rounded bg-[#0B5D3B] text-white font-semibold flex items-center justify-center gap-1.5">
              <Plus className="w-4 h-4" />
              <span>{txCreating ? 'Creating...' : 'Register Lot'}</span>
            </button>
          </form>

          {transactions.length === 0 ? (
            <div className="p-8 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] text-center text-xs text-zinc-500">
              No active consignments yet. Register a new consignment lot above to track stages 01–13.
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((tx) => {
                const stageMeta = TRANSACTION_STAGES.find((s) => s.step === tx.currentStage) ?? TRANSACTION_STAGES[0];
                return (
                  <div key={tx.txRef} className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-mono-tabular text-xs font-bold text-[#0B5D3B] dark:text-[#D4AF37]">
                          {tx.txRef} · {tx.dtaTier} Mandate
                        </p>
                        <h3 className="font-display font-bold text-base text-[#121212] dark:text-white">
                          {tx.materialType} — {tx.grossWeightGrams.toLocaleString()} g
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => downloadAssayCertificate(tx)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-black/15 dark:border-white/15 text-xs font-semibold">
                          <FileText className="w-3.5 h-3.5 text-[#D4AF37]" /> Assay Cert
                        </button>
                        <button type="button" onClick={() => downloadExportDossier(tx)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-black/15 dark:border-white/15 text-xs font-semibold">
                          <Download className="w-3.5 h-3.5 text-[#D4AF37]" /> Export Dossier
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold">
                          Stage {String(tx.currentStage).padStart(2, '0')} / 13: {stageMeta.title}
                        </span>
                        <span className="font-mono-tabular text-zinc-500">
                          {tx.assayFineness ? `Fineness: ${tx.assayFineness}` : stageMeta.phase}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#0B5D3B] to-[#D4AF37]"
                          style={{ width: `${Math.round((tx.currentStage / 13) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Booked Invoices */}
      {tab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="p-8 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] text-center space-y-3">
              <p className="text-xs text-zinc-500">No facility slot bookings found under your signed-in account yet.</p>
              <button type="button" onClick={() => navigate('book-slot')} className="px-4 py-2 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs">
                Book Smelting / Assay Slot
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map((bk) => (
                <div key={bk.bookingRef} className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] flex flex-col justify-between gap-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular font-bold text-[#0B5D3B] dark:text-[#D4AF37]">{bk.invoiceNumber}</span>
                      <span className="uppercase font-semibold text-zinc-500">{bk.status}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#121212] dark:text-white">{bk.serviceType}</h3>
                    <p className="font-mono-tabular text-zinc-500">{bk.slotDate} at {bk.slotTime} EAT · {bk.estimatedWeightGrams.toLocaleString()} g</p>
                    <p className="font-mono-tabular font-bold text-sm text-[#121212] dark:text-white">
                      ${bk.totalUsd.toFixed(2)} USD (UGX {bk.ugxEquivalent.toLocaleString()})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveInvoice(bk)}
                    className="inline-flex items-center justify-center gap-2 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Open Printable Invoice</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Secure Messages */}
      {tab === 'messages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleSendMessage} className="lg:col-span-5 p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-4 text-xs self-start">
            <h2 className="font-display font-bold text-base text-[#121212] dark:text-white">
              Message {isAdmin ? 'Client Account' : `Trade Desk (${COMPANY_INFO.email})`}
            </h2>
            {isAdmin && (
              <label className="space-y-1 block">
                <span className="font-semibold">Target Client UID (blank = self test)</span>
                <input type="text" value={msgTargetUid} onChange={(e) => setMsgTargetUid(e.target.value)} className="w-full px-3 py-2 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111] font-mono-tabular" />
              </label>
            )}
            <label className="space-y-1 block">
              <span className="font-semibold">Subject *</span>
              <input type="text" required value={msgSubject} onChange={(e) => setMsgSubject(e.target.value)} className="w-full px-3 py-2 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111]" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">Message *</span>
              <textarea rows={4} required value={msgBody} onChange={(e) => setMsgBody(e.target.value)} className="w-full px-3 py-2 rounded border border-black/15 dark:border-white/15 bg-[#F8F7F4] dark:bg-[#111111]" />
            </label>
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-bold text-xs">
              <Send className="w-3.5 h-3.5" />
              <span>Send Encrypted Message</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {messages.length === 0 ? (
              <div className="p-8 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] text-center text-xs text-zinc-500">
                No secure messages yet. Send a message to start a compliance thread.
              </div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="font-bold text-[#121212] dark:text-white">{m.subject}</span>
                    <span className="text-[11px] font-semibold uppercase text-[#0B5D3B] dark:text-[#D4AF37]">
                      {m.senderRole === 'admin' ? 'Nutrien Desk' : 'Client'}
                    </span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{m.body}</p>
                  <p className="text-[11px] text-zinc-400">{m.senderEmail}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 6: Compliance Admin Desk */}
      {tab === 'admin' && isAdmin && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'kyc' as const, label: `KYC Reviews (${adminKycs.length})` },
              { id: 'tx' as const, label: `Consignments (${adminTxs.length})` },
              { id: 'bookings' as const, label: `Slot Bookings (${adminBookings.length})` },
              { id: 'inquiries' as const, label: `info@nutrienrefinery.com Inbox (${adminInquiries.length})` },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setAdminSection(s.id)}
                className={`px-4 py-2 rounded text-xs font-bold border ${
                  adminSection === s.id
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#0B5D3B] dark:text-[#D4AF37]'
                    : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#171717]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {adminSection === 'kyc' && (
            <div className="space-y-3">
              {adminKycs.map((item) => (
                <div key={item.uid} className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-[#121212] dark:text-white">{item.companyName} — {item.fullName}</p>
                    <p className="text-zinc-500">{item.email} · {item.country} · Reg: {item.registrationNumber}</p>
                    <p className="text-zinc-600 dark:text-zinc-300">ID: {item.idType} ({item.idNumber}) · Status: <strong>{item.status}</strong></p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void updateKycStatusForAdmin(item.uid, 'approved', 'Approved by Nutrien Compliance Desk.').then(() =>
                          fetchAllKycForAdmin().then(setAdminKycs)
                        )
                      }
                      className="px-3 py-1.5 rounded bg-[#0B5D3B] text-white font-semibold"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void updateKycStatusForAdmin(item.uid, 'action_required', 'Please provide clearer ID/incorporation document.').then(() =>
                          fetchAllKycForAdmin().then(setAdminKycs)
                        )
                      }
                      className="px-3 py-1.5 rounded border border-amber-500/40 text-amber-500 font-semibold"
                    >
                      Request Update
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {adminSection === 'tx' && (
            <div className="space-y-3">
              {adminTxs.map((tx) => (
                <div key={tx.txRef} className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-mono-tabular font-bold text-[#D4AF37]">{tx.txRef} · Stage {tx.currentStage}/13</p>
                    <p className="font-bold text-sm">{tx.clientName} ({tx.ownerEmail})</p>
                    <p className="text-zinc-500">{tx.materialType} · {tx.grossWeightGrams} g</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const nextStage = Math.min(13, tx.currentStage + 1);
                        void updateTransactionStageForAdmin(tx.txRef, {
                          currentStage: nextStage,
                          status: nextStage === 13 ? 'completed' : 'active',
                          assayFineness: nextStage >= 9 ? '999.9‰' : tx.assayFineness,
                        }).then(() => fetchAllTransactionsForAdmin().then(setAdminTxs));
                      }}
                      className="px-3.5 py-2 rounded bg-[#D4AF37] text-[#121212] font-bold"
                    >
                      Advance Stage ({Math.min(13, tx.currentStage + 1)}/13)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {adminSection === 'bookings' && (
            <div className="space-y-3">
              {adminBookings.map((bk) => (
                <div key={bk.bookingRef} className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-mono-tabular font-bold text-[#0B5D3B] dark:text-[#D4AF37]">{bk.invoiceNumber} · {bk.slotDate} {bk.slotTime} EAT</p>
                    <p className="font-bold text-sm">{bk.clientName} — {bk.serviceType}</p>
                    <p className="text-zinc-500">{bk.clientEmail} · {bk.clientPhone} · ${bk.totalUsd.toFixed(2)} USD · Status: <strong>{bk.status}</strong></p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => setActiveInvoice(bk)} className="px-3 py-1.5 rounded border border-[#D4AF37]/40 text-[#D4AF37] font-semibold">
                      View Invoice
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void updateBookingStatusForAdmin(bk.bookingRef, 'completed').then(() =>
                          fetchAllBookingsForAdmin().then(setAdminBookings)
                        )
                      }
                      className="px-3 py-1.5 rounded bg-[#0B5D3B] text-white font-semibold"
                    >
                      Mark Completed
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {adminSection === 'inquiries' && (
            <div className="space-y-3">
              {adminInquiries.map((inq) => (
                <div key={inq.refCode} className="p-5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1 max-w-2xl">
                    <p className="font-mono-tabular font-bold text-[#D4AF37]">{inq.refCode} · {inq.inquiryType.toUpperCase()} · {inq.status}</p>
                    <p className="font-bold text-sm">{inq.fullName} {inq.companyName ? `(${inq.companyName})` : ''} · {inq.email}</p>
                    <p className="text-zinc-600 dark:text-zinc-300">{inq.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      void updateInquiryStatusForAdmin(inq.refCode, 'resolved').then(() =>
                        fetchAllInquiriesForAdmin().then(setAdminInquiries)
                      )
                    }
                    className="px-3.5 py-2 rounded bg-[#0B5D3B] text-white font-semibold shrink-0"
                  >
                    Mark Resolved
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
