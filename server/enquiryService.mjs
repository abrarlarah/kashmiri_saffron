import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { isEmailTransportConfigured, sendEnquiryEmails } from './emailMailer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'kong-posh-data')
  : path.resolve(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'enquiries.json');

const PHONE_REGEX = /^[+\d][\d\s()-]{6,19}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, '[]\n', 'utf8');
  }
}

export async function readEnquiries() {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function validateEnquiryPayload(payload) {
  const errors = {};
  const data = payload && typeof payload === 'object' ? payload : {};

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const product = typeof data.product === 'string' ? data.product.trim() : '';
  const quantity = typeof data.quantity === 'string' || typeof data.quantity === 'number'
    ? String(data.quantity).trim()
    : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  const source = typeof data.source === 'string' ? data.source.trim() : 'website';

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone || !PHONE_REGEX.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid contact phone or WhatsApp number.';
  }
  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }
  if (!product) {
    errors.product = 'Please select a product or enquiry category.';
  }
  if (!quantity) {
    errors.quantity = 'Please specify your desired quantity.';
  }
  if (message.length < 5) {
    errors.message = 'Please include a short note about your enquiry (at least 5 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      phone,
      email: email || null,
      product,
      quantity,
      message,
      source,
      cartItems: Array.isArray(data.cartItems) ? data.cartItems.slice(0, 25) : undefined,
    },
  };
}

export async function createEnquiry(payload) {
  const validation = validateEnquiryPayload(payload);
  if (!validation.valid) {
    const err = new Error('Enquiry validation failed.');
    err.statusCode = 400;
    err.details = validation.errors;
    throw err;
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const emailConfigured = isEmailTransportConfigured();

  // On Vercel serverless, require at least SMTP email or webhook so enquiries are never silently dropped
  if (process.env.VERCEL && !emailConfigured && !webhookUrl) {
    const err = new Error(
      'Email notifications are not yet configured on the server (SMTP_PASS missing). Please use WhatsApp or email kongposhwork@gmail.com directly below.',
    );
    err.statusCode = 503;
    throw err;
  }

  await ensureStore();
  const existing = await readEnquiries();

  const shortHex = crypto.randomBytes(3).toString('hex').toUpperCase();
  const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const id = `KP-${dateStamp}-${shortHex}`;

  const record = {
    id,
    status: 'received',
    submittedAt: new Date().toISOString(),
    ...validation.sanitized,
  };

  existing.unshift(record);
  await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2) + '\n', 'utf8');

  let emailSent = false;
  if (emailConfigured) {
    const emailResult = await sendEnquiryEmails(record);
    emailSent = Boolean(emailResult?.sent);
  }

  // Optional forwarding to external webhook (e.g. CRM / Slack / Formspree / custom backend)
  if (webhookUrl) {
    const forwardRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!forwardRes.ok) {
      throw new Error(`Webhook forwarding failed with status ${forwardRes.status}`);
    }
  }

  return { ...record, emailSent };
}

export async function findEnquiryById(id) {
  if (!id || typeof id !== 'string') return null;
  const normalized = id.trim().toUpperCase();
  const all = await readEnquiries();
  return all.find((item) => item.id === normalized) || null;
}
