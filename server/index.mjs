import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEnquiry, findEnquiryById } from './enquiryService.mjs';
import { isEmailTransportConfigured } from './emailMailer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createEnquiryRouter() {
  const router = express.Router();
  router.use(express.json({ limit: '64kb' }));

  router.get('/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'kong-posh-enquiry-api',
      emailConfigured: isEmailTransportConfigured(),
      timestamp: new Date().toISOString(),
    });
  });

  router.post('/enquiries', async (req, res) => {
    try {
      const record = await createEnquiry(req.body);
      res.status(201).json({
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
      const status = error && typeof error === 'object' && 'statusCode' in error ? error.statusCode : 500;
      const details = error && typeof error === 'object' && 'details' in error ? error.details : undefined;
      res.status(status).json({
        ok: false,
        error: error instanceof Error ? error.message : 'Unable to submit enquiry.',
        details,
      });
    }
  });

  router.get('/enquiries/:id', async (req, res) => {
    try {
      const record = await findEnquiryById(req.params.id);
      if (!record) {
        return res.status(404).json({ ok: false, error: 'Enquiry reference not found.' });
      }
      return res.json({
        ok: true,
        enquiry: {
          id: record.id,
          status: record.status,
          submittedAt: record.submittedAt,
          product: record.product,
          quantity: record.quantity,
        },
      });
    } catch {
      return res.status(500).json({ ok: false, error: 'Unable to look up enquiry.' });
    }
  });

  return router;
}

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectExecution) {
  const app = express();
  app.use(cors());
  app.use('/api', createEnquiryRouter());

  const distDir = path.resolve(__dirname, '..', 'dist');
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });

  const port = Number(process.env.PORT || 3001);
  app.listen(port, () => {
    console.log(`KONG POSH server listening on http://localhost:${port}`);
  });
}
