import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send } from 'lucide-react';
import { ChinarDivider } from '../components/ChinarOrnament';
import { DualWhatsAppButtons } from '../components/DualWhatsAppButtons';
import { LuxuryGiftShowcase } from '../components/LuxuryGiftShowcase';
import { PageHero } from '../components/PageHero';
import { SEOHead } from '../components/SEOHead';
import { MEDIA_ASSETS } from '../config/media';
import { buildGiftEmailPayload } from '../utils/email';
import { buildGiftWhatsAppMessage } from '../utils/whatsapp';

export const GiftCollectionPage: React.FC = () => {
  const packagingLayers = [
    {
      step: '01',
      title: 'Royal Burgundy Rigid Box',
      detail:
        'Structured linen-wrapped keepsake box finished in our deep Kashmiri burgundy (#581D2B) tone with lasting weight in hand.',
    },
    {
      step: '02',
      title: 'Antique Gold Foil & Chinar Crest',
      detail:
        'Delicate botanical borders inspired by Chinar foliage and saffron crocus blossoms stamped in muted antique gold.',
    },
    {
      step: '03',
      title: 'Tailored Ivory Suede & Crystal Vessel',
      detail:
        'Custom-molded warm ivory insert cradling a clear glass saffron jar, accompanied by a miniature brass dosing spoon.',
    },
    {
      step: '04',
      title: 'Satin Ribbon & Boutique Carry Bag',
      detail:
        'Every presentation closes with a satin burgundy ribbon and optional structured ivory gift bag with braided gold cords.',
    },
  ];

  const conciergeMessage = buildGiftWhatsAppMessage('Bespoke Bulk & Luxury Gifting');
  const conciergeEmail = buildGiftEmailPayload('Bespoke Bulk & Luxury Gifting');

  return (
    <>
      <SEOHead
        title="Luxury Gift Collection — KONG POSH | A Precious Gift from Kashmir"
        description="Royal burgundy and antique gold saffron gift boxes for weddings, festivals, corporate gifting, and special occasions."
      />

      <PageHero
        eyebrow="Bespoke Presentation"
        title="A Precious Gift from Kashmir."
        subtitle="Burgundy rigid boxes, antique gold foil branding, ivory inserts, crystal saffron jars, and satin ribbons curated for meaningful occasions."
        imageSrc={MEDIA_ASSETS.giftCollectionOccasions}
        imageAlt="KONG POSH burgundy and antique gold saffron gift boxes, ivory boutique carry bag, and crystal saffron jars"
      />

      <LuxuryGiftShowcase expanded />

      {/* Packaging Craft Breakdown */}
      <section className="bg-[#F8F3E9] py-20 text-[#29251F] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#A97E24]">
              Packaging Architecture
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl sm:text-4xl lg:text-5xl">
              Crafted Outside and Within
            </h2>
            <ChinarDivider tone="gold" className="mt-5" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packagingLayers.map((layer) => (
              <div
                key={layer.step}
                className="rounded-2xl border border-[#C99A35]/30 bg-[#F1E9DA] p-6"
              >
                <span className="font-[var(--font-display)] text-2xl text-[#A97E24]">
                  {layer.step}
                </span>
                <h3 className="mt-3 font-[var(--font-serif)] text-2xl text-[#581D2B]">
                  {layer.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#544D44]">{layer.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-[#C99A35]/40 bg-[#29251F] p-8 text-center text-[#F8F3E9] sm:p-12">
            <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#DFB963]">
              Wedding & Corporate Concierge
            </p>
            <h3 className="mt-3 font-[var(--font-serif)] text-3xl sm:text-4xl">
              Planning a Bulk or Custom Gifting Order?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#F8F3E9]/80 sm:text-base">
              Share your guest count, occasion date, and preferred saffron weights. Our Kashmir
              concierge coordinates custom quantities, gift notes, and scheduled dispatch.
            </p>
            <div className="mx-auto mt-7 max-w-2xl space-y-4">
              <DualWhatsAppButtons
                message={conciergeMessage}
                labelPrefix="Chat on WhatsApp"
                modalTitle="Gift Concierge on WhatsApp"
                emailHref={conciergeEmail.href}
                variant="gold"
              />
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact?product=Bespoke%20Bulk%20%2F%20Wedding%20Order#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F8F3E9]/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition hover:border-[#DFB963] hover:text-[#DFB963]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Gifting Enquiry
                </Link>
                <a
                  href={conciergeEmail.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFB963]/45 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#DFB963] transition hover:bg-[#DFB963] hover:text-[#29251F]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Enquire by Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
