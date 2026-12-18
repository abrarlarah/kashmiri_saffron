import { createEnquiry } from '../server/enquiryService.mjs';

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    const body = await readJsonBody(req);
    const record = await createEnquiry(body);
    return res.status(201).json({
      ok: true,
      id: record.id,
      status: record.status,
      emailSent: Boolean(record.emailSent),
      submittedAt: record.submittedAt,
      message: record.emailSent
        ? 'Your enquiry has been emailed to KONG POSH.'
        : 'Your enquiry has been received by KONG POSH.',
    });
  } catch (error) {
    const status =
      error && typeof error === 'object' && 'statusCode' in error ? error.statusCode : 500;
    const details =
      error && typeof error === 'object' && 'details' in error ? error.details : undefined;
    return res.status(status).json({
      ok: false,
      error: error instanceof Error ? error.message : 'Unable to submit enquiry.',
      details,
    });
  }
}
