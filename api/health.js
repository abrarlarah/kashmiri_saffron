import { isEmailTransportConfigured } from '../server/emailMailer.mjs';

export default function handler(_req, res) {
  res.status(200).json({
    ok: true,
    service: 'kong-posh-enquiry-api',
    runtime: 'vercel-serverless',
    emailConfigured: isEmailTransportConfigured(),
    timestamp: new Date().toISOString(),
  });
}
