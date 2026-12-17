import express, { type Request } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { isPostgresConfigured } from './src/db/index.ts';
import {
  createAssayRecordSql,
  createInquirySql,
  createSlotBookingSql,
  fetchPortalSummarySql,
  getReservedSlotsByDateSql,
  SlotConflictError,
  updateAssayStageSql,
  updateBookingStatusSql,
  updateInquiryStatusSql,
  upsertKycSubmissionSql,
  upsertUserProfileSql,
} from './src/db/nutrienRepo.ts';
import { optionalAuth, requireAdmin, requireAuth, type AuthRequest } from './src/middleware/auth.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env['PORT']) || 3000;
const OFFICIAL_COMPANY_EMAIL = 'info@nutrienrefinery.com';
const CANONICAL_DOMAIN = 'https://www.nutrienrefinery.com';

interface MetalBenchmark {
  symbol: 'XAU' | 'XAG' | 'XPT' | 'XPD';
  name: string;
  usdPerOz: number;
  usdPerGram: number;
  changePct24h: number;
  history7d: number[];
}

interface SpotPriceCache {
  spotUsdPerOz: number;
  metals: Record<'XAU' | 'XAG' | 'XPT' | 'XPD', MetalBenchmark>;
  fxRates: Record<string, number>;
  source: 'live' | 'lbma-reference';
  updatedAt: string;
  fetchedAtMs: number;
}

const FALLBACK_FX: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  AED: 3.6725,
  CHF: 0.88,
  UGX: 3695,
};

function buildDeterministicHistory(base: number, drift: number[]): number[] {
  return drift.map((pct) => Number((base * (1 + pct)).toFixed(2)));
}

const DEFAULT_METALS_CACHE: Record<'XAU' | 'XAG' | 'XPT' | 'XPD', MetalBenchmark> = {
  XAU: {
    symbol: 'XAU',
    name: 'Gold',
    usdPerOz: 2742.5,
    usdPerGram: 88.17,
    changePct24h: 0.68,
    history7d: buildDeterministicHistory(2742.5, [-0.014, -0.009, -0.011, -0.003, 0.002, -0.004, 0]),
  },
  XAG: {
    symbol: 'XAG',
    name: 'Silver',
    usdPerOz: 32.85,
    usdPerGram: 1.06,
    changePct24h: 0.94,
    history7d: buildDeterministicHistory(32.85, [-0.021, -0.015, -0.008, -0.012, 0.004, -0.002, 0]),
  },
  XPT: {
    symbol: 'XPT',
    name: 'Platinum',
    usdPerOz: 988.4,
    usdPerGram: 31.78,
    changePct24h: 0.41,
    history7d: buildDeterministicHistory(988.4, [-0.011, -0.014, -0.006, -0.004, 0.001, -0.003, 0]),
  },
  XPD: {
    symbol: 'XPD',
    name: 'Palladium',
    usdPerOz: 1042.0,
    usdPerGram: 33.5,
    changePct24h: -0.28,
    history7d: buildDeterministicHistory(1042.0, [0.008, 0.012, 0.005, 0.009, 0.002, 0.004, 0]),
  },
};

let cachedSpot: SpotPriceCache = {
  spotUsdPerOz: 2742.5,
  metals: { ...DEFAULT_METALS_CACHE },
  fxRates: { ...FALLBACK_FX },
  source: 'lbma-reference',
  updatedAt: new Date().toISOString(),
  fetchedAtMs: 0,
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBaseUrl(req: Request): string {
  const configured = process.env['APP_URL'];
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/$/, '');
  }
  const host = req.get('host') || '';
  if (host.includes('nutrienrefinery.com')) {
    return CANONICAL_DOMAIN;
  }
  return `${req.protocol}://${host}`;
}

