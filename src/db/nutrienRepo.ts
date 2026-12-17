import { and, desc, eq, ne } from 'drizzle-orm';
import { getDb } from './index.ts';
import {
  assayRecords,
  inquiries,
  kycSubmissions,
  slotBookings,
  userProfiles,
} from './schema.ts';

export class SlotConflictError extends Error {
  constructor(message = 'The selected Kampala EAT facility window is already reserved.') {
    super(message);
    this.name = 'SlotConflictError';
  }
}

function dbUnavailableError(): Error {
  return new Error('PostgreSQL persistence is not configured in this environment.');
}

export async function getReservedSlotsByDateSql(slotDate: string): Promise<string[] | null> {
  const db = getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select({ slotTime: slotBookings.slotTime })
      .from(slotBookings)
      .where(and(eq(slotBookings.slotDate, slotDate), ne(slotBookings.status, 'cancelled')));
    return rows.map((r) => r.slotTime);
  } catch (error) {
    console.error('SQL query getReservedSlotsByDateSql failed:', error);
    throw new Error('Failed to check slot availability.', { cause: error });
  }
}

export async function createSlotBookingSql(input: {
  bookingRef: string;
  invoiceNumber: string;
  slotKey: string;
  slotDate: string;
  slotTime: string;
  serviceCategory: string;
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
}) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [inserted] = await db
      .insert(slotBookings)
      .values({
        bookingRef: input.bookingRef,
        invoiceNumber: input.invoiceNumber,
        slotKey: input.slotKey,
        slotDate: input.slotDate,
        slotTime: input.slotTime,
        serviceCategory: input.serviceCategory,
        serviceType: input.serviceType,
        materialType: input.materialType,
        estimatedWeightGrams: input.estimatedWeightGrams,
        clientName: input.clientName,
        companyName: input.companyName ?? null,
        idOrRegNo: input.idOrRegNo,
        clientEmail: input.clientEmail,
        clientPhone: input.clientPhone,
        serviceFeeUsd: input.serviceFeeUsd.toFixed(2),
        handlingFeeUsd: input.handlingFeeUsd.toFixed(2),
        totalUsd: input.totalUsd.toFixed(2),
        ugxEquivalent: Math.round(input.ugxEquivalent),
        notes: input.notes ?? null,
        ownerUid: input.ownerUid || 'guest',
        routedToEmail: 'info@nutrienrefinery.com',
        status: 'confirmed',
      })
      .returning();
    return inserted;
  } catch (error: unknown) {
    const pgCode =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';
    if (pgCode === '23505') {
      throw new SlotConflictError();
    }
    console.error('SQL insert createSlotBookingSql failed:', error);
    throw new Error('Failed to record booking in database.', { cause: error });
  }
}

export async function createInquirySql(input: {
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
}) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [inserted] = await db
      .insert(inquiries)
      .values({
        refCode: input.refCode,
        inquiryType: input.inquiryType,
        fullName: input.fullName,
        companyName: input.companyName ?? null,
        email: input.email,
        phone: input.phone,
        country: input.country ?? null,
        serviceOrTier: input.serviceOrTier ?? null,
        estimatedVolume: input.estimatedVolume ?? null,
        message: input.message,
        ownerUid: input.ownerUid || 'guest',
        routedToEmail: 'info@nutrienrefinery.com',
        status: 'new',
      })
      .returning();
    return inserted;
  } catch (error) {
    console.error('SQL insert createInquirySql failed:', error);
    throw new Error('Failed to save inquiry.', { cause: error });
  }
}

export async function upsertUserProfileSql(input: {
  uid: string;
  email: string;
  displayName: string;
  role: 'client' | 'admin';
}) {
  const db = getDb();
  if (!db) return null;

  try {
    const [profile] = await db
      .insert(userProfiles)
      .values({
        uid: input.uid,
        email: input.email,
        displayName: input.displayName,
        role: input.role,
      })
      .onConflictDoUpdate({
        target: userProfiles.uid,
        set: {
          email: input.email,
          displayName: input.displayName,
          role: input.role,
          updatedAt: new Date(),
        },
      })
      .returning();
    return profile;
  } catch (error) {
    console.error('SQL upsert upsertUserProfileSql failed:', error);
    throw new Error('Failed to synchronize profile.', { cause: error });
  }
}

