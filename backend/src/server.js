import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';
import { nanoid } from 'nanoid';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const dataDir = path.join(__dirname, '..', 'data');
const frontendDist = path.join(__dirname, '..', '..', 'frontend', 'dist');

const storeMap = {
  contact: path.join(dataDir, 'contact-inquiries.json'),
  service: path.join(dataDir, 'service-bookings.json'),
  product: path.join(dataDir, 'product-inquiries.json')
};

const app = express();
const PORT = process.env.PORT || 5000;
const leadRecipient = process.env.LEAD_TO_EMAIL || 'sales.umiyajigears@gmail.com';
const publicFormOrigin = process.env.PUBLIC_FORM_ORIGIN || 'https://umiyajigear.in';
const defaultOrigins = [
  'https://umiyajigear.in',
  'https://www.umiyajigear.in',
  'http://localhost:5173',
  'http://localhost:5174'
];
const envOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = Array.from(new Set([...defaultOrigins, ...envOrigins]));

app.use('/api', cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

async function readJson(filePath) {
  const content = await readFile(filePath, 'utf8');
  return JSON.parse(content);
}

async function appendRecord(type, payload) {
  const filePath = storeMap[type];
  const records = await readJson(filePath);
  const record = {
    id: nanoid(),
    createdAt: new Date().toISOString(),
    name: payload.name?.trim(),
    phone: payload.phone?.trim(),
    email: payload.email?.trim() || '',
    company: payload.company?.trim() || '',
    subject: payload.subject?.trim(),
    message: payload.message?.trim(),
    sourceType: payload.type || type,
    location: payload.location?.trim() || '',
    gearboxType: payload.gearboxType?.trim() || '',
    urgency: payload.urgency?.trim() || '',
    photoName: payload.photoName?.trim() || ''
  };

  records.push(record);
  await writeFile(filePath, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
  return record;
}

function assertSmtpConfig() {
  const missing = ['SMTP_USER', 'SMTP_PASS'].filter((key) => !process.env[key]);
  if (missing.length) {
    const error = new Error(`Lead email not sent: missing ${missing.join(', ')}`);
    error.statusCode = 503;
    throw error;
  }
}

function createMailer() {
  assertSmtpConfig();

  return nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatLeadEmail(type, record) {
  const label = type === 'service' ? 'Service Booking' : type === 'product' ? 'Product Inquiry' : 'Contact Inquiry';
  const rows = [
    ['Lead Type', label],
    ['Name', record.name],
    ['Phone', record.phone],
    ['Email', record.email],
    ['Company', record.company],
    ['Location', record.location],
    ['Subject', record.subject],
    ['Gearbox Type', record.gearboxType],
    ['Urgency', record.urgency],
    ['Message', record.message],
    ['Created At', record.createdAt],
    ['Lead ID', record.id]
  ].filter(([, value]) => value);

  const text = rows.map(([key, value]) => `${key}: ${value}`).join('\n');
  const htmlRows = rows
    .map(([key, value]) => `<tr><td style="padding:8px 12px;border:1px solid #d9e4e8;font-weight:700;color:#252b8b;">${escapeHtml(key)}</td><td style="padding:8px 12px;border:1px solid #d9e4e8;">${escapeHtml(value).replaceAll('\n', '<br>')}</td></tr>`)
    .join('');

  return {
    subject: `New ${label} - ${record.name || record.phone}`,
    text,
    html: `<div style="font-family:Arial,sans-serif;color:#25333f;"><h2 style="color:#252b8b;">New Website Lead</h2><table style="border-collapse:collapse;width:100%;max-width:720px;">${htmlRows}</table></div>`
  };
}

async function sendViaFormSubmit(type, record) {
  if (process.env.FORMSUBMIT_FALLBACK === 'false') return false;

  const label = type === 'service' ? 'Service Booking' : type === 'product' ? 'Product Inquiry' : 'Contact Inquiry';
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(leadRecipient)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: publicFormOrigin,
      Referer: `${publicFormOrigin}/contact`
    },
    body: JSON.stringify({
      _captcha: 'false',
      _template: 'table',
      _subject: `New ${label} - ${record.name || record.phone}`,
      leadType: label,
      name: record.name,
      phone: record.phone,
      email: record.email,
      company: record.company,
      location: record.location,
      subject: record.subject,
      gearboxType: record.gearboxType,
      urgency: record.urgency,
      message: record.message,
      createdAt: record.createdAt,
      leadId: record.id
    })
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    const error = new Error(result.message || 'FormSubmit fallback failed');
    error.statusCode = 502;
    throw error;
  }

  return true;
}

async function notifyLead(type, record) {
  const email = formatLeadEmail(type, record);
  try {
    const mailer = createMailer();
    await mailer.sendMail({
      from: `"Umiyaji Gear Chakkar Website" <${process.env.SMTP_USER}>`,
      to: leadRecipient,
      replyTo: record.email || undefined,
      ...email
    });
  } catch (error) {
    console.warn(`Primary SMTP failed: ${error.message}`);
    const fallbackSent = await sendViaFormSubmit(type, record);
    if (fallbackSent) return true;
    error.statusCode = 502;
    throw error;
  }
  return true;
}

function validateInquiry(req, res, next) {
  const required = ['name', 'phone', 'subject', 'message'];
  const missing = required.filter((field) => !req.body[field]?.trim());

  if (missing.length) {
    return res.status(400).json({ message: 'Missing required fields', fields: missing });
  }

  return next();
}

function validateServiceBooking(req, res, next) {
  const required = ['name', 'phone', 'location', 'gearboxType', 'message'];
  const missing = required.filter((field) => !req.body[field]?.trim());

  if (missing.length) {
    return res.status(400).json({ message: 'Missing required fields', fields: missing });
  }

  req.body.subject = req.body.subject || `Service Booking - ${req.body.gearboxType}`;
  return next();
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Umiyaji Gear Chakkar API' });
});

