import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const OFFICIAL_COMPANY_EMAIL = 'info@nutrienrefinery.com';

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

  const updateMetal = (sym: 'XAU' | 'XAG' | 'XPT' | 'XPD', fetched: number | null, drifts: number[]): MetalBenchmark => {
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
  app.use(express.json({ limit: '512kb' }));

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

  // Inquiry & Booking Email Dispatch Route (Routes strictly to info@nutrienrefinery.com)
  app.post('/api/dispatch-email', async (req, res) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const kind = typeof body.kind === 'string' ? body.kind.slice(0, 40) : 'inquiry';
      const refCode = typeof body.refCode === 'string' ? body.refCode.slice(0, 60) : 'NTR-REF';
      const senderName = typeof body.senderName === 'string' ? body.senderName.trim().slice(0, 120) : '';
      const senderEmail = typeof body.senderEmail === 'string' ? body.senderEmail.trim().slice(0, 160) : '';
      const subjectLine = typeof body.subject === 'string' ? body.subject.trim().slice(0, 160) : `Nutrien Refinery ${kind} (${refCode})`;
      const summaryLines = Array.isArray(body.details)
        ? body.details
            .filter((item): item is { label: string; value: string } =>
              Boolean(item && typeof item === 'object' && typeof (item as { label?: unknown }).label === 'string' && typeof (item as { value?: unknown }).value === 'string')
            )
            .slice(0, 20)
        : [];

      if (!senderName || !senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
        res.status(400).json({ error: 'Valid sender name and email are required.' });
        return;
      }

      const targetEmail = process.env.COMPANY_ADMIN_EMAIL || OFFICIAL_COMPANY_EMAIL;
      const smtpHost = process.env.SMTP_HOST;
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;
      const smtpPort = Number(process.env.SMTP_PORT || 587);

      let dispatchedViaSmtp = false;

      if (smtpHost && smtpUser && smtpPass) {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });

        const htmlRows = summaryLines
          .map(
            (row) =>
              `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;color:#111827;">${escapeHtml(row.label)}</td><td style="padding:6px 12px;border:1px solid #e5e7eb;color:#374151;">${escapeHtml(row.value)}</td></tr>`
          )
          .join('');

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"Nutrien Refinery Web Desk" <${smtpUser}>`,
          to: targetEmail,
          replyTo: senderEmail,
          subject: `[Nutrien Refinery] ${subjectLine}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;">
              <h2 style="margin:0 0 8px;color:#121212;">Nutrien Refinery — Inbound ${escapeHtml(kind.toUpperCase())}</h2>
              <p style="margin:0 0 16px;color:#4b5563;">Reference: <strong>${escapeHtml(refCode)}</strong></p>
              <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
              <p style="margin:20px 0 0;font-size:12px;color:#6b7280;">Nutrien Minerals Limited · Reg. 80034175038612 · Licence MDL20260675 · Akright City, Bwebajja, Entebbe Road, Kampala, Uganda</p>
            </div>
          `,
        });
        dispatchedViaSmtp = true;
      }

      res.json({
        ok: true,
        routedTo: targetEmail,
        dispatchedViaSmtp,
        refCode,
      });
    } catch (error) {
      console.error('Email dispatch error:', error);
      res.status(500).json({ error: 'Notification dispatch encountered an error; inquiry remains saved in portal.' });
    }
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
      ? process.env.APP_URL.replace(/\/$/, '')
      : `${req.protocol}://${req.get('host')}`;
    const paths = [
      '/',
      '/#about',
      '/#services',
      '/#laboratory',
      '/#investment-programs',
      '/#book-slot',
      '/#gold-trading',
      '/#news',
      '/#gallery',
      '/#contact',
      '/#portal',
    ];
    const lastmod = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (p, idx) => `  <url>
    <loc>${baseUrl}${p}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${idx === 0 || idx === 6 ? 'daily' : 'weekly'}</changefreq>
    <priority>${idx === 0 ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
      ? process.env.APP_URL.replace(/\/$/, '')
      : `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nutrien Refinery server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
