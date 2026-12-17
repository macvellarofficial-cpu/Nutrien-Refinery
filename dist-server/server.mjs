var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server.ts
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

// src/db/index.ts
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  assayRecords: () => assayRecords,
  assayRecordsRelations: () => assayRecordsRelations,
  inquiries: () => inquiries,
  kycSubmissions: () => kycSubmissions,
  slotBookings: () => slotBookings,
  slotBookingsRelations: () => slotBookingsRelations,
  userProfiles: () => userProfiles,
  userProfilesRelations: () => userProfilesRelations
});
import { relations } from "drizzle-orm";
import { integer, numeric, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
var userProfiles = pgTable("user_profiles", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull(),
  displayName: text("display_name").notNull(),
  companyName: text("company_name"),
  phone: text("phone"),
  country: text("country"),
  role: text("role").default("client").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var kycSubmissions = pgTable("kyc_submissions", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull(),
  fullName: text("full_name").notNull(),
  companyName: text("company_name").notNull(),
  registrationNumber: text("registration_number").notNull(),
  country: text("country").notNull(),
  idType: text("id_type").notNull(),
  idNumber: text("id_number").notNull(),
  idDocumentName: text("id_document_name").notNull(),
  companyDocName: text("company_doc_name").notNull(),
  sourceOfFunds: text("source_of_funds").notNull(),
  status: text("status").default("submitted").notNull(),
  reviewerNote: text("reviewer_note"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var slotBookings = pgTable("slot_bookings", {
  id: serial("id").primaryKey(),
  bookingRef: text("booking_ref").notNull().unique(),
  invoiceNumber: text("invoice_number").notNull().unique(),
  slotKey: text("slot_key").notNull().unique(),
  slotDate: text("slot_date").notNull(),
  slotTime: text("slot_time").notNull(),
  serviceCategory: text("service_category").notNull(),
  serviceType: text("service_type").notNull(),
  materialType: text("material_type").notNull(),
  estimatedWeightGrams: integer("estimated_weight_grams").notNull(),
  clientName: text("client_name").notNull(),
  companyName: text("company_name"),
  idOrRegNo: text("id_or_reg_no").notNull(),
  clientEmail: text("client_email").notNull(),
  clientPhone: text("client_phone").notNull(),
  serviceFeeUsd: numeric("service_fee_usd", { precision: 12, scale: 2 }).notNull(),
  handlingFeeUsd: numeric("handling_fee_usd", { precision: 12, scale: 2 }).notNull(),
  totalUsd: numeric("total_usd", { precision: 12, scale: 2 }).notNull(),
  ugxEquivalent: integer("ugx_equivalent").notNull(),
  notes: text("notes"),
  ownerUid: text("owner_uid").default("guest").notNull(),
  routedToEmail: text("routed_to_email").default("info@nutrienrefinery.com").notNull(),
  status: text("status").default("confirmed").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  refCode: text("ref_code").notNull().unique(),
  inquiryType: text("inquiry_type").notNull(),
  fullName: text("full_name").notNull(),
  companyName: text("company_name"),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  country: text("country"),
  serviceOrTier: text("service_or_tier"),
  estimatedVolume: text("estimated_volume"),
  message: text("message").notNull(),
  ownerUid: text("owner_uid").default("guest").notNull(),
  routedToEmail: text("routed_to_email").default("info@nutrienrefinery.com").notNull(),
  status: text("status").default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var assayRecords = pgTable("assay_records", {
  id: serial("id").primaryKey(),
  txRef: text("tx_ref").notNull().unique(),
  ownerUid: text("owner_uid").notNull(),
  ownerEmail: text("owner_email").notNull(),
  clientName: text("client_name").notNull(),
  dtaTier: text("dta_tier").default("Gold").notNull(),
  currentStage: integer("current_stage").default(1).notNull(),
  materialType: text("material_type").notNull(),
  grossWeightGrams: numeric("gross_weight_grams", { precision: 12, scale: 2 }).notNull(),
  refinedWeightGrams: numeric("refined_weight_grams", { precision: 12, scale: 2 }),
  assayFineness: text("assay_fineness"),
  assayReportRef: text("assay_report_ref"),
  exportDocRef: text("export_doc_ref"),
  status: text("status").default("active").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var userProfilesRelations = relations(userProfiles, ({ one, many }) => ({
  kyc: one(kycSubmissions, {
    fields: [userProfiles.uid],
    references: [kycSubmissions.uid]
  }),
  bookings: many(slotBookings),
  assayRecords: many(assayRecords)
}));
var slotBookingsRelations = relations(slotBookings, ({ one }) => ({
  owner: one(userProfiles, {
    fields: [slotBookings.ownerUid],
    references: [userProfiles.uid]
  })
}));
var assayRecordsRelations = relations(assayRecords, ({ one }) => ({
  owner: one(userProfiles, {
    fields: [assayRecords.ownerUid],
    references: [userProfiles.uid]
  })
}));

// src/db/index.ts
function isPostgresConfigured() {
  return Boolean(
    process.env["SQL_HOST"] && process.env["SQL_USER"] && process.env["SQL_PASSWORD"] && process.env["SQL_DB_NAME"]
  );
}
function getPool() {
  if (!isPostgresConfigured()) {
    return null;
  }
  if (!global._postgresPool) {
    const useSsl = process.env["SQL_SSL"] === "true";
    global._postgresPool = new Pool({
      host: process.env["SQL_HOST"],
      port: Number(process.env["SQL_PORT"] || 5432),
      user: process.env["SQL_USER"],
      password: process.env["SQL_PASSWORD"],
      database: process.env["SQL_DB_NAME"],
      max: 10,
      connectionTimeoutMillis: 15e3,
      ...useSsl ? { ssl: { rejectUnauthorized: false } } : {}
    });
    global._postgresPool.on("error", (err) => {
      console.error("Unexpected error on idle PostgreSQL client:", err);
    });
  }
  return global._postgresPool;
}
function getDb() {
  const pool = getPool();
  if (!pool) return null;
  return drizzle(pool, { schema: schema_exports });
}

// src/db/nutrienRepo.ts
import { and, desc, eq, ne } from "drizzle-orm";
var SlotConflictError = class extends Error {
  constructor(message = "The selected Kampala EAT facility window is already reserved.") {
    super(message);
    this.name = "SlotConflictError";
  }
};
function dbUnavailableError() {
  return new Error("PostgreSQL persistence is not configured in this environment.");
}
async function getReservedSlotsByDateSql(slotDate) {
  const db = getDb();
  if (!db) return null;
  try {
    const rows = await db.select({ slotTime: slotBookings.slotTime }).from(slotBookings).where(and(eq(slotBookings.slotDate, slotDate), ne(slotBookings.status, "cancelled")));
    return rows.map((r) => r.slotTime);
  } catch (error) {
    console.error("SQL query getReservedSlotsByDateSql failed:", error);
    throw new Error("Failed to check slot availability.", { cause: error });
  }
}
async function createSlotBookingSql(input) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [inserted] = await db.insert(slotBookings).values({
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
      ownerUid: input.ownerUid || "guest",
      routedToEmail: "info@nutrienrefinery.com",
      status: "confirmed"
    }).returning();
    return inserted;
  } catch (error) {
    const pgCode = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
    if (pgCode === "23505") {
      throw new SlotConflictError();
    }
    console.error("SQL insert createSlotBookingSql failed:", error);
    throw new Error("Failed to record booking in database.", { cause: error });
  }
}
async function createInquirySql(input) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [inserted] = await db.insert(inquiries).values({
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
      ownerUid: input.ownerUid || "guest",
      routedToEmail: "info@nutrienrefinery.com",
      status: "new"
    }).returning();
    return inserted;
  } catch (error) {
    console.error("SQL insert createInquirySql failed:", error);
    throw new Error("Failed to save inquiry.", { cause: error });
  }
}
async function upsertUserProfileSql(input) {
  const db = getDb();
  if (!db) return null;
  try {
    const [profile] = await db.insert(userProfiles).values({
      uid: input.uid,
      email: input.email,
      displayName: input.displayName,
      role: input.role
    }).onConflictDoUpdate({
      target: userProfiles.uid,
      set: {
        email: input.email,
        displayName: input.displayName,
        role: input.role,
        updatedAt: /* @__PURE__ */ new Date()
      }
    }).returning();
    return profile;
  } catch (error) {
    console.error("SQL upsert upsertUserProfileSql failed:", error);
    throw new Error("Failed to synchronize profile.", { cause: error });
  }
}
async function upsertKycSubmissionSql(input) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [saved] = await db.insert(kycSubmissions).values({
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
      status: "submitted"
    }).onConflictDoUpdate({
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
        status: "submitted",
        updatedAt: /* @__PURE__ */ new Date()
      }
    }).returning();
    return saved;
  } catch (error) {
    console.error("SQL upsert upsertKycSubmissionSql failed:", error);
    throw new Error("Failed to save KYC submission.", { cause: error });
  }
}
async function createAssayRecordSql(input) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [row] = await db.insert(assayRecords).values({
      txRef: input.txRef,
      ownerUid: input.ownerUid,
      ownerEmail: input.ownerEmail,
      clientName: input.clientName,
      dtaTier: input.dtaTier,
      currentStage: 1,
      materialType: input.materialType,
      grossWeightGrams: input.grossWeightGrams.toFixed(2),
      status: "active",
      notes: input.notes ?? null
    }).returning();
    return row;
  } catch (error) {
    console.error("SQL insert createAssayRecordSql failed:", error);
    throw new Error("Failed to create assay consignment record.", { cause: error });
  }
}
async function fetchPortalSummarySql(uid, isAdmin) {
  const db = getDb();
  if (!db) return null;
  try {
    const bookingsQuery = isAdmin ? db.select().from(slotBookings).orderBy(desc(slotBookings.createdAt)).limit(50) : db.select().from(slotBookings).where(eq(slotBookings.ownerUid, uid)).orderBy(desc(slotBookings.createdAt)).limit(30);
    const assaysQuery = isAdmin ? db.select().from(assayRecords).orderBy(desc(assayRecords.updatedAt)).limit(50) : db.select().from(assayRecords).where(eq(assayRecords.ownerUid, uid)).orderBy(desc(assayRecords.updatedAt)).limit(30);
    const inquiriesQuery = isAdmin ? db.select().from(inquiries).orderBy(desc(inquiries.createdAt)).limit(50) : Promise.resolve([]);
    const [bookings, assays, adminInquiries] = await Promise.all([
      bookingsQuery,
      assaysQuery,
      inquiriesQuery
    ]);
    return { bookings, assays, inquiries: adminInquiries };
  } catch (error) {
    console.error("SQL query fetchPortalSummarySql failed:", error);
    throw new Error("Failed to load portal data.", { cause: error });
  }
}
async function updateBookingStatusSql(bookingRef, status) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [updated] = await db.update(slotBookings).set({ status }).where(eq(slotBookings.bookingRef, bookingRef)).returning();
    return updated ?? null;
  } catch (error) {
    console.error("SQL update updateBookingStatusSql failed:", error);
    throw new Error("Failed to update booking status.", { cause: error });
  }
}
async function updateInquiryStatusSql(refCode, status) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [updated] = await db.update(inquiries).set({ status }).where(eq(inquiries.refCode, refCode)).returning();
    return updated ?? null;
  } catch (error) {
    console.error("SQL update updateInquiryStatusSql failed:", error);
    throw new Error("Failed to update inquiry status.", { cause: error });
  }
}
async function updateAssayStageSql(txRef, updates) {
  const db = getDb();
  if (!db) throw dbUnavailableError();
  try {
    const [updated] = await db.update(assayRecords).set({
      currentStage: updates.currentStage,
      status: updates.status,
      ...typeof updates.refinedWeightGrams === "number" ? { refinedWeightGrams: updates.refinedWeightGrams.toFixed(2) } : {},
      ...updates.assayFineness !== void 0 ? { assayFineness: updates.assayFineness } : {},
      ...updates.assayReportRef !== void 0 ? { assayReportRef: updates.assayReportRef } : {},
      ...updates.exportDocRef !== void 0 ? { exportDocRef: updates.exportDocRef } : {},
      ...updates.notes !== void 0 ? { notes: updates.notes } : {},
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(assayRecords.txRef, txRef)).returning();
    return updated ?? null;
  } catch (error) {
    console.error("SQL update updateAssayStageSql failed:", error);
    throw new Error("Failed to update assay record.", { cause: error });
  }
}

// src/lib/firebase-admin.ts
import { initializeApp, getApps, getApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

// firebase-applet-config.json
var firebase_applet_config_default = {
  projectId: "centering-dock-rtxfk",
  appId: "1:419382322529:web:f6db8f3c3f55d3af425120",
  apiKey: "AIzaSyAVx8s9hG1wfligCS8ZJ8hUSW0AamG54p8",
  authDomain: "centering-dock-rtxfk.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-e03dc4bd-ed49-450b-8619-64bfeac7e167",
  storageBucket: "centering-dock-rtxfk.firebasestorage.app",
  messagingSenderId: "419382322529",
  measurementId: "",
  oAuthClientId: "419382322529-eeqrm4ltidv626u2sejh376p75rk4ipo.apps.googleusercontent.com",
  recaptchaSiteKey: ""
};

// src/lib/firebase-admin.ts
var adminApp = getApps().length ? getApp() : initializeApp({
  projectId: firebase_applet_config_default.projectId
});
var adminAuth = getAuth(adminApp);

// src/middleware/auth.ts
var ADMIN_EMAILS = [
  "info@nutrienrefinery.com",
  "admin@nutrienrefinery.com",
  "macvellarofficial@gmail.com"
];
function isAdminEmailServer(email) {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
var optionalAuth = async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    next();
    return;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    next();
    return;
  }
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.user = decoded;
    req.isAdminUser = isAdminEmailServer(decoded.email);
  } catch {
  }
  next();
};
var requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized: Missing authentication token." });
    return;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    res.status(401).json({ error: "Unauthorized: Empty authentication token." });
    return;
  }
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.user = decoded;
    req.isAdminUser = isAdminEmailServer(decoded.email);
    next();
  } catch (error) {
    console.error("Error verifying Firebase ID token:", error);
    res.status(401).json({ error: "Unauthorized: Invalid authentication token." });
  }
};
var requireAdmin = (req, res, next) => {
  if (!req.user || !req.isAdminUser) {
    res.status(403).json({ error: "Forbidden: Compliance administrator privileges required." });
    return;
  }
  next();
};