async function sendSmtpDispatch(payload: {
  kind: string;
  refCode: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  details: Array<{ label: string; value: string }>;
}): Promise<{ routedTo: string; dispatchedViaSmtp: boolean }> {
  const targetEmail = process.env['COMPANY_ADMIN_EMAIL'] || OFFICIAL_COMPANY_EMAIL;
  const smtpHost = process.env['SMTP_HOST'];
  const smtpUser = process.env['SMTP_USER'];
  const smtpPass = process.env['SMTP_PASS'];
  const smtpPort = Number(process.env['SMTP_PORT'] || 587);

  if (!smtpHost || !smtpUser || !smtpPass) {
    return { routedTo: targetEmail, dispatchedViaSmtp: false };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const htmlRows = payload.details
    .map(
      (row) =>
        `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;color:#111827;">${escapeHtml(row.label)}</td><td style="padding:6px 12px;border:1px solid #e5e7eb;color:#374151;">${escapeHtml(row.value)}</td></tr>`
    )
    .join('');

  await transporter.sendMail({
    from: process.env['SMTP_FROM'] || `"Nutrien Refinery Web Desk" <${smtpUser}>`,
    to: targetEmail,
    replyTo: payload.senderEmail,
    subject: `[Nutrien Refinery] ${payload.subject}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;">
        <h2 style="margin:0 0 8px;color:#121212;">Nutrien Refinery — Inbound ${escapeHtml(payload.kind.toUpperCase())}</h2>
        <p style="margin:0 0 16px;color:#4b5563;">Reference: <strong>${escapeHtml(payload.refCode)}</strong></p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
        <p style="margin:20px 0 0;font-size:12px;color:#6b7280;">Nutrien Minerals Limited · Reg. 80034175038612 · Licence MDL20260675 · Akright City, Bwebajja, Entebbe Road, Kampala, Uganda</p>
      </div>
    `,
  });

  return { routedTo: targetEmail, dispatchedViaSmtp: true };
}

async function fetchMetalSpot(symbol: 'XAU' | 'XAG' | 'XPT' | 'XPD'): Promise<number | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    const res = await fetch(`https://api.gold-api.com/price/${symbol}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as { price?: number };
    if (typeof json.price === 'number' && json.price > 5 && json.price < 25000) {
      return Number(json.price.toFixed(2));
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchLiveGoldAndFx(): Promise<SpotPriceCache> {
  const now = Date.now();
  if (now - cachedSpot.fetchedAtMs < 300_000 && cachedSpot.fetchedAtMs > 0) {
    return cachedSpot;
  }

  let fxRates = { ...FALLBACK_FX };
  let source: 'live' | 'lbma-reference' = 'lbma-reference';

  const [xauPrice, xagPrice, xptPrice, xpdPrice] = await Promise.all([
    fetchMetalSpot('XAU'),
    fetchMetalSpot('XAG'),
    fetchMetalSpot('XPT'),
    fetchMetalSpot('XPD'),
  ]);

  if (xauPrice || xagPrice || xptPrice || xpdPrice) {
    source = 'live';
  }

  const updateMetal = (
    sym: 'XAU' | 'XAG' | 'XPT' | 'XPD',
    fetched: number | null,
    drifts: number[]
  ): MetalBenchmark => {
    const prev = cachedSpot.metals[sym];
    const usdPerOz = fetched ?? prev.usdPerOz;
    return {
      symbol: sym,
      name: prev.name,
      usdPerOz,
      usdPerGram: Number((usdPerOz / 31.1034768).toFixed(2)),
      changePct24h: prev.changePct24h,
      history7d: buildDeterministicHistory(usdPerOz, drifts),
    };
  };

  const metals: Record<'XAU' | 'XAG' | 'XPT' | 'XPD', MetalBenchmark> = {
    XAU: updateMetal('XAU', xauPrice, [-0.014, -0.009, -0.011, -0.003, 0.002, -0.004, 0]),
    XAG: updateMetal('XAG', xagPrice, [-0.021, -0.015, -0.008, -0.012, 0.004, -0.002, 0]),
    XPT: updateMetal('XPT', xptPrice, [-0.011, -0.014, -0.006, -0.004, 0.001, -0.003, 0]),
    XPD: updateMetal('XPD', xpdPrice, [0.008, 0.012, 0.005, 0.009, 0.002, 0.004, 0]),
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    const fxRes = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);
    if (fxRes.ok) {
      const fxJson = (await fxRes.json()) as { rates?: Record<string, number> };
      if (fxJson.rates) {
        fxRates = {
          USD: 1,
          EUR: Number((fxJson.rates.EUR ?? FALLBACK_FX.EUR).toFixed(4)),
          GBP: Number((fxJson.rates.GBP ?? FALLBACK_FX.GBP).toFixed(4)),
          AED: Number((fxJson.rates.AED ?? FALLBACK_FX.AED).toFixed(4)),
          CHF: Number((fxJson.rates.CHF ?? FALLBACK_FX.CHF).toFixed(4)),
          UGX: Math.round(fxJson.rates.UGX ?? FALLBACK_FX.UGX),
        };
      }
    }
  } catch {
    // Keep fallback FX table
  }

  cachedSpot = {
    spotUsdPerOz: metals.XAU.usdPerOz,
    metals,
    fxRates,
    source,
    updatedAt: new Date().toISOString(),
    fetchedAtMs: now,
  };
  return cachedSpot;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '512kb' }));

  // Hostinger Canonical WWW Redirect in Production (nutrienrefinery.com -> www.nutrienrefinery.com)
  app.use((req, res, next) => {
    const hostHeader = (req.get('host') || '').toLowerCase();
    if (process.env['NODE_ENV'] === 'production' && hostHeader === 'nutrienrefinery.com') {
      res.redirect(301, `${CANONICAL_DOMAIN}${req.originalUrl}`);
      return;
    }
    next();
  });

  // Health Endpoint for Hostinger / Reverse Proxy Probes
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      domain: 'www.nutrienrefinery.com',
      postgresConfigured: isPostgresConfigured(),
      timestamp: new Date().toISOString(),
    });
  });

  // Live Multi-Metal Spot & FX Benchmark Route
  app.get('/api/gold-price', async (_req, res) => {
    const data = await fetchLiveGoldAndFx();
    res.json({
      spotUsdPerOz: data.spotUsdPerOz,
      spotUsdPerGram: Number((data.spotUsdPerOz / 31.1034768).toFixed(2)),
      spotUsdPerKg: Number(((data.spotUsdPerOz / 31.1034768) * 1000).toFixed(2)),
      metals: data.metals,
      fxRates: data.fxRates,
      source: data.source,
      updatedAt: data.updatedAt,
    });
  });

  // PostgreSQL Slot Availability Lookup
  app.get('/api/slots', async (req, res) => {
    const dateParam = typeof req.query['date'] === 'string' ? req.query['date'].trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
      res.status(400).json({ error: 'Valid ISO date (YYYY-MM-DD) is required.' });
      return;
    }
    if (!isPostgresConfigured()) {
      res.json({ date: dateParam, reservedTimes: [], storage: 'firestore' });
      return;
    }
    try {
      const reservedTimes = (await getReservedSlotsByDateSql(dateParam)) ?? [];
      res.json({ date: dateParam, reservedTimes, storage: 'postgres' });
    } catch {
      res.status(500).json({ error: 'Unable to check facility schedule right now.' });
    }
  });

  // PostgreSQL Booking Creation + Slot Lock + SMTP Dispatch
  app.post('/api/bookings', optionalAuth, async (req: AuthRequest, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const slotDate = typeof body['slotDate'] === 'string' ? body['slotDate'].trim() : '';
    const slotTime = typeof body['slotTime'] === 'string' ? body['slotTime'].trim() : '';
    const serviceCategory = typeof body['serviceCategory'] === 'string' ? body['serviceCategory'].trim().slice(0, 32) : 'assay';
    const serviceType = typeof body['serviceType'] === 'string' ? body['serviceType'].trim().slice(0, 100) : '';
    const materialType = typeof body['materialType'] === 'string' ? body['materialType'].trim().slice(0, 80) : '';
    const estimatedWeightGrams = Number(body['estimatedWeightGrams']);
    const clientName = typeof body['clientName'] === 'string' ? body['clientName'].trim().slice(0, 120) : '';
    const companyName = typeof body['companyName'] === 'string' ? body['companyName'].trim().slice(0, 160) : undefined;
    const idOrRegNo = typeof body['idOrRegNo'] === 'string' ? body['idOrRegNo'].trim().slice(0, 80) : '';
    const clientEmail = typeof body['clientEmail'] === 'string' ? body['clientEmail'].trim().slice(0, 160) : '';
    const clientPhone = typeof body['clientPhone'] === 'string' ? body['clientPhone'].trim().slice(0, 40) : '';
    const serviceFeeUsd = Number(body['serviceFeeUsd']);
    const handlingFeeUsd = Number(body['handlingFeeUsd']);
    const totalUsd = Number(body['totalUsd']);
    const ugxEquivalent = Number(body['ugxEquivalent']);
    const notes = typeof body['notes'] === 'string' ? body['notes'].trim().slice(0, 600) : undefined;
    const bookingRef =
      typeof body['bookingRef'] === 'string' && body['bookingRef'].trim()
        ? body['bookingRef'].trim().slice(0, 48)
        : `NTRBK-${Date.now().toString(36).toUpperCase()}`;
    const invoiceNumber =
      typeof body['invoiceNumber'] === 'string' && body['invoiceNumber'].trim()
        ? body['invoiceNumber'].trim().slice(0, 48)
        : `NTR-INV-${slotDate.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(slotDate) ||
      !['09:00', '11:00', '14:00', '16:00'].includes(slotTime) ||
      !serviceType ||
      !materialType ||
      !Number.isFinite(estimatedWeightGrams) ||
      estimatedWeightGrams < 10 ||
      !clientName ||
      !idOrRegNo ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail) ||
      !clientPhone
    ) {
      res.status(400).json({ error: 'Invalid or incomplete booking request.' });
      return;
    }

    const slotKey = `${slotDate}_${slotTime.replace(':', '')}`;
    const ownerUid = req.user?.uid || 'guest';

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
          ownerUid,
        });
      }

      res.status(201).json({
        ok: true,
        bookingRef,
        invoiceNumber,
        slotKey,
        persistedInPostgres: isPostgresConfigured(),
      });
    } catch (error) {
      if (error instanceof SlotConflictError) {
        res.status(409).json({ error: error.message });
        return;
      }
      console.error('Booking endpoint error:', error);
      res.status(500).json({ error: 'Unable to persist booking at this moment.' });
    }
  });

  // PostgreSQL Inquiry / Quote / DTA Persistence
  app.post('/api/inquiries', optionalAuth, async (req: AuthRequest, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const inquiryType =
      body['inquiryType'] === 'quote' || body['inquiryType'] === 'dta_application'
        ? body['inquiryType']
        : 'contact';
    const fullName = typeof body['fullName'] === 'string' ? body['fullName'].trim().slice(0, 120) : '';
    const companyName = typeof body['companyName'] === 'string' ? body['companyName'].trim().slice(0, 160) : undefined;
    const email = typeof body['email'] === 'string' ? body['email'].trim().slice(0, 160) : '';
    const phone = typeof body['phone'] === 'string' ? body['phone'].trim().slice(0, 40) : '';
    const country = typeof body['country'] === 'string' ? body['country'].trim().slice(0, 80) : undefined;
    const serviceOrTier = typeof body['serviceOrTier'] === 'string' ? body['serviceOrTier'].trim().slice(0, 120) : undefined;
    const estimatedVolume = typeof body['estimatedVolume'] === 'string' ? body['estimatedVolume'].trim().slice(0, 120) : undefined;
    const message = typeof body['message'] === 'string' ? body['message'].trim().slice(0, 2000) : '';
    const refCode =
      typeof body['refCode'] === 'string' && body['refCode'].trim()
        ? body['refCode'].trim().slice(0, 48)
        : `NTRINQ-${Date.now().toString(36).toUpperCase()}`;

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !message) {
      res.status(400).json({ error: 'Valid name, email, phone, and inquiry message are required.' });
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
          ownerUid: req.user?.uid || 'guest',
        });
      }

      res.status(201).json({
        ok: true,
        refCode,
        persistedInPostgres: isPostgresConfigured(),
      });
    } catch (error) {
      console.error('Inquiry endpoint error:', error);
      res.status(500).json({ error: 'Unable to log inquiry.' });
    }
  });

  // Protected Client Portal PostgreSQL Routes
  app.get('/api/portal/summary', requireAuth, async (req: AuthRequest, res) => {
    const uid = req.user!.uid;
    const email = req.user!.email ?? 'client@nutrienrefinery.com';
    const displayName = req.user!.name ?? email;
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
        role: isAdmin ? 'admin' : 'client',
      });
      const summary = await fetchPortalSummarySql(uid, isAdmin);
      res.json({ postgresConfigured: true, ...(summary ?? { bookings: [], assays: [], inquiries: [] }) });
    } catch {
      res.status(500).json({ error: 'Failed to retrieve portal records.' });
    }
  });

  app.post('/api/portal/kyc', requireAuth, async (req: AuthRequest, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = typeof body['fullName'] === 'string' ? body['fullName'].trim().slice(0, 120) : '';
    const companyName = typeof body['companyName'] === 'string' ? body['companyName'].trim().slice(0, 160) : '';
    const registrationNumber = typeof body['registrationNumber'] === 'string' ? body['registrationNumber'].trim().slice(0, 80) : '';
    const country = typeof body['country'] === 'string' ? body['country'].trim().slice(0, 80) : '';
    const idType = typeof body['idType'] === 'string' ? body['idType'].trim().slice(0, 40) : 'Passport';
    const idNumber = typeof body['idNumber'] === 'string' ? body['idNumber'].trim().slice(0, 64) : '';
    const idDocumentName = typeof body['idDocumentName'] === 'string' ? body['idDocumentName'].trim().slice(0, 160) : '';
    const companyDocName = typeof body['companyDocName'] === 'string' ? body['companyDocName'].trim().slice(0, 160) : '';
    const sourceOfFunds = typeof body['sourceOfFunds'] === 'string' ? body['sourceOfFunds'].trim().slice(0, 1000) : '';

    if (!fullName || !companyName || !registrationNumber || !country || !idNumber || !sourceOfFunds) {
      res.status(400).json({ error: 'Missing mandatory KYC compliance fields.' });
      return;
    }

    try {
      const record = await upsertKycSubmissionSql({
        uid: req.user!.uid,
        email: req.user!.email ?? '',
        fullName,
        companyName,
        registrationNumber,
        country,
        idType,
        idNumber,
        idDocumentName,
        companyDocName,
        sourceOfFunds,
      });
      res.json({ ok: true, postgresConfigured: true, record });
    } catch {
      res.status(500).json({ error: 'Failed to store KYC submission.' });
    }
  });

  app.post('/api/portal/assays', requireAuth, async (req: AuthRequest, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const body = (req.body ?? {}) as Record<string, unknown>;
    const txRef = typeof body['txRef'] === 'string' ? body['txRef'].trim().slice(0, 48) : `TX-${Date.now().toString(36).toUpperCase()}`;
    const clientName = typeof body['clientName'] === 'string' ? body['clientName'].trim().slice(0, 140) : '';
    const dtaTier = typeof body['dtaTier'] === 'string' ? body['dtaTier'].trim().slice(0, 24) : 'Gold';
    const materialType = typeof body['materialType'] === 'string' ? body['materialType'].trim().slice(0, 80) : '';
    const grossWeightGrams = Number(body['grossWeightGrams']);
    const notes = typeof body['notes'] === 'string' ? body['notes'].trim().slice(0, 800) : undefined;

    if (!clientName || !materialType || !Number.isFinite(grossWeightGrams) || grossWeightGrams <= 0) {
      res.status(400).json({ error: 'Invalid consignment parameters.' });
      return;
    }

    try {
      const record = await createAssayRecordSql({
        txRef,
        ownerUid: req.user!.uid,
        ownerEmail: req.user!.email ?? '',
        clientName,
        dtaTier,
        materialType,
        grossWeightGrams,
        notes,
      });
      res.status(201).json({ ok: true, record });
    } catch {
      res.status(500).json({ error: 'Failed to create consignment record.' });
    }
  });

  app.patch('/api/portal/bookings/:bookingRef', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const bookingRef = String(req.params['bookingRef'] || '').slice(0, 48);
    const status = typeof req.body?.status === 'string' ? req.body.status : '';
    if (!bookingRef || !['confirmed', 'completed', 'cancelled'].includes(status)) {
      res.status(400).json({ error: 'Invalid booking reference or status.' });
      return;
    }
    try {
      const updated = await updateBookingStatusSql(bookingRef, status);
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: 'Failed to update booking.' });
    }
  });

  app.patch('/api/portal/inquiries/:refCode', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const refCode = String(req.params['refCode'] || '').slice(0, 48);
    const status = typeof req.body?.status === 'string' ? req.body.status : '';
    if (!refCode || !['new', 'in_progress', 'resolved'].includes(status)) {
      res.status(400).json({ error: 'Invalid inquiry reference or status.' });
      return;
    }
    try {
      const updated = await updateInquiryStatusSql(refCode, status);
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: 'Failed to update inquiry.' });
    }
  });

  app.patch('/api/portal/assays/:txRef', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    if (!isPostgresConfigured()) {
      res.json({ ok: true, postgresConfigured: false });
      return;
    }
    const txRef = String(req.params['txRef'] || '').slice(0, 48);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const currentStage = Number(body['currentStage']);
    const status = typeof body['status'] === 'string' ? body['status'] : '';

    if (
      !txRef ||
      !Number.isInteger(currentStage) ||
      currentStage < 1 ||
      currentStage > 13 ||
      !['active', 'completed', 'on_hold'].includes(status)
    ) {
      res.status(400).json({ error: 'Invalid stage or status values.' });
      return;
    }

    try {
      const updated = await updateAssayStageSql(txRef, {
        currentStage,
        status,
        ...(typeof body['refinedWeightGrams'] === 'number'
          ? { refinedWeightGrams: body['refinedWeightGrams'] }
          : {}),
        ...(typeof body['assayFineness'] === 'string'
          ? { assayFineness: body['assayFineness'].slice(0, 24) }
          : {}),
        ...(typeof body['assayReportRef'] === 'string'
          ? { assayReportRef: body['assayReportRef'].slice(0, 64) }
          : {}),
        ...(typeof body['exportDocRef'] === 'string'
          ? { exportDocRef: body['exportDocRef'].slice(0, 64) }
          : {}),
        ...(typeof body['notes'] === 'string' ? { notes: body['notes'].slice(0, 800) } : {}),
      });
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: 'Failed to update consignment record.' });
    }
  });

  // Inquiry & Booking Email Dispatch Route (Routes strictly to info@nutrienrefinery.com)
  app.post('/api/dispatch-email', async (req, res) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const kind = typeof body['kind'] === 'string' ? body['kind'].slice(0, 40) : 'inquiry';
      const refCode = typeof body['refCode'] === 'string' ? body['refCode'].slice(0, 60) : 'NTR-REF';
      const senderName = typeof body['senderName'] === 'string' ? body['senderName'].trim().slice(0, 120) : '';
      const senderEmail = typeof body['senderEmail'] === 'string' ? body['senderEmail'].trim().slice(0, 160) : '';
      const subjectLine =
        typeof body['subject'] === 'string'
          ? body['subject'].trim().slice(0, 160)
          : `Nutrien Refinery ${kind} (${refCode})`;
      const summaryLines = Array.isArray(body['details'])
        ? body['details']
            .filter(
              (item): item is { label: string; value: string } =>
                Boolean(
                  item &&
                    typeof item === 'object' &&
                    typeof (item as { label?: unknown }).label === 'string' &&
                    typeof (item as { value?: unknown }).value === 'string'
                )
            )
            .slice(0, 20)
        : [];

      if (!senderName || !senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
        res.status(400).json({ error: 'Valid sender name and email are required.' });
        return;
      }

      const dispatch = await sendSmtpDispatch({
        kind,
        refCode,
        senderName,
        senderEmail,
        subject: subjectLine,
        details: summaryLines,
      });

      res.json({
        ok: true,
        routedTo: dispatch.routedTo,
        dispatchedViaSmtp: dispatch.dispatchedViaSmtp,
        refCode,
      });
    } catch (error) {
      console.error('Email dispatch error:', error);
      res.status(500).json({ error: 'Notification dispatch encountered an error; inquiry remains saved in portal.' });
    }
  });

  // Dynamic XML Sitemap with Clean SEO Routes for www.nutrienrefinery.com
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const paths = [
      '/',
      '/about',
      '/minerals',
      '/minerals/gold',
      '/minerals/gemstones',
      '/minerals/coltan',
      '/minerals/copper-cathode',
      '/services',
      '/laboratory',
      '/investment-programs',
      '/book-slot',
      '/gold-trading',
      '/news',
      '/gallery',
      '/contact',
      '/portal',
      '/privacy',
      '/terms',
    ];
    const lastmod = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (p, idx) => `  <url>
    <loc>${baseUrl}${p}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p === '/' || p === '/gold-trading' || p.startsWith('/minerals') ? 'daily' : 'weekly'}</changefreq>
    <priority>${idx === 0 ? '1.0' : p.startsWith('/minerals') ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  if (process.env['NODE_ENV'] !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        maxAge: '7d',
        index: false,
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-store');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nutrien Refinery server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
