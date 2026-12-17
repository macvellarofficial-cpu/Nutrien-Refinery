import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { COMPANY_INFO } from '../data/refineryData.ts';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return COMPANY_INFO.adminEmails.includes(email.toLowerCase());
}

export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function logOut() {
  return signOut(auth);
}

export interface UserProfileRecord {
  uid: string;
  email: string;
  displayName: string;
  companyName?: string;
  phone?: string;
  country?: string;
  role: 'client' | 'admin';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface KycRecord {
  uid: string;
  email: string;
  fullName: string;
  companyName: string;
  registrationNumber: string;
  country: string;
  idType: 'Passport' | 'National ID' | 'Corporate Certificate';
  idNumber: string;
  idDocumentName: string;
  idDocumentData?: string;
  companyDocName: string;
  companyDocData?: string;
  sourceOfFunds: string;
  status: 'submitted' | 'under_review' | 'approved' | 'action_required';
  reviewerNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TransactionRecord {
  id?: string;
  txRef: string;
  ownerUid: string;
  ownerEmail: string;
  clientName: string;
  dtaTier: 'Silver' | 'Gold' | 'Platinum' | 'Spot';
  currentStage: number;
  materialType: string;
  grossWeightGrams: number;
  refinedWeightGrams?: number;
  assayFineness?: string;
  status: 'active' | 'completed' | 'on_hold';
  assayReportRef?: string;
  exportDocRef?: string;
  notes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SecureMessageRecord {
  id?: string;
  ownerUid: string;
  senderEmail: string;
  senderRole: 'client' | 'admin';
  subject: string;
  body: string;
  createdAt?: unknown;
}

export interface SlotBookingRecord {
  id?: string;
  bookingRef: string;
  invoiceNumber: string;
  slotKey: string;
  slotDate: string;
  slotTime: '09:00' | '11:00' | '14:00' | '16:00';
  serviceType: string;
  materialType: string;
  estimatedWeightGrams: number;
  clientName: string;
  companyName?: string;
  idOrRegNo: string;
  clientEmail: string;
  clientPhone: string;
  serviceFeeUsd: number;
  handlingFeeUsd: number;
  totalUsd: number;
  ugxEquivalent: number;
  notes?: string;
  ownerUid: string;
  routedToEmail: 'info@nutrienrefinery.com';
  status: 'confirmed' | 'completed' | 'cancelled';
  createdAt?: unknown;
  createdAtLocal?: string;
}

export interface InquiryRecord {
  id?: string;
  refCode: string;
  inquiryType: 'contact' | 'quote' | 'dta_application';
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  country?: string;
  serviceOrTier?: string;
  estimatedVolume?: string;
  message: string;
  ownerUid: string;
  routedToEmail: 'info@nutrienrefinery.com';
  status: 'new' | 'in_progress' | 'resolved';
  createdAt?: unknown;
}

function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

async function getOptionalAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const current = auth.currentUser;
  if (current) {
    try {
      const token = await current.getIdToken();
      headers['Authorization'] = `Bearer ${token}`;
    } catch {
      // Guest fallback
    }
  }
  return headers;
}

export async function dispatchEmailNotification(payload: {
  kind: string;
  refCode: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  details: Array<{ label: string; value: string }>;
}): Promise<{ routedTo: string; dispatchedViaSmtp: boolean }> {
  try {
    const res = await fetch('/api/dispatch-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const json = (await res.json()) as { routedTo?: string; dispatchedViaSmtp?: boolean };
      return {
        routedTo: json.routedTo ?? COMPANY_INFO.email,
        dispatchedViaSmtp: Boolean(json.dispatchedViaSmtp),
      };
    }
  } catch {
    // Non-blocking fallback
  }
  return { routedTo: COMPANY_INFO.email, dispatchedViaSmtp: false };
}

export async function upsertUserProfile(user: User): Promise<UserProfileRecord> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const existing = snap.data() as UserProfileRecord;
      return existing;
    }
    const profile: UserProfileRecord = {
      uid: user.uid,
      email: (user.email ?? 'client@nutrienrefinery.com').slice(0, 160),
      displayName: (user.displayName ?? user.email ?? 'Refinery Client').slice(0, 120),
      role: 'client',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, profile);
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchMyKyc(uid: string): Promise<KycRecord | null> {
  const path = `kycSubmissions/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'kycSubmissions', uid));
    return snap.exists() ? (snap.data() as KycRecord) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function submitKycSubmission(
  user: User,
  input: Omit<KycRecord, 'uid' | 'email' | 'status' | 'createdAt' | 'updatedAt' | 'reviewerNote'>
): Promise<void> {
  const path = `kycSubmissions/${user.uid}`;
  const ref = doc(db, 'kycSubmissions', user.uid);
  try {
    const existingSnap = await getDoc(ref);
    const payload: Record<string, unknown> = {
      uid: user.uid,
      email: (user.email ?? '').slice(0, 160),
      fullName: input.fullName.trim().slice(0, 120),
      companyName: input.companyName.trim().slice(0, 160),
      registrationNumber: input.registrationNumber.trim().slice(0, 80),
      country: input.country.trim().slice(0, 80),
      idType: input.idType,
      idNumber: input.idNumber.trim().slice(0, 64),
      idDocumentName: input.idDocumentName.trim().slice(0, 160),
      companyDocName: input.companyDocName.trim().slice(0, 160),
      sourceOfFunds: input.sourceOfFunds.trim().slice(0, 1000),
      status: 'submitted',
      updatedAt: serverTimestamp(),
    };
    if (input.idDocumentData) payload.idDocumentData = input.idDocumentData.slice(0, 220000);
    if (input.companyDocData) payload.companyDocData = input.companyDocData.slice(0, 220000);

    if (existingSnap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    }

    void getOptionalAuthHeaders().then((headers) =>
      fetch('/api/portal/kyc', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          fullName: input.fullName.trim().slice(0, 120),
          companyName: input.companyName.trim().slice(0, 160),
          registrationNumber: input.registrationNumber.trim().slice(0, 80),
          country: input.country.trim().slice(0, 80),
          idType: input.idType,
          idNumber: input.idNumber.trim().slice(0, 64),
          idDocumentName: input.idDocumentName.trim().slice(0, 160),
          companyDocName: input.companyDocName.trim().slice(0, 160),
          sourceOfFunds: input.sourceOfFunds.trim().slice(0, 1000),
        }),
      }).catch(() => {})
    );

    void dispatchEmailNotification({
      kind: 'kyc_submission',
      refCode: `KYC-${user.uid.slice(0, 8).toUpperCase()}`,
      senderName: input.fullName,
      senderEmail: user.email ?? COMPANY_INFO.email,
      subject: `KYC & Compliance Submission — ${input.companyName}`,
      details: [
        { label: 'Client Name', value: input.fullName },
        { label: 'Company', value: input.companyName },
        { label: 'Reg. Number', value: input.registrationNumber },
        { label: 'Country', value: input.country },
        { label: 'ID Document', value: `${input.idType} (${input.idNumber}) — ${input.idDocumentName}` },
        { label: 'Corporate Doc', value: input.companyDocName },
      ],
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAllKycForAdmin(): Promise<KycRecord[]> {
  const path = 'kycSubmissions';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as KycRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateKycStatusForAdmin(
  uid: string,
  status: KycRecord['status'],
  reviewerNote: string
): Promise<void> {
  const path = `kycSubmissions/${uid}`;
  try {
    await updateDoc(doc(db, 'kycSubmissions', uid), {
      status,
      reviewerNote: reviewerNote.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchMyTransactions(uid: string): Promise<TransactionRecord[]> {
  const path = 'transactions';
  try {
    const q = query(
      collection(db, path),
      where('ownerUid', '==', uid),
      orderBy('updatedAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as TransactionRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllTransactionsForAdmin(): Promise<TransactionRecord[]> {
  const path = 'transactions';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as TransactionRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createClientTransaction(
  user: User,
  input: {
    clientName: string;
    dtaTier: TransactionRecord['dtaTier'];
    materialType: string;
    grossWeightGrams: number;
    notes?: string;
  }
): Promise<string> {
  const txId = generateId('TX');
  const path = `transactions/${txId}`;
  try {
    await setDoc(doc(db, 'transactions', txId), {
      txRef: txId,
      ownerUid: user.uid,
      ownerEmail: (user.email ?? '').slice(0, 160),
      clientName: input.clientName.trim().slice(0, 140),
      dtaTier: input.dtaTier,
      currentStage: 1,
      materialType: input.materialType.trim().slice(0, 80),
      grossWeightGrams: Number(input.grossWeightGrams),
      status: 'active',
      notes: (input.notes ?? '').trim().slice(0, 800),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void getOptionalAuthHeaders().then((headers) =>
      fetch('/api/portal/assays', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          txRef: txId,
          clientName: input.clientName.trim().slice(0, 140),
          dtaTier: input.dtaTier,
          materialType: input.materialType.trim().slice(0, 80),
          grossWeightGrams: Number(input.grossWeightGrams),
          notes: (input.notes ?? '').trim().slice(0, 800),
        }),
      }).catch(() => {})
    );
    return txId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateTransactionStageForAdmin(
  txId: string,
  updates: {
    currentStage: number;
    status: TransactionRecord['status'];
    refinedWeightGrams?: number;
    assayFineness?: string;
    assayReportRef?: string;
    exportDocRef?: string;
    notes?: string;
  }
): Promise<void> {
  const path = `transactions/${txId}`;
  try {
    const payload: Record<string, unknown> = {
      currentStage: updates.currentStage,
      status: updates.status,
      updatedAt: serverTimestamp(),
    };
    if (typeof updates.refinedWeightGrams === 'number') {
      payload.refinedWeightGrams = updates.refinedWeightGrams;
    }
    if (updates.assayFineness !== undefined) {
      payload.assayFineness = updates.assayFineness.slice(0, 24);
    }
    if (updates.assayReportRef !== undefined) {
      payload.assayReportRef = updates.assayReportRef.slice(0, 64);
    }
    if (updates.exportDocRef !== undefined) {
      payload.exportDocRef = updates.exportDocRef.slice(0, 64);
    }
    if (updates.notes !== undefined) {
      payload.notes = updates.notes.slice(0, 800);
    }
    await updateDoc(doc(db, 'transactions', txId), payload);
    void getOptionalAuthHeaders().then((headers) =>
      fetch(`/api/portal/assays/${encodeURIComponent(txId)}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(updates),
      }).catch(() => {})
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeGeneralMessages(
  uid: string,
  adminMode: boolean,
  onData: (rows: SecureMessageRecord[]) => void
): Unsubscribe {
  const path = 'generalMessages';
  const q = adminMode
    ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(50))
    : query(collection(db, path), where('ownerUid', '==', uid), orderBy('createdAt', 'desc'), limit(50));

  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as SecureMessageRecord) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function sendGeneralMessage(
  user: User,
  input: {
    ownerUid: string;
    senderRole: 'client' | 'admin';
    subject: string;
    body: string;
  }
): Promise<void> {
  const msgId = generateId('MSG');
  const path = `generalMessages/${msgId}`;
  try {
    await setDoc(doc(db, 'generalMessages', msgId), {
      ownerUid: input.ownerUid,
      senderEmail: (user.email ?? COMPANY_INFO.email).slice(0, 160),
      senderRole: input.senderRole,
      subject: input.subject.trim().slice(0, 160),
      body: input.body.trim().slice(0, 2000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchReservedSlotsForDate(slotDate: string): Promise<string[]> {
  const path = 'slotAvailability';
  const sqlSlotsPromise = fetch(`/api/slots?date=${encodeURIComponent(slotDate)}`)
    .then(async (res) => {
      if (!res.ok) return [] as string[];
      const json = (await res.json()) as { reservedTimes?: string[] };
      return Array.isArray(json.reservedTimes) ? json.reservedTimes : [];
    })
    .catch(() => [] as string[]);

  try {
    const q = query(collection(db, path), where('slotDate', '==', slotDate), limit(20));
    const [snap, sqlTimes] = await Promise.all([getDocs(q), sqlSlotsPromise]);
    const firestoreTimes = snap.docs.map((d) => (d.data() as { slotTime: string }).slotTime);
    return Array.from(new Set([...firestoreTimes, ...sqlTimes]));
  } catch (error) {
    const sqlTimes = await sqlSlotsPromise;
    if (sqlTimes.length > 0) return sqlTimes;
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createSlotBookingWithLock(input: {
  slotDate: string;
  slotTime: '09:00' | '11:00' | '14:00' | '16:00';
  serviceCategory: 'assay' | 'smelting' | 'combined';
  serviceType: string;
  materialType: string;
  estimatedWeightGrams: number;
  clientName: string;
  companyName?: string;
  idOrRegNo: string;
  clientEmail: string;
  clientPhone: string;
  serviceFeeUsd: number;
  handlingFeeUsd: number;
  totalUsd: number;
  ugxEquivalent: number;
  notes?: string;
}): Promise<SlotBookingRecord> {
  const timeCode = input.slotTime.replace(':', '');
  const slotKey = `${input.slotDate}_${timeCode}`;
  const bookingRef = generateId('NTRBK');
  const invoiceNumber = `NTR-INV-${input.slotDate.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
  const ownerUid = auth.currentUser?.uid ?? 'guest';

  const firestoreBookingPayload = {
    bookingRef,
    invoiceNumber,
    slotKey,
    slotDate: input.slotDate,
    slotTime: input.slotTime,
    serviceType: input.serviceType.slice(0, 100),
    materialType: input.materialType.slice(0, 80),
    estimatedWeightGrams: Number(input.estimatedWeightGrams),
    clientName: input.clientName.trim().slice(0, 120),
    ...(input.companyName?.trim() ? { companyName: input.companyName.trim().slice(0, 160) } : {}),
    idOrRegNo: input.idOrRegNo.trim().slice(0, 80),
    clientEmail: input.clientEmail.trim().slice(0, 160),
    clientPhone: input.clientPhone.trim().slice(0, 40),
    serviceFeeUsd: Number(input.serviceFeeUsd.toFixed(2)),
    handlingFeeUsd: Number(input.handlingFeeUsd.toFixed(2)),
    totalUsd: Number(input.totalUsd.toFixed(2)),
    ugxEquivalent: Math.round(input.ugxEquivalent),
    ...(input.notes?.trim() ? { notes: input.notes.trim().slice(0, 600) } : {}),
    ownerUid,
    routedToEmail: 'info@nutrienrefinery.com' as const,
    status: 'confirmed' as const,
  };

  const record: SlotBookingRecord = {
    ...firestoreBookingPayload,
    createdAtLocal: new Date().toISOString(),
  };

  try {
    const headers = await getOptionalAuthHeaders();
    const sqlRes = await fetch('/api/bookings', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        ...firestoreBookingPayload,
        serviceCategory: input.serviceCategory,
      }),
    }).catch(() => null);

    if (sqlRes && sqlRes.status === 409) {
      throw new Error('Selected slot window is already reserved.');
    }

    const batch = writeBatch(db);
    batch.set(doc(db, 'slotAvailability', slotKey), {
      slotKey,
      slotDate: input.slotDate,
      slotTime: input.slotTime,
      serviceCategory: input.serviceCategory,
      createdAt: serverTimestamp(),
    });
    batch.set(doc(db, 'slotBookings', bookingRef), {
      ...firestoreBookingPayload,
      createdAt: serverTimestamp(),
    });
    await batch.commit();

    void dispatchEmailNotification({
      kind: 'slot_booking',
      refCode: invoiceNumber,
      senderName: record.clientName,
      senderEmail: record.clientEmail,
      subject: `Smelting/Assay Slot Booking ${invoiceNumber} (${input.slotDate} ${input.slotTime} EAT)`,
      details: [
        { label: 'Invoice Number', value: invoiceNumber },
        { label: 'Booking Ref', value: bookingRef },
        { label: 'Service', value: record.serviceType },
        { label: 'Date & Time (EAT)', value: `${record.slotDate} at ${record.slotTime}` },
        { label: 'Material & Weight', value: `${record.materialType} (${record.estimatedWeightGrams} g)` },
        { label: 'Client / Company', value: `${record.clientName}${record.companyName ? ` · ${record.companyName}` : ''}` },
        { label: 'ID / Reg No.', value: record.idOrRegNo },
        { label: 'Phone / WhatsApp', value: record.clientPhone },
        { label: 'Invoice Total', value: `$${record.totalUsd.toLocaleString()} USD (UGX ${record.ugxEquivalent.toLocaleString()})` },
      ],
    });

    return record;
  } catch (error) {
    if (error instanceof Error && error.message.includes('already reserved')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `slotBookings/${bookingRef}`);
  }
}

export async function fetchMyBookings(uid: string): Promise<SlotBookingRecord[]> {
  const path = 'slotBookings';
  try {
    const q = query(
      collection(db, path),
      where('ownerUid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as SlotBookingRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllBookingsForAdmin(): Promise<SlotBookingRecord[]> {
  const path = 'slotBookings';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as SlotBookingRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateBookingStatusForAdmin(
  bookingRef: string,
  status: SlotBookingRecord['status']
): Promise<void> {
  const path = `slotBookings/${bookingRef}`;
  try {
    await updateDoc(doc(db, 'slotBookings', bookingRef), { status });
    void getOptionalAuthHeaders().then((headers) =>
      fetch(`/api/portal/bookings/${encodeURIComponent(bookingRef)}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status }),
      }).catch(() => {})
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitInquiry(input: {
  inquiryType: 'contact' | 'quote' | 'dta_application';
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  country?: string;
  serviceOrTier?: string;
  estimatedVolume?: string;
  message: string;
}): Promise<{ refCode: string; routedTo: string; dispatchedViaSmtp: boolean }> {
  const refCode = generateId('NTRINQ');
  const path = `inquiries/${refCode}`;
  const ownerUid = auth.currentUser?.uid ?? 'guest';

  try {
    await setDoc(doc(db, 'inquiries', refCode), {
      refCode,
      inquiryType: input.inquiryType,
      fullName: input.fullName.trim().slice(0, 120),
      ...(input.companyName?.trim() ? { companyName: input.companyName.trim().slice(0, 160) } : {}),
      email: input.email.trim().slice(0, 160),
      phone: input.phone.trim().slice(0, 40),
      ...(input.country?.trim() ? { country: input.country.trim().slice(0, 80) } : {}),
      ...(input.serviceOrTier?.trim() ? { serviceOrTier: input.serviceOrTier.trim().slice(0, 120) } : {}),
      ...(input.estimatedVolume?.trim() ? { estimatedVolume: input.estimatedVolume.trim().slice(0, 120) } : {}),
      message: input.message.trim().slice(0, 2000),
      ownerUid,
      routedToEmail: 'info@nutrienrefinery.com',
      status: 'new',
      createdAt: serverTimestamp(),
    });

    void getOptionalAuthHeaders().then((headers) =>
      fetch('/api/inquiries', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          refCode,
          inquiryType: input.inquiryType,
          fullName: input.fullName.trim().slice(0, 120),
          companyName: input.companyName?.trim().slice(0, 160),
          email: input.email.trim().slice(0, 160),
          phone: input.phone.trim().slice(0, 40),
          country: input.country?.trim().slice(0, 80),
          serviceOrTier: input.serviceOrTier?.trim().slice(0, 120),
          estimatedVolume: input.estimatedVolume?.trim().slice(0, 120),
          message: input.message.trim().slice(0, 2000),
        }),
      }).catch(() => {})
    );

    const dispatch = await dispatchEmailNotification({
      kind: input.inquiryType,
      refCode,
      senderName: input.fullName,
      senderEmail: input.email,
      subject: `${input.inquiryType.toUpperCase()} — ${input.serviceOrTier || input.fullName}`,
      details: [
        { label: 'Inquiry Type', value: input.inquiryType },
        { label: 'Full Name', value: input.fullName },
        ...(input.companyName ? [{ label: 'Company', value: input.companyName }] : []),
        { label: 'Email', value: input.email },
        { label: 'Phone / WhatsApp', value: input.phone },
        ...(input.country ? [{ label: 'Country', value: input.country }] : []),
        ...(input.serviceOrTier ? [{ label: 'Service / DTA Tier', value: input.serviceOrTier }] : []),
        ...(input.estimatedVolume ? [{ label: 'Estimated Volume', value: input.estimatedVolume }] : []),
        { label: 'Message', value: input.message },
      ],
    });

    return { refCode, routedTo: dispatch.routedTo, dispatchedViaSmtp: dispatch.dispatchedViaSmtp };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAllInquiriesForAdmin(): Promise<InquiryRecord[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as InquiryRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatusForAdmin(
  refCode: string,
  status: InquiryRecord['status']
): Promise<void> {
  const path = `inquiries/${refCode}`;
  try {
    await updateDoc(doc(db, 'inquiries', refCode), { status });
    void getOptionalAuthHeaders().then((headers) =>
      fetch(`/api/portal/inquiries/${encodeURIComponent(refCode)}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status }),
      }).catch(() => {})
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