// server.ts
dotenv.config();
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var PORT = Number(process.env["PORT"]) || 3e3;
var OFFICIAL_COMPANY_EMAIL = "info@nutrienrefinery.com";
var CANONICAL_DOMAIN = "https://www.nutrienrefinery.com";
var FALLBACK_FX = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  AED: 3.6725,
  CHF: 0.88,
  UGX: 3695
};
function buildDeterministicHistory(base, drift) {
  return drift.map((pct) => Number((base * (1 + pct)).toFixed(2)));
}
var DEFAULT_METALS_CACHE = {
  XAU: {
    symbol: "XAU",
    name: "Gold",
    usdPerOz: 2742.5,
    usdPerGram: 88.17,
    changePct24h: 0.68,
    history7d: buildDeterministicHistory(2742.5, [-0.014, -9e-3, -0.011, -3e-3, 2e-3, -4e-3, 0])
  },
  XAG: {
    symbol: "XAG",
    name: "Silver",
    usdPerOz: 32.85,
    usdPerGram: 1.06,
    changePct24h: 0.94,
    history7d: buildDeterministicHistory(32.85, [-0.021, -0.015, -8e-3, -0.012, 4e-3, -2e-3, 0])
  },
  XPT: {
    symbol: "XPT",
    name: "Platinum",
    usdPerOz: 988.4,
    usdPerGram: 31.78,
    changePct24h: 0.41,
    history7d: buildDeterministicHistory(988.4, [-0.011, -0.014, -6e-3, -4e-3, 1e-3, -3e-3, 0])
  },
  XPD: {
    symbol: "XPD",
    name: "Palladium",
    usdPerOz: 1042,
    usdPerGram: 33.5,
    changePct24h: -0.28,
    history7d: buildDeterministicHistory(1042, [8e-3, 0.012, 5e-3, 9e-3, 2e-3, 4e-3, 0])
  }
};
var cachedSpot = {
  spotUsdPerOz: 2742.5,
  metals: { ...DEFAULT_METALS_CACHE },
  fxRates: { ...FALLBACK_FX },
  source: "lbma-reference",
  updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
  fetchedAtMs: 0
};
function escapeHtml(raw) {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function getBaseUrl(req) {
  const configured = process.env["APP_URL"];
  if (configured && configured !== "MY_APP_URL") {
    return configured.replace(/\/$/, "");
  }
  const host = req.get("host") || "";
  if (host.includes("nutrienrefinery.com")) {
    return CANONICAL_DOMAIN;
  }
  return `${req.protocol}://${host}`;
}
async function sendSmtpDispatch(payload) {
  const targetEmail = process.env["COMPANY_ADMIN_EMAIL"] || OFFICIAL_COMPANY_EMAIL;
  const smtpHost = process.env["SMTP_HOST"];
  const smtpUser = process.env["SMTP_USER"];
  const smtpPass = process.env["SMTP_PASS"];
  const smtpPort = Number(process.env["SMTP_PORT"] || 587);
  if (!smtpHost || !smtpUser || !smtpPass) {
    return { routedTo: targetEmail, dispatchedViaSmtp: false };
  }
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass }
  });
  const htmlRows = payload.details.map(
    (row) => `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;color:#111827;">${escapeHtml(row.label)}</td><td style="padding:6px 12px;border:1px solid #e5e7eb;color:#374151;">${escapeHtml(row.value)}</td></tr>`
  ).join("");
  await transporter.sendMail({
    from: process.env["SMTP_FROM"] || `"Nutrien Refinery Web Desk" <${smtpUser}>`,
    to: targetEmail,
    replyTo: payload.senderEmail,
    subject: `[Nutrien Refinery] ${payload.subject}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;">
        <h2 style="margin:0 0 8px;color:#121212;">Nutrien Refinery \u2014 Inbound ${escapeHtml(payload.kind.toUpperCase())}</h2>
        <p style="margin:0 0 16px;color:#4b5563;">Reference: <strong>${escapeHtml(payload.refCode)}</strong></p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
        <p style="margin:20px 0 0;font-size:12px;color:#6b7280;">Nutrien Minerals Limited \xB7 Reg. 80034175038612 \xB7 Licence MDL20260675 \xB7 Akright City, Bwebajja, Entebbe Road, Kampala, Uganda</p>
      </div>
    `
  });
  return { routedTo: targetEmail, dispatchedViaSmtp: true };
}
async function fetchMetalSpot(symbol) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    const res = await fetch(`https://api.gold-api.com/price/${symbol}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    if (typeof json.price === "number" && json.price > 5 && json.price < 25e3) {
      return Number(json.price.toFixed(2));
    }
    return null;
  } catch {
    return null;
  }
}
async function fetchLiveGoldAndFx() {
  const now = Date.now();
  if (now - cachedSpot.fetchedAtMs < 3e5 && cachedSpot.fetchedAtMs > 0) {
    return cachedSpot;
  }
  let fxRates = { ...FALLBACK_FX };
  let source = "lbma-reference";
  const [xauPrice, xagPrice, xptPrice, xpdPrice] = await Promise.all([
    fetchMetalSpot("XAU"),
    fetchMetalSpot("XAG"),
    fetchMetalSpot("XPT"),
    fetchMetalSpot("XPD")
  ]);
  if (xauPrice || xagPrice || xptPrice || xpdPrice) {
    source = "live";
  }
  const updateMetal = (sym, fetched, drifts) => {
    const prev = cachedSpot.metals[sym];
    const usdPerOz = fetched ?? prev.usdPerOz;
    return {
      symbol: sym,
      name: prev.name,
      usdPerOz,
      usdPerGram: Number((usdPerOz / 31.1034768).toFixed(2)),
      changePct24h: prev.changePct24h,
      history7d: buildDeterministicHistory(usdPerOz, drifts)
    };
  };
  const metals = {
    XAU: updateMetal("XAU", xauPrice, [-0.014, -9e-3, -0.011, -3e-3, 2e-3, -4e-3, 0]),
    XAG: updateMetal("XAG", xagPrice, [-0.021, -0.015, -8e-3, -0.012, 4e-3, -2e-3, 0]),
    XPT: updateMetal("XPT", xptPrice, [-0.011, -0.014, -6e-3, -4e-3, 1e-3, -3e-3, 0]),
    XPD: updateMetal("XPD", xpdPrice, [8e-3, 0.012, 5e-3, 9e-3, 2e-3, 4e-3, 0])
  };
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    const fxRes = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });
    clearTimeout(timer);
    if (fxRes.ok) {
      const fxJson = await fxRes.json();
      if (fxJson.rates) {
        fxRates = {
          USD: 1,
          EUR: Number((fxJson.rates.EUR ?? FALLBACK_FX.EUR).toFixed(4)),
          GBP: Number((fxJson.rates.GBP ?? FALLBACK_FX.GBP).toFixed(4)),
          AED: Number((fxJson.rates.AED ?? FALLBACK_FX.AED).toFixed(4)),
          CHF: Number((fxJson.rates.CHF ?? FALLBACK_FX.CHF).toFixed(4)),
          UGX: Math.round(fxJson.rates.UGX ?? FALLBACK_FX.UGX)
        };
      }
    }
  } catch {
  }
  cachedSpot = {
    spotUsdPerOz: metals.XAU.usdPerOz,
    metals,
    fxRates,
    source,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    fetchedAtMs: now
  };
  return cachedSpot;
}
async function startServer() {
  const app = express();
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(express.json({ limit: "512kb" }));
  app.use((req, res, next) => {
    const hostHeader = (req.get("host") || "").toLowerCase();
    if (process.env["NODE_ENV"] === "production" && hostHeader === "nutrienrefinery.com") {
      res.redirect(301, `${CANONICAL_DOMAIN}${req.originalUrl}`);
      return;
    }
    next();
  });
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      domain: "www.nutrienrefinery.com",
      postgresConfigured: isPostgresConfigured(),
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  });
  app.get("/api/gold-price", async (_req, res) => {
    const data = await fetchLiveGoldAndFx();
    res.json({
      spotUsdPerOz: data.spotUsdPerOz,
      spotUsdPerGram: Number((data.spotUsdPerOz / 31.1034768).toFixed(2)),
      spotUsdPerKg: Number((data.spotUsdPerOz / 31.1034768 * 1e3).toFixed(2)),
      metals: data.metals,
      fxRates: data.fxRates,
      source: data.source,
      updatedAt: data.updatedAt
    });
  });
  app.get("/api/slots", async (req, res) => {
    const dateParam = typeof req.query["date"] === "string" ? req.query["date"].trim() : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
      res.status(400).json({ error: "Valid ISO date (YYYY-MM-DD) is required." });
      return;
    }
    if (!isPostgresConfigured()) {
      res.json({ date: dateParam, reservedTimes: [], storage: "firestore" });
      return;
    }
    try {
      const reservedTimes = await getReservedSlotsByDateSql(dateParam) ?? [];
      res.json({ date: dateParam, reservedTimes, storage: "postgres" });
    } catch {
      res.status(500).json({ error: "Unable to check facility schedule right now." });
    }
  });
  app.post("/api/bookings", optionalAuth, async (req, res) => {
    const body = req.body ?? {};
    const slotDate = typeof body["slotDate"] === "string" ? body["slotDate"].trim() : "";
    const slotTime = typeof body["slotTime"] === "string" ? body["slotTime"].trim() : "";
    const serviceCategory = typeof body["serviceCategory"] === "string" ? body["serviceCategory"].trim().slice(0, 32) : "assay";
    const serviceType = typeof body["serviceType"] === "string" ? body["serviceType"].trim().slice(0, 100) : "";
    const materialType = typeof body["materialType"] === "string" ? body["materialType"].trim().slice(0, 80) : "";
    const estimatedWeightGrams = Number(body["estimatedWeightGrams"]);
    const clientName = typeof body["clientName"] === "string" ? body["clientName"].trim().slice(0, 120) : "";
    const companyName = typeof body["companyName"] === "string" ? body["companyName"].trim().slice(0, 160) : void 0;
    const idOrRegNo = typeof body["idOrRegNo"] === "string" ? body["idOrRegNo"].trim().slice(0, 80) : "";
    const clientEmail = typeof body["clientEmail"] === "string" ? body["clientEmail"].trim().slice(0, 160) : "";
    const clientPhone = typeof body["clientPhone"] === "string" ? body["clientPhone"].trim().slice(0, 40) : "";
    const serviceFeeUsd = Number(body["serviceFeeUsd"]);
    const handlingFeeUsd = Number(body["handlingFeeUsd"]);
    const totalUsd = Number(body["totalUsd"]);
    const ugxEquivalent = Number(body["ugxEquivalent"]);
    const notes = typeof body["notes"] === "string" ? body["notes"].trim().slice(0, 600) : void 0;
    const bookingRef = typeof body["bookingRef"] === "string" && body["bookingRef"].trim() ? body["bookingRef"].trim().slice(0, 48) : `NTRBK-${Date.now().toString(36).toUpperCase()}`;
    const invoiceNumber = typeof body["invoiceNumber"] === "string" && body["invoiceNumber"].trim() ? body["invoiceNumber"].trim().slice(0, 48) : `NTR-INV-${slotDate.replace(/-/g, "")}-${Math.floor(1e3 + Math.random() * 9e3)}`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(slotDate) || !["09:00", "11:00", "14:00", "16:00"].includes(slotTime) || !serviceType || !materialType || !Number.isFinite(estimatedWeightGrams) || estimatedWeightGrams < 10 || !clientName || !idOrRegNo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail) || !clientPhone) {
      res.status(400).json({ error: "Invalid or incomplete booking request." });
      return;
    }
    const slotKey = `${slotDate}_${slotTime.replace(":", "")}`;
    const ownerUid = req.user?.uid || "guest";
    try {
      if (isPostgresConfigured()) {
        await createSlotBookingSql({
          bookingRef,
          invoiceNumber,
          slotKey,
          slotDate,
          slotTime,
          serviceCategory,
          serviceType,
          materialType,
          estimatedWeightGrams: Math.round(estimatedWeightGrams),
          clientName,
          companyName,
          idOrRegNo,
          clientEmail,
          clientPhone,
          serviceFeeUsd: Number.isFinite(serviceFeeUsd) ? serviceFeeUsd : 0,
          handlingFeeUsd: Number.isFinite(handlingFeeUsd) ? handlingFeeUsd : 0,
          totalUsd: Number.isFinite(totalUsd) ? totalUsd : 0,
          ugxEquivalent: Number.isFinite(ugxEquivalent) ? Math.round(ugxEquivalent) : 0,
          notes,
          ownerUid
        });
      }
      res.status(201).json({
        ok: true,
        bookingRef,
        invoiceNumber,
        slotKey,
        persistedInPostgres: isPostgresConfigured()
      });
    } catch (error) {
      if (error instanceof SlotConflictError) {
        res.status(409).json({ error: error.message });
        return;
      }
      console.error("Booking endpoint error:", error);
      res.status(500).json({ error: "Unable to persist booking at this moment." });
    }
  });
  app.post("/api/inquiries", optionalAuth, async (req, res) => {
    const body = req.body ?? {};
    const inquiryType = body["inquiryType"] === "quote" || body["inquiryType"] === "dta_application" ? body["inquiryType"] : "contact";
    const fullName = typeof body["fullName"] === "string" ? body["fullName"].trim().slice(0, 120) : "";
    const companyName = typeof body["companyName"] === "string" ? body["companyName"].trim().slice(0, 160) : void 0;
    const email = typeof body["email"] === "string" ? body["email"].trim().slice(0, 160) : "";
    const phone = typeof body["phone"] === "string" ? body["phone"].trim().slice(0, 40) : "";
    const country = typeof body["country"] === "string" ? body["country"].trim().slice(0, 80) : void 0;
    const serviceOrTier = typeof body["serviceOrTier"] === "string" ? body["serviceOrTier"].trim().slice(0, 120) : void 0;
    const estimatedVolume = typeof body["estimatedVolume"] === "string" ? body["estimatedVolume"].trim().slice(0, 120) : void 0;
    const message = typeof body["message"] === "string" ? body["message"].trim().slice(0, 2e3) : "";
    const refCode = typeof body["refCode"] === "string" && body["refCode"].trim() ? body["refCode"].trim().slice(0, 48) : `NTRINQ-${Date.now().toString(36).toUpperCase()}`;
    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !message) {
      res.status(400).json({ error: "Valid name, email, phone, and inquiry message are required." });
      return;
    }
    try {
      if (isPostgresConfigured()) {
        await createInquirySql({
          refCode,
          inquiryType,
          fullName,
          companyName,
          email,
          phone,
          country,
          serviceOrTier,
          estimatedVolume,
          message,
          ownerUid: req.user?.uid || "guest"
        });
      }
      res.status(201).json({
        ok: true,
        refCode,
        persistedInPostgres: isPostgresConfigured()
      });
    } catch (error) {
      console.error("Inquiry endpoint error:", error);
      res.status(500).json({ error: "Unable to log inquiry." });
    }
  });
  app.get("/api/portal/summary", requireAuth, async (req, res) => {
    const uid = req.user.uid;
    const email = req.user.email ?? "client@nutrienrefinery.com";
    const displayName = req.user.name ?? email;
    const isAdmin = Boolean(req.isAdminUser);
    if (!isPostgresConfigured()) {
      res.json({ postgresConfigured: false, bookings: [], assays: [], inquiries: [] });
      return;
    }
    try {
      await upsertUserProfileSql({
        uid,
        email,
        displayName,
        role: isAdmin ? "admin" : "client"
      });
      const summary = await fetchPortalSummarySql(uid, isAdmin);
      res.json({ postgresConfigured: true, ...summary ?? { bookings: [], assays: [], inquiries: [] } });
    } catch {
      res.status(500).json({ error: "Failed to retrieve portal records." });
    }
  });
  app.post("/api/portal/kyc", requireAuth, async (req, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const body = req.body ?? {};
    const fullName = typeof body["fullName"] === "string" ? body["fullName"].trim().slice(0, 120) : "";
    const companyName = typeof body["companyName"] === "string" ? body["companyName"].trim().slice(0, 160) : "";
    const registrationNumber = typeof body["registrationNumber"] === "string" ? body["registrationNumber"].trim().slice(0, 80) : "";
    const country = typeof body["country"] === "string" ? body["country"].trim().slice(0, 80) : "";
    const idType = typeof body["idType"] === "string" ? body["idType"].trim().slice(0, 40) : "Passport";
    const idNumber = typeof body["idNumber"] === "string" ? body["idNumber"].trim().slice(0, 64) : "";
    const idDocumentName = typeof body["idDocumentName"] === "string" ? body["idDocumentName"].trim().slice(0, 160) : "";
    const companyDocName = typeof body["companyDocName"] === "string" ? body["companyDocName"].trim().slice(0, 160) : "";
    const sourceOfFunds = typeof body["sourceOfFunds"] === "string" ? body["sourceOfFunds"].trim().slice(0, 1e3) : "";
    if (!fullName || !companyName || !registrationNumber || !country || !idNumber || !sourceOfFunds) {
      res.status(400).json({ error: "Missing mandatory KYC compliance fields." });
      return;
    }
    try {
      const record = await upsertKycSubmissionSql({
        uid: req.user.uid,
        email: req.user.email ?? "",
        fullName,
        companyName,
        registrationNumber,
        country,
        idType,
        idNumber,
        idDocumentName,
        companyDocName,
        sourceOfFunds
      });
      res.json({ ok: true, postgresConfigured: true, record });
    } catch {
      res.status(500).json({ error: "Failed to store KYC submission." });
    }
  });
  app.post("/api/portal/assays", requireAuth, async (req, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const body = req.body ?? {};
    const txRef = typeof body["txRef"] === "string" ? body["txRef"].trim().slice(0, 48) : `TX-${Date.now().toString(36).toUpperCase()}`;
    const clientName = typeof body["clientName"] === "string" ? body["clientName"].trim().slice(0, 140) : "";
    const dtaTier = typeof body["dtaTier"] === "string" ? body["dtaTier"].trim().slice(0, 24) : "Gold";
    const materialType = typeof body["materialType"] === "string" ? body["materialType"].trim().slice(0, 80) : "";
    const grossWeightGrams = Number(body["grossWeightGrams"]);
    const notes = typeof body["notes"] === "string" ? body["notes"].trim().slice(0, 800) : void 0;
    if (!clientName || !materialType || !Number.isFinite(grossWeightGrams) || grossWeightGrams <= 0) {
      res.status(400).json({ error: "Invalid consignment parameters." });
      return;
    }
    try {
      const record = await createAssayRecordSql({
        txRef,
        ownerUid: req.user.uid,
        ownerEmail: req.user.email ?? "",
        clientName,
        dtaTier,
        materialType,
        grossWeightGrams,
        notes
      });
      res.status(201).json({ ok: true, record });
    } catch {
      res.status(500).json({ error: "Failed to create consignment record." });
    }
  });
  app.patch("/api/portal/bookings/:bookingRef", requireAuth, requireAdmin, async (req, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const bookingRef = String(req.params["bookingRef"] || "").slice(0, 48);
    const status = typeof req.body?.status === "string" ? req.body.status : "";
    if (!bookingRef || !["confirmed", "completed", "cancelled"].includes(status)) {
      res.status(400).json({ error: "Invalid booking reference or status." });
      return;
    }
    try {
      const updated = await updateBookingStatusSql(bookingRef, status);
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: "Failed to update booking." });
    }
  });
  app.patch("/api/portal/inquiries/:refCode", requireAuth, requireAdmin, async (req, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const refCode = String(req.params["refCode"] || "").slice(0, 48);
    const status = typeof req.body?.status === "string" ? req.body.status : "";
    if (!refCode || !["new", "in_progress", "resolved"].includes(status)) {
      res.status(400).json({ error: "Invalid inquiry reference or status." });
      return;
    }
    try {
      const updated = await updateInquiryStatusSql(refCode, status);
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: "Failed to update inquiry." });
    }
  });
  app.patch("/api/portal/assays/:txRef", requireAuth, requireAdmin, async (req, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const txRef = String(req.params["txRef"] || "").slice(0, 48);
    const body = req.body ?? {};
    const currentStage = Number(body["currentStage"]);
    const status = typeof body["status"] === "string" ? body["status"] : "";
    if (!txRef || !Number.isInteger(currentStage) || currentStage < 1 || currentStage > 13 || !["active", "completed", "on_hold"].includes(status)) {
      res.status(400).json({ error: "Invalid stage or status values." });
      return;
    }
    try {
      const updated = await updateAssayStageSql(txRef, {
        currentStage,
        status,
        ...typeof body["refinedWeightGrams"] === "number" ? { refinedWeightGrams: body["refinedWeightGrams"] } : {},
        ...typeof body["assayFineness"] === "string" ? { assayFineness: body["assayFineness"].slice(0, 24) } : {},
        ...typeof body["assayReportRef"] === "string" ? { assayReportRef: body["assayReportRef"].slice(0, 64) } : {},
        ...typeof body["exportDocRef"] === "string" ? { exportDocRef: body["exportDocRef"].slice(0, 64) } : {},
        ...typeof body["notes"] === "string" ? { notes: body["notes"].slice(0, 800) } : {}
      });
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: "Failed to update consignment record." });
    }
  });
  app.post("/api/dispatch-email", async (req, res) => {
    try {
      const body = req.body ?? {};
      const kind = typeof body["kind"] === "string" ? body["kind"].slice(0, 40) : "inquiry";
      const refCode = typeof body["refCode"] === "string" ? body["refCode"].slice(0, 60) : "NTR-REF";
      const senderName = typeof body["senderName"] === "string" ? body["senderName"].trim().slice(0, 120) : "";
      const senderEmail = typeof body["senderEmail"] === "string" ? body["senderEmail"].trim().slice(0, 160) : "";
      const subjectLine = typeof body["subject"] === "string" ? body["subject"].trim().slice(0, 160) : `Nutrien Refinery ${kind} (${refCode})`;
      const summaryLines = Array.isArray(body["details"]) ? body["details"].filter(
        (item) => Boolean(
          item && typeof item === "object" && typeof item.label === "string" && typeof item.value === "string"
        )
      ).slice(0, 20) : [];
      if (!senderName || !senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
        res.status(400).json({ error: "Valid sender name and email are required." });
        return;
      }
      const dispatch = await sendSmtpDispatch({
        kind,
        refCode,
        senderName,
        senderEmail,
        subject: subjectLine,
        details: summaryLines
      });
      res.json({
        ok: true,
        routedTo: dispatch.routedTo,
        dispatchedViaSmtp: dispatch.dispatchedViaSmtp,
        refCode
      });
    } catch (error) {
      console.error("Email dispatch error:", error);
      res.status(500).json({ error: "Notification dispatch encountered an error; inquiry remains saved in portal." });
    }
  });
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = getBaseUrl(req);
    const paths = [
      "/",
      "/about",
      "/minerals",
      "/minerals/gold",
      "/minerals/gemstones",
      "/minerals/coltan",
      "/minerals/copper-cathode",
      "/services",
      "/laboratory",
      "/investment-programs",
      "/book-slot",
      "/gold-trading",
      "/news",
      "/gallery",
      "/contact",
      "/portal",
      "/privacy",
      "/terms"
    ];
    const lastmod = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(
      (p, idx) => `  <url>
    <loc>${baseUrl}${p}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p === "/" || p === "/gold-trading" || p.startsWith("/minerals") ? "daily" : "weekly"}</changefreq>
    <priority>${idx === 0 ? "1.0" : p.startsWith("/minerals") ? "0.9" : "0.8"}</priority>
  </url>`
    ).join("\n")}
</urlset>`;
    res.type("application/xml").send(xml);
  });
  app.get("/robots.txt", (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type("text/plain").send(`User-agent: *
Allow: /
Disallow: /api/
Sitemap: ${baseUrl}/sitemap.xml
`);
  });
  if (process.env["NODE_ENV"] !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(
      express.static(distPath, {
        maxAge: "7d",
        index: false
      })
    );
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-store");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nutrien Refinery server listening on http://0.0.0.0:${PORT}`);
  });
}
startServer();