app.post('/api/contact', validateInquiry, async (req, res, next) => {
  try {
    const record = await appendRecord('contact', req.body);
    const emailSent = await notifyLead('contact', record);
    res.status(201).json({ success: true, message: 'Contact inquiry saved', emailSent, inquiry: record });
  } catch (error) {
    next(error);
  }
});

app.post('/api/service-booking', validateServiceBooking, async (req, res, next) => {
  try {
    const record = await appendRecord('service', req.body);
    const emailSent = await notifyLead('service', record);
    res.status(201).json({ success: true, message: 'Service booking saved', emailSent, inquiry: record });
  } catch (error) {
    next(error);
  }
});

app.post('/api/product-inquiry', validateInquiry, async (req, res, next) => {
  try {
    const record = await appendRecord('product', req.body);
    const emailSent = await notifyLead('product', record);
    res.status(201).json({ success: true, message: 'Product inquiry saved', emailSent, inquiry: record });
  } catch (error) {
    next(error);
  }
});

app.post('/api/service-bookings', validateServiceBooking, async (req, res, next) => {
  try {
    const record = await appendRecord('service', req.body);
    const emailSent = await notifyLead('service', record);
    res.status(201).json({ success: true, message: 'Service booking saved', emailSent, inquiry: record });
  } catch (error) {
    next(error);
  }
});

app.post('/api/product-inquiries', validateInquiry, async (req, res, next) => {
  try {
    const record = await appendRecord('product', req.body);
    const emailSent = await notifyLead('product', record);
    res.status(201).json({ success: true, message: 'Product inquiry saved', emailSent, inquiry: record });
  } catch (error) {
    next(error);
  }
});

app.use(express.static(frontendDist, {
  maxAge: '1y',
  immutable: true,
  setHeaders(res, filePath) {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    }
  }
}));

app.get(/^\/(?!api\/).*/, (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.sendFile(path.join(frontendDist, 'index.html'));
});

app.use((req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

app.use((error, req, res, next) => {
  console.error(error);
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    message: statusCode === 503
      ? 'Lead saved, but email delivery is not configured.'
      : statusCode === 502
        ? 'Lead saved, but email delivery failed.'
        : 'Server error'
  });
});

app.listen(PORT, () => {
  console.log(`Umiyaji Gear Chakkar API running on http://localhost:${PORT}`);
});