export async function upsertKycSubmissionSql(input: {
  uid: string;
  email: string;
  fullName: string;
  companyName: string;
  registrationNumber: string;
  country: string;
  idType: string;
  idNumber: string;
  idDocumentName: string;
  companyDocName: string;
  sourceOfFunds: string;
}) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [saved] = await db
      .insert(kycSubmissions)
      .values({
        uid: input.uid,
        email: input.email,
        fullName: input.fullName,
        companyName: input.companyName,
        registrationNumber: input.registrationNumber,
        country: input.country,
        idType: input.idType,
        idNumber: input.idNumber,
        idDocumentName: input.idDocumentName,
        companyDocName: input.companyDocName,
        sourceOfFunds: input.sourceOfFunds,
        status: 'submitted',
      })
      .onConflictDoUpdate({
        target: kycSubmissions.uid,
        set: {
          email: input.email,
          fullName: input.fullName,
          companyName: input.companyName,
          registrationNumber: input.registrationNumber,
          country: input.country,
          idType: input.idType,
          idNumber: input.idNumber,
          idDocumentName: input.idDocumentName,
          companyDocName: input.companyDocName,
          sourceOfFunds: input.sourceOfFunds,
          status: 'submitted',
          updatedAt: new Date(),
        },
      })
      .returning();
    return saved;
  } catch (error) {
    console.error('SQL upsert upsertKycSubmissionSql failed:', error);
    throw new Error('Failed to save KYC submission.', { cause: error });
  }
}

export async function createAssayRecordSql(input: {
  txRef: string;
  ownerUid: string;
  ownerEmail: string;
  clientName: string;
  dtaTier: string;
  materialType: string;
  grossWeightGrams: number;
  notes?: string;
}) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [row] = await db
      .insert(assayRecords)
      .values({
        txRef: input.txRef,
        ownerUid: input.ownerUid,
        ownerEmail: input.ownerEmail,
        clientName: input.clientName,
        dtaTier: input.dtaTier,
        currentStage: 1,
        materialType: input.materialType,
        grossWeightGrams: input.grossWeightGrams.toFixed(2),
        status: 'active',
        notes: input.notes ?? null,
      })
      .returning();
    return row;
  } catch (error) {
    console.error('SQL insert createAssayRecordSql failed:', error);
    throw new Error('Failed to create assay consignment record.', { cause: error });
  }
}

export async function fetchPortalSummarySql(uid: string, isAdmin: boolean) {
  const db = getDb();
  if (!db) return null;

  try {
    const bookingsQuery = isAdmin
      ? db.select().from(slotBookings).orderBy(desc(slotBookings.createdAt)).limit(50)
      : db
          .select()
          .from(slotBookings)
          .where(eq(slotBookings.ownerUid, uid))
          .orderBy(desc(slotBookings.createdAt))
          .limit(30);

    const assaysQuery = isAdmin
      ? db.select().from(assayRecords).orderBy(desc(assayRecords.updatedAt)).limit(50)
      : db
          .select()
          .from(assayRecords)
          .where(eq(assayRecords.ownerUid, uid))
          .orderBy(desc(assayRecords.updatedAt))
          .limit(30);

    const inquiriesQuery = isAdmin
      ? db.select().from(inquiries).orderBy(desc(inquiries.createdAt)).limit(50)
      : Promise.resolve([]);

    const [bookings, assays, adminInquiries] = await Promise.all([
      bookingsQuery,
      assaysQuery,
      inquiriesQuery,
    ]);

    return { bookings, assays, inquiries: adminInquiries };
  } catch (error) {
    console.error('SQL query fetchPortalSummarySql failed:', error);
    throw new Error('Failed to load portal data.', { cause: error });
  }
}

export async function updateBookingStatusSql(bookingRef: string, status: string) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [updated] = await db
      .update(slotBookings)
      .set({ status })
      .where(eq(slotBookings.bookingRef, bookingRef))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('SQL update updateBookingStatusSql failed:', error);
    throw new Error('Failed to update booking status.', { cause: error });
  }
}

export async function updateInquiryStatusSql(refCode: string, status: string) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [updated] = await db
      .update(inquiries)
      .set({ status })
      .where(eq(inquiries.refCode, refCode))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('SQL update updateInquiryStatusSql failed:', error);
    throw new Error('Failed to update inquiry status.', { cause: error });
  }
}

export async function updateAssayStageSql(
  txRef: string,
  updates: {
    currentStage: number;
    status: string;
    refinedWeightGrams?: number;
    assayFineness?: string;
    assayReportRef?: string;
    exportDocRef?: string;
    notes?: string;
  }
) {
  const db = getDb();
  if (!db) throw dbUnavailableError();

  try {
    const [updated] = await db
      .update(assayRecords)
      .set({
        currentStage: updates.currentStage,
        status: updates.status,
        ...(typeof updates.refinedWeightGrams === 'number'
          ? { refinedWeightGrams: updates.refinedWeightGrams.toFixed(2) }
          : {}),
        ...(updates.assayFineness !== undefined ? { assayFineness: updates.assayFineness } : {}),
        ...(updates.assayReportRef !== undefined ? { assayReportRef: updates.assayReportRef } : {}),
        ...(updates.exportDocRef !== undefined ? { exportDocRef: updates.exportDocRef } : {}),
        ...(updates.notes !== undefined ? { notes: updates.notes } : {}),
        updatedAt: new Date(),
      })
      .where(eq(assayRecords.txRef, txRef))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('SQL update updateAssayStageSql failed:', error);
    throw new Error('Failed to update assay record.', { cause: error });
  }
}
