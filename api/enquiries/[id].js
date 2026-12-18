import { findEnquiryById } from '../../server/enquiryService.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    const idParam = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
    const record = await findEnquiryById(idParam);
    if (!record) {
      return res.status(404).json({ ok: false, error: 'Enquiry reference not found.' });
    }
    return res.status(200).json({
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
}
