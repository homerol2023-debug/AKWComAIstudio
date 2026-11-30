import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, {type NextFunction, type Request, type Response} from 'express';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_SERVICES = new Set([
  'IT Infrastructure Solutions',
  'IT Hardware & Spares Supply',
  'Networking Solutions',
  'Cloud Solutions & Migration',
  'Cybersecurity Solutions',
  'Email Solutions & Migration',
  'Annual Maintenance Contracts (AMC)',
  'Managed IT Services & Helpdesk',
  'ERP & Business Applications',
  'CCTV Surveillance Solutions',
  'Conferencing Solutions',
  'Corporate IT Solutions',
  'General IT Consultation',
]);

interface EnquiryRecord {
  referenceId: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  submittedAt: string;
  forwardedToCrm: boolean;
}

const rateLimitStore = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+\d\s\-().]{10,24}$/.test(phone);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function persistEnquiryRecord(record: EnquiryRecord): void {
  const dataDir = path.resolve(process.cwd(), 'data');
  const filePath = path.resolve(dataDir, 'enquiries.jsonl');
  if (!filePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid enquiry storage path');
  }
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {recursive: true});
  }
  fs.appendFileSync(filePath, `${JSON.stringify(record)}\n`, {encoding: 'utf8'});
}

async function startServer(): Promise<void> {
  const app = express();

  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        error: 'Too many enquiries submitted recently. Please wait 15 minutes or call +91 11 4369 1785.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const honeypot = sanitizeString((body as Record<string, unknown>).website, 120);
    if (honeypot.length > 0) {
      res.status(400).json({
        success: false,
        error: 'Submission failed verification checks.',
      });
      return;
    }

    const formLoadedAt = Number((body as Record<string, unknown>).formLoadedAt);
    if (!Number.isFinite(formLoadedAt) || Date.now() - formLoadedAt < 1200) {
      res.status(400).json({
        success: false,
        error: 'Please review your enquiry details before submitting.',
      });
      return;
    }

    const fullName = sanitizeString((body as Record<string, unknown>).fullName, 100);
    const companyName = sanitizeString((body as Record<string, unknown>).companyName, 140);
    const businessEmail = sanitizeString((body as Record<string, unknown>).businessEmail, 160).toLowerCase();
    const phone = sanitizeString((body as Record<string, unknown>).phone, 24);
    const service = sanitizeString((body as Record<string, unknown>).service, 100);
    const location = sanitizeString((body as Record<string, unknown>).location, 120);
    const message = sanitizeString((body as Record<string, unknown>).message, 2000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (companyName.length < 2) {
      fieldErrors.companyName = 'Please enter your company or organisation name.';
    }
    if (!isValidEmail(businessEmail)) {
      fieldErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select a valid service from the list.';
    }
    if (location.length < 2) {
      fieldErrors.location = 'Please specify your city or office location.';
    }
    if (message.length < 15) {
      fieldErrors.message = 'Please provide brief details about your IT requirements (at least 15 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        success: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const year = new Date().getFullYear();
    const token = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `AKW-${year}-${token}`;
    const submittedAt = new Date().toISOString();

    let forwardedToCrm = false;
    const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const crmResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            referenceId,
            fullName,
            companyName,
            businessEmail,
            phone,
            service,
            location,
            message,
            submittedAt,
            source: 'akwcomputers.com',
          }),
          signal: AbortSignal.timeout(5000),
        });
        forwardedToCrm = crmResponse.ok;
      } catch {
        forwardedToCrm = false;
      }
    }

    const record: EnquiryRecord = {
      referenceId,
      fullName,
      companyName,
      businessEmail,
      phone,
      service,
      location,
      message,
      submittedAt,
      forwardedToCrm,
    };

    try {
      persistEnquiryRecord(record);
    } catch {
      res.status(500).json({
        success: false,
        error: 'Unable to record your enquiry right now. Please call +91 11 4369 1785 directly.',
      });
      return;
    }

    res.status(201).json({
      success: true,
      referenceId,
      submittedAt,
      message: `Thank you, ${fullName}. Your consultation enquiry (${referenceId}) has been logged for our technical team.`,
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AKW Computers server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
