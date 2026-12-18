import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_CONFIG, PHONE_LINES } from '../config/business';
import { PRODUCTS } from '../config/products';
import { GIFT_OCCASIONS } from '../config/gifts';
import { buildMailtoUrl } from '../utils/email';
import { DualWhatsAppButtons } from './DualWhatsAppButtons';
import type { CartLineItem } from '../utils/whatsapp';

interface EnquiryFormProps {
  defaultProduct?: string;
  defaultQuantity?: string;
  defaultMessage?: string;
  cartSnapshot?: CartLineItem[];
  onSubmittedSuccess?: (referenceId: string) => void;
  compact?: boolean;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
}

interface SubmissionReceipt {
  id: string;
  submittedAt: string;
  product: string;
  quantity: string;
  emailSent?: boolean;
}

const PHONE_REGEX = /^[+\d][\d\s()-]{6,19}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultProduct = PRODUCTS[0]?.name ?? 'Premium Kashmiri Saffron — 1 Gram',
  defaultQuantity = '1 Unit',
  defaultMessage = '',
  cartSnapshot,
  onSubmittedSuccess,
  compact = false,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    product: defaultProduct,
    quantity: defaultQuantity,
    message: defaultMessage,
  });

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      product: defaultProduct || prev.product,
      quantity: defaultQuantity || prev.quantity,
      message: defaultMessage || prev.message,
    }));
  }, [defaultProduct, defaultQuantity, defaultMessage]);

  const productOptions = [
    ...PRODUCTS.map((p) => p.name),
    ...GIFT_OCCASIONS.map((g) => `Gift Collection — ${g.title}`),
    'Bespoke Bulk / Wedding Order',
    'General Heritage Enquiry',
  ];

  const validateClient = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || !PHONE_REGEX.test(form.phone.trim()) || digits.length < 7 || digits.length > 15) {
      errs.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (form.email.trim() && !EMAIL_REGEX.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address or leave blank.';
    }
    if (!form.product.trim()) {
      errs.product = 'Please choose a product or collection.';
    }
    if (!form.quantity.trim()) {
      errs.quantity = 'Please enter your desired quantity.';
    }
    if (form.message.trim().length < 5) {
      errs.message = 'Please share a brief note (at least 5 characters).';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateClient()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(BUSINESS_CONFIG.enquiry.endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          product: form.product,
          quantity: form.quantity.trim(),
          message: form.message.trim(),
          source: 'kong-posh-web',
          cartItems: cartSnapshot?.map((entry) => ({
            sku: entry.product.sku,
            name: entry.product.name,
            weight: entry.product.weight,
            quantity: entry.quantity,
            unitPrice: entry.product.price,
          })),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? await response.json()
        : null;

      if (!response.ok || !payload || payload.ok !== true || !payload.id) {
        if (payload?.details && typeof payload.details === 'object') {
          setFieldErrors(payload.details);
        }
        throw new Error(
          payload?.error ||
            'The enquiry server did not confirm receipt. Please try again or reach us directly on WhatsApp.',
        );
      }

      const confirmedReceipt: SubmissionReceipt = {
        id: payload.id,
        submittedAt: payload.submittedAt || new Date().toISOString(),
        product: form.product,
        quantity: form.quantity.trim(),
        emailSent: Boolean(payload.emailSent),
      };
      setReceipt(confirmedReceipt);
      onSubmittedSuccess?.(confirmedReceipt.id);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the enquiry endpoint right now. Please order directly via WhatsApp or phone.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fallbackWhatsAppMessage = [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    `Name: ${form.name || 'Guest'}`,
    `Phone: ${form.phone || 'Not specified'}`,
    form.email ? `Email: ${form.email}` : '',
    `Interested In: ${form.product}`,
    `Quantity: ${form.quantity}`,
    `Note: ${form.message || 'Please share pricing and availability.'}`,
  ]
    .filter(Boolean)
    .join('\n');

  if (receipt) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#C99A35]/40 bg-[#F8F3E9] p-6 sm:p-8 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#263D32] text-[#DFB963]">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A97E24]">
              Enquiry Registered
            </p>
            <h3 className="mt-1 font-[var(--font-serif)] text-2xl text-[#29251F]">
              Thank you — we have received your enquiry.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#544D44]">
              {receipt.emailSent
                ? `Your enquiry has been emailed to ${BUSINESS_CONFIG.email} regarding `
                : 'Our Kashmir concierge team has recorded your enquiry regarding '}
              <span className="font-medium text-[#29251F]">{receipt.product}</span> ({receipt.quantity}).
            </p>

            <div className="mt-5 rounded-xl border border-[#C99A35]/30 bg-[#F1E9DA] p-4">
              <div className="grid gap-3 text-xs sm:grid-cols-2">
                <div>
                  <span className="block uppercase tracking-[0.18em] text-[#544D44]">
                    Enquiry Reference
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-[#581D2B]">
                    {receipt.id}
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-[0.18em] text-[#544D44]">
                    Recorded At
                  </span>
                  <span className="mt-0.5 block font-medium text-[#29251F]">
                    {new Date(receipt.submittedAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <DualWhatsAppButtons
                message={`Hello ${BUSINESS_CONFIG.brandName}, following up on my website enquiry reference ${receipt.id} for ${receipt.product} (${receipt.quantity}).`}
                labelPrefix="Continue on WhatsApp"
                modalTitle="Continue on WhatsApp"
                variant="compact"
                layout="row"
              />
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildMailtoUrl(
                    `Follow-up on Enquiry ${receipt.id}`,
                    `Hello ${BUSINESS_CONFIG.brandName},\n\nFollowing up on my enquiry reference ${receipt.id} for ${receipt.product} (${receipt.quantity}).`,
                  )}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C99A35]/45 bg-white/80 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#29251F] transition hover:border-[#581D2B] hover:text-[#581D2B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A97E24]" />
                  Email {BUSINESS_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setForm((prev) => ({ ...prev, message: '' }));
                  }}
                  className="rounded-full border border-[#581D2B]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#581D2B] transition hover:border-[#581D2B] hover:bg-[#581D2B]/5"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-[#C99A35]/30 bg-[#F8F3E9] ${
        compact ? 'p-5 sm:p-7' : 'p-6 sm:p-9'
      } shadow-[0_14px_40px_rgba(41,37,31,0.06)]`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#544D44]"
          >
            Full Name <span className="text-[#581D2B]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.name)}
            className="mt-2 w-full rounded-lg border border-[#29251F]/15 bg-white/75 px-4 py-3 text-sm text-[#29251F] placeholder:text-[#544D44]/50 transition focus:border-[#581D2B] focus:bg-white focus:outline-none"
          />
          {fieldErrors.name && (
            <p role="alert" className="mt-1.5 text-xs text-[#581D2B]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#544D44]"
          >
            Phone / WhatsApp Number <span className="text-[#581D2B]">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(fieldErrors.phone)}
            className="mt-2 w-full rounded-lg border border-[#29251F]/15 bg-white/75 px-4 py-3 text-sm text-[#29251F] placeholder:text-[#544D44]/50 transition focus:border-[#581D2B] focus:bg-white focus:outline-none"
          />
          {fieldErrors.phone && (
            <p role="alert" className="mt-1.5 text-xs text-[#581D2B]">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        {/* Email (optional) */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-email"
            className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#544D44]"
          >
            Email Address <span className="text-[#544D44]/60">(Optional)</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            className="mt-2 w-full rounded-lg border border-[#29251F]/15 bg-white/75 px-4 py-3 text-sm text-[#29251F] placeholder:text-[#544D44]/50 transition focus:border-[#581D2B] focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p role="alert" className="mt-1.5 text-xs text-[#581D2B]">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Product Interested In */}
        <div>
          <label
            htmlFor="enquiry-product"
            className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#544D44]"
          >
            Product Interested In <span className="text-[#581D2B]">*</span>
          </label>
          <select
            id="enquiry-product"
            name="product"
            value={form.product}
            onChange={(e) => handleChange('product', e.target.value)}
            aria-invalid={Boolean(fieldErrors.product)}
            className="mt-2 w-full rounded-lg border border-[#29251F]/15 bg-white/75 px-4 py-3 text-sm text-[#29251F] transition focus:border-[#581D2B] focus:bg-white focus:outline-none"
          >
            {productOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.product && (
            <p role="alert" className="mt-1.5 text-xs text-[#581D2B]">
              {fieldErrors.product}
            </p>
          )}
        </div>

        {/* Quantity */}
        <div>
          <label
            htmlFor="enquiry-quantity"
            className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#544D44]"
          >
            Quantity <span className="text-[#581D2B]">*</span>
          </label>
          <input
            id="enquiry-quantity"
            name="quantity"
            type="text"
            required
            value={form.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
            placeholder="e.g., 2 jars, 15 gift boxes"
            aria-invalid={Boolean(fieldErrors.quantity)}
            className="mt-2 w-full rounded-lg border border-[#29251F]/15 bg-white/75 px-4 py-3 text-sm text-[#29251F] placeholder:text-[#544D44]/50 transition focus:border-[#581D2B] focus:bg-white focus:outline-none"
          />
          {fieldErrors.quantity && (
            <p role="alert" className="mt-1.5 text-xs text-[#581D2B]">
              {fieldErrors.quantity}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-message"
            className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#544D44]"
          >
            Message & Delivery Details <span className="text-[#581D2B]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={compact ? 3 : 4}
            required
            value={form.message}
            onChange={(e) => handleChange('message', e.target.value)}
            placeholder="Tell us about your order, city of delivery, or gifting occasion..."
            aria-invalid={Boolean(fieldErrors.message)}
            className="mt-2 w-full rounded-lg border border-[#29251F]/15 bg-white/75 px-4 py-3 text-sm text-[#29251F] placeholder:text-[#544D44]/50 transition focus:border-[#581D2B] focus:bg-white focus:outline-none"
          />
          {fieldErrors.message && (
            <p role="alert" className="mt-1.5 text-xs text-[#581D2B]">
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[#581D2B]/30 bg-[#581D2B]/8 p-4 text-sm text-[#581D2B]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-medium">{submitError}</p>
              <div className="mt-3 space-y-2.5">
                <DualWhatsAppButtons
                  message={fallbackWhatsAppMessage}
                  labelPrefix="Send via WhatsApp Instead"
                  modalTitle="Send Enquiry on WhatsApp"
                  variant="compact"
                  layout="row"
                />
                <div className="flex flex-wrap gap-2">
                  <a
                    href={buildMailtoUrl(
                      `KONG POSH Enquiry — ${form.product}`,
                      fallbackWhatsAppMessage,
                    )}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#581D2B]/35 bg-white px-4 py-1.5 text-xs font-medium text-[#581D2B]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#A97E24]" />
                    Send via Email ({BUSINESS_CONFIG.email})
                  </a>
                  {PHONE_LINES.map((line) => (
                    <a
                      key={line.rawDigits}
                      href={line.telHref}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#581D2B]/35 px-4 py-1.5 text-xs font-medium text-[#581D2B]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call {line.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:justify-between">
        <p className="text-xs text-[#544D44]">
          Emailed directly to {BUSINESS_CONFIG.email} · Zero automated spam
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#581D2B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition duration-300 hover:bg-[#3E121D] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-[#DFB963]" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5 text-[#DFB963]" />
              Submit Order Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
};
