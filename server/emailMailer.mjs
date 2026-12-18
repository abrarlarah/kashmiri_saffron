import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getEmailConfig() {
  const smtpUser = (process.env.SMTP_USER || process.env.GMAIL_USER || 'kongposhwork@gmail.com').trim();
  const smtpPass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').trim();
  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const toEmail = (process.env.ENQUIRY_TO_EMAIL || smtpUser).trim();

  return {
    smtpUser,
    smtpPass,
    smtpHost,
    smtpPort,
    toEmail,
    configured: Boolean(smtpUser && smtpPass && toEmail),
  };
}

export function isEmailTransportConfigured() {
  return getEmailConfig().configured;
}

export async function sendEnquiryEmails(record) {
  const cfg = getEmailConfig();
  if (!cfg.configured) {
    return { sent: false, reason: 'SMTP_PASS is not configured' };
  }

  const transporter = nodemailer.createTransport({
    host: cfg.smtpHost,
    port: cfg.smtpPort,
    secure: cfg.smtpPort === 465,
    auth: {
      user: cfg.smtpUser,
      pass: cfg.smtpPass,
    },
  });

  const cartRowsHtml = Array.isArray(record.cartItems) && record.cartItems.length > 0
    ? `
      <div style="margin-top:20px;padding:16px;background:#F1E9DA;border-radius:10px;border:1px solid #DFB963;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#A97E24;">Selected Cart Items</p>
        <ul style="margin:0;padding-left:18px;color:#29251F;font-size:14px;line-height:1.6;">
          ${record.cartItems
            .map(
              (item) =>
                `<li>${escapeHtml(item.name)} (${escapeHtml(item.weight)}, SKU ${escapeHtml(item.sku)}) &times; ${escapeHtml(item.quantity)}</li>`,
            )
            .join('')}
        </ul>
      </div>
    `
    : '';

  const ownerHtml = `
    <div style="font-family:Georgia,serif;background:#F8F3E9;padding:28px;color:#29251F;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #C99A35;border-radius:14px;overflow:hidden;">
        <div style="background:#581D2B;padding:24px 28px;color:#F8F3E9;">
          <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#DFB963;">KONG POSH · The Saffron House of Kashmir</p>
          <h1 style="margin:8px 0 0;font-size:24px;font-weight:normal;">New Order Enquiry · ${escapeHtml(record.id)}</h1>
        </div>
        <div style="padding:24px 28px;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;font-size:14px;line-height:1.6;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:6px 0;color:#544D44;width:150px;"><strong>Reference ID</strong></td><td style="padding:6px 0;color:#581D2B;font-family:monospace;font-weight:600;">${escapeHtml(record.id)}</td></tr>
            <tr><td style="padding:6px 0;color:#544D44;"><strong>Customer Name</strong></td><td style="padding:6px 0;">${escapeHtml(record.name)}</td></tr>
            <tr><td style="padding:6px 0;color:#544D44;"><strong>Phone / WhatsApp</strong></td><td style="padding:6px 0;">${escapeHtml(record.phone)}</td></tr>
            <tr><td style="padding:6px 0;color:#544D44;"><strong>Email</strong></td><td style="padding:6px 0;">${escapeHtml(record.email || 'Not provided')}</td></tr>
            <tr><td style="padding:6px 0;color:#544D44;"><strong>Product</strong></td><td style="padding:6px 0;font-weight:600;">${escapeHtml(record.product)}</td></tr>
            <tr><td style="padding:6px 0;color:#544D44;"><strong>Quantity</strong></td><td style="padding:6px 0;">${escapeHtml(record.quantity)}</td></tr>
          </table>
          <div style="margin-top:18px;padding:16px;background:#F8F3E9;border-radius:10px;border-left:3px solid #581D2B;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#A97E24;">Customer Message</p>
            <p style="margin:0;white-space:pre-line;">${escapeHtml(record.message)}</p>
          </div>
          ${cartRowsHtml}
          <p style="margin-top:20px;font-size:12px;color:#544D44;">Submitted at ${escapeHtml(record.submittedAt)}</p>
        </div>
      </div>
    </div>
  `;

  const ownerText = [
    `KONG POSH — New Order Enquiry (${record.id})`,
    `Name: ${record.name}`,
    `Phone / WhatsApp: ${record.phone}`,
    `Email: ${record.email || 'Not provided'}`,
    `Product: ${record.product}`,
    `Quantity: ${record.quantity}`,
    `Message: ${record.message}`,
    `Submitted At: ${record.submittedAt}`,
  ].join('\n');

  await transporter.sendMail({
    from: `"KONG POSH Website" <${cfg.smtpUser}>`,
    to: cfg.toEmail,
    replyTo: record.email || undefined,
    subject: `[KONG POSH ${record.id}] Order Enquiry: ${record.product} (${record.quantity})`,
    text: ownerText,
    html: ownerHtml,
  });

  if (record.email) {
    try {
      await transporter.sendMail({
        from: `"KONG POSH — The Saffron House of Kashmir" <${cfg.smtpUser}>`,
        to: record.email,
        subject: `We received your KONG POSH enquiry (${record.id})`,
        text: [
          `Dear ${record.name},`,
          ``,
          `Thank you for contacting KONG POSH — The Saffron House of Kashmir.`,
          `We have received your enquiry (${record.id}) for ${record.product} (${record.quantity}).`,
          ``,
          `Our concierge desk will reach out shortly. For immediate assistance, you can also reach us at:`,
          `• WhatsApp / Call: +91 78894 00477 or +91 70066 02895`,
          `• Email: ${cfg.toEmail}`,
          ``,
          `Warm regards,`,
          `KONG POSH — A Golden Treasure, Rooted in Kashmir.`,
        ].join('\n'),
        html: `
          <div style="font-family:Georgia,serif;background:#F8F3E9;padding:28px;color:#29251F;">
            <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #C99A35;border-radius:14px;overflow:hidden;">
              <div style="background:#581D2B;padding:24px 28px;color:#F8F3E9;">
                <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#DFB963;">KONG POSH · The Saffron House of Kashmir</p>
                <h1 style="margin:8px 0 0;font-size:22px;font-weight:normal;">Enquiry Confirmed · ${escapeHtml(record.id)}</h1>
              </div>
              <div style="padding:24px 28px;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;font-size:14px;line-height:1.65;">
                <p>Dear ${escapeHtml(record.name)},</p>
                <p>Thank you for reaching out to <strong>KONG POSH</strong>. Our Kashmir concierge has received your enquiry for <strong>${escapeHtml(record.product)}</strong> (${escapeHtml(record.quantity)}).</p>
                <p style="padding:14px;background:#F8F3E9;border-radius:10px;">
                  <strong>Reference ID:</strong> <span style="color:#581D2B;font-family:monospace;">${escapeHtml(record.id)}</span>
                </p>
                <p>For immediate orders or assistance, call or message us on WhatsApp at <strong>+91 78894 00477</strong> or <strong>+91 70066 02895</strong>, or reply directly to this email.</p>
                <p style="margin-top:24px;color:#581D2B;font-family:Georgia,serif;font-style:italic;">A Golden Treasure, Rooted in Kashmir.</p>
              </div>
            </div>
          </div>
        `,
      });
    } catch {
      // Customer confirmation failure should not fail a successfully delivered owner notification
    }
  }

  return { sent: true, to: cfg.toEmail };
}
