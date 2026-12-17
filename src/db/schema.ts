import { relations } from 'drizzle-orm';
import { integer, numeric, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const userProfiles = pgTable('user_profiles', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull(),
  companyName: text('company_name'),
  phone: text('phone'),
  country: text('country'),
  role: text('role').default('client').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const kycSubmissions = pgTable('kyc_submissions', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  fullName: text('full_name').notNull(),
  companyName: text('company_name').notNull(),
  registrationNumber: text('registration_number').notNull(),
  country: text('country').notNull(),
  idType: text('id_type').notNull(),
  idNumber: text('id_number').notNull(),
  idDocumentName: text('id_document_name').notNull(),
  companyDocName: text('company_doc_name').notNull(),
  sourceOfFunds: text('source_of_funds').notNull(),
  status: text('status').default('submitted').notNull(),
  reviewerNote: text('reviewer_note'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const slotBookings = pgTable('slot_bookings', {
  id: serial('id').primaryKey(),
  bookingRef: text('booking_ref').notNull().unique(),
  invoiceNumber: text('invoice_number').notNull().unique(),
  slotKey: text('slot_key').notNull().unique(),
  slotDate: text('slot_date').notNull(),
  slotTime: text('slot_time').notNull(),
  serviceCategory: text('service_category').notNull(),
  serviceType: text('service_type').notNull(),
  materialType: text('material_type').notNull(),
  estimatedWeightGrams: integer('estimated_weight_grams').notNull(),
  clientName: text('client_name').notNull(),
  companyName: text('company_name'),
  idOrRegNo: text('id_or_reg_no').notNull(),
  clientEmail: text('client_email').notNull(),
  clientPhone: text('client_phone').notNull(),
  serviceFeeUsd: numeric('service_fee_usd', { precision: 12, scale: 2 }).notNull(),
  handlingFeeUsd: numeric('handling_fee_usd', { precision: 12, scale: 2 }).notNull(),
  totalUsd: numeric('total_usd', { precision: 12, scale: 2 }).notNull(),
  ugxEquivalent: integer('ugx_equivalent').notNull(),
  notes: text('notes'),
  ownerUid: text('owner_uid').default('guest').notNull(),
  routedToEmail: text('routed_to_email').default('info@nutrienrefinery.com').notNull(),
  status: text('status').default('confirmed').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  refCode: text('ref_code').notNull().unique(),
  inquiryType: text('inquiry_type').notNull(),
  fullName: text('full_name').notNull(),
  companyName: text('company_name'),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  country: text('country'),
  serviceOrTier: text('service_or_tier'),
  estimatedVolume: text('estimated_volume'),
  message: text('message').notNull(),
  ownerUid: text('owner_uid').default('guest').notNull(),
  routedToEmail: text('routed_to_email').default('info@nutrienrefinery.com').notNull(),
  status: text('status').default('new').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const assayRecords = pgTable('assay_records', {
  id: serial('id').primaryKey(),
  txRef: text('tx_ref').notNull().unique(),
  ownerUid: text('owner_uid').notNull(),
  ownerEmail: text('owner_email').notNull(),
  clientName: text('client_name').notNull(),
  dtaTier: text('dta_tier').default('Gold').notNull(),
  currentStage: integer('current_stage').default(1).notNull(),
  materialType: text('material_type').notNull(),
  grossWeightGrams: numeric('gross_weight_grams', { precision: 12, scale: 2 }).notNull(),
  refinedWeightGrams: numeric('refined_weight_grams', { precision: 12, scale: 2 }),
  assayFineness: text('assay_fineness'),
  assayReportRef: text('assay_report_ref'),
  exportDocRef: text('export_doc_ref'),
  status: text('status').default('active').notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const userProfilesRelations = relations(userProfiles, ({ one, many }) => ({
  kyc: one(kycSubmissions, {
    fields: [userProfiles.uid],
    references: [kycSubmissions.uid],
  }),
  bookings: many(slotBookings),
  assayRecords: many(assayRecords),
}));

export const slotBookingsRelations = relations(slotBookings, ({ one }) => ({
  owner: one(userProfiles, {
    fields: [slotBookings.ownerUid],
    references: [userProfiles.uid],
  }),
}));

export const assayRecordsRelations = relations(assayRecords, ({ one }) => ({
  owner: one(userProfiles, {
    fields: [assayRecords.ownerUid],
    references: [userProfiles.uid],
  }),
}));
