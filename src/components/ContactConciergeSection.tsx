import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { EnquiryForm } from './EnquiryForm';
import { SectionHeading } from './SectionHeading';
import { WhatsAppSign } from './WhatsAppSign';
import type { CartLineItem } from '../utils/whatsapp';

interface ContactConciergeSectionProps {
  defaultProduct?: string;
  defaultQuantity?: string;
  defaultMessage?: string;
  cartSnapshot?: CartLineItem[];
  compact?: boolean;
}

export const ContactConciergeSection: React.FC<ContactConciergeSectionProps> = ({
  defaultProduct,
  defaultQuantity,
  defaultMessage,
  cartSnapshot,
  compact = false,
}) => {
  const whatsappPrimary = buildWhatsAppUrl(buildGeneralWhatsAppMessage(), 'primary');
  const whatsappSecondary = buildWhatsAppUrl(buildGeneralWhatsAppMessage(), 'secondary');

  return (
    <section
      id="enquiry-form"
      className="relative bg-[#F8F3E9] py-20 text-[#29251F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Direct Concierge & Enquiries"
          title="Order with Personal Care"
          subtitle="Reach us directly on WhatsApp or phone for immediate orders, or send an enquiry below for bespoke gifting and curated quantities."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#C99A35]/30 bg-[#581D2B] p-7 text-[#F8F3E9] shadow-xl">
              <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#DFB963]">
                Kashmir Ordering Desk
              </p>
              <h3 className="mt-2 font-[var(--font-serif)] text-3xl text-[#F8F3E9]">
                {BUSINESS_CONFIG.brandName}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#F8F3E9]/75">
                {BUSINESS_CONFIG.brandDescriptor}
              </p>

              <div className="mt-7 space-y-5 border-t border-[#C99A35]/25 pt-6 text-sm">
                {/* Primary Number */}
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFB963]">
                      {BUSINESS_CONFIG.phones.primary.label}
                    </p>
                    <a
                      href={BUSINESS_CONFIG.phones.primary.telHref}
                      className="mt-0.5 block font-[var(--font-serif)] text-xl text-[#F8F3E9] hover:text-[#DFB963]"
                    >
                      {BUSINESS_CONFIG.phones.primary.display}
                    </a>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={BUSINESS_CONFIG.phones.primary.telHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F3E9]/30 px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] hover:border-[#DFB963] hover:text-[#DFB963]"
                      >
                        <Phone className="h-3 w-3" />
                        Call Now
                      </a>
                      <a
                        href={whatsappPrimary}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#263D32] px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] text-[#F8F3E9] hover:bg-[#C99A35] hover:text-[#29251F]"
                      >
                        <WhatsAppSign className="h-3 w-3 text-[#25D366]" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Secondary Number */}
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFB963]">
                      {BUSINESS_CONFIG.phones.secondary.label}
                    </p>
                    <a
                      href={BUSINESS_CONFIG.phones.secondary.telHref}
                      className="mt-0.5 block font-[var(--font-serif)] text-xl text-[#F8F3E9] hover:text-[#DFB963]"
                    >
                      {BUSINESS_CONFIG.phones.secondary.display}
                    </a>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={BUSINESS_CONFIG.phones.secondary.telHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F3E9]/30 px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] hover:border-[#DFB963] hover:text-[#DFB963]"
                      >
                        <Phone className="h-3 w-3" />
                        Call Now
                      </a>
                      <a
                        href={whatsappSecondary}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#263D32] px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] text-[#F8F3E9] hover:bg-[#C99A35] hover:text-[#29251F]"
                      >
                        <WhatsAppSign className="h-3 w-3 text-[#25D366]" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email & Location */}
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFB963]">
                      Email Concierge
                    </p>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.email}`}
                      className="mt-0.5 block break-all text-[#F8F3E9]/90 hover:text-[#DFB963]"
                    >
                      {BUSINESS_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFB963]">
                      House Location
                    </p>
                    <p className="mt-0.5 text-[#F8F3E9]/90">
                      {BUSINESS_CONFIG.location.fullAddress}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F8F3E9]/65">
                      {BUSINESS_CONFIG.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="mt-6 flex items-center gap-3 border-t border-[#C99A35]/25 pt-5">
                <a
                  href={BUSINESS_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C99A35]/40 px-4 py-2 text-xs text-[#F8F3E9] transition hover:bg-[#C99A35] hover:text-[#29251F]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={BUSINESS_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C99A35]/40 px-4 py-2 text-xs text-[#F8F3E9] transition hover:bg-[#C99A35] hover:text-[#29251F]"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultProduct={defaultProduct}
              defaultQuantity={defaultQuantity}
              defaultMessage={defaultMessage}
              cartSnapshot={cartSnapshot}
              compact={compact}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
