import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gift, Mail, Send } from 'lucide-react';
import { GIFT_OCCASIONS } from '../config/gifts';
import { MEDIA_ASSETS } from '../config/media';
import { PRODUCTS, formatPrice, getDiscountInfo } from '../config/products';
import { buildGiftEmailPayload } from '../utils/email';
import { buildGiftWhatsAppMessage } from '../utils/whatsapp';
import { MughalCornerFiligree } from './ChinarOrnament';
import { DualWhatsAppButtons } from './DualWhatsAppButtons';
import { SectionHeading } from './SectionHeading';

export const LuxuryGiftShowcase: React.FC<{ expanded?: boolean }> = ({ expanded = false }) => {
  const [selectedOccasionId, setSelectedOccasionId] = useState(GIFT_OCCASIONS[0].id);
  const activeOccasion =
    GIFT_OCCASIONS.find((item) => item.id === selectedOccasionId) || GIFT_OCCASIONS[0];
  const giftProduct = PRODUCTS.find((p) => p.id === 'kp-gift-box');
  const giftDiscount = giftProduct ? getDiscountInfo(giftProduct) : null;

  const giftMessage = buildGiftWhatsAppMessage(activeOccasion.title);
  const giftEmail = buildGiftEmailPayload(activeOccasion.title);

  return (
    <section
      id="gift-collection"
      className="relative overflow-hidden bg-[#581D2B] py-20 text-[#F8F3E9] sm:py-28"
    >
      <div className="kashmiri-lattice pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Luxury Gift Collection"
          title="A Precious Gift from Kashmir."
          subtitle="Royal burgundy rigid boxes stamped in antique gold foil, lined with tailored ivory suede, satin ribbons, and Chinar-inspired ornament—made for life’s defining gestures."
          tone="light"
        />

        {/* Editorial Visual Split */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="grid gap-5 sm:grid-cols-12 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#C99A35]/40 bg-[#3E121D] sm:col-span-7">
              <img
                src={MEDIA_ASSETS.giftBoxLuxury}
                alt="KONG POSH royal burgundy rigid saffron gift box with ivory suede interior and antique gold foil Chinar border"
                loading="lazy"
                className="aspect-[3/4] h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-5 sm:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#C99A35]/35 bg-[#3E121D]">
                <img
                  src={MEDIA_ASSETS.giftCollectionOccasions}
                  alt="Luxury Kashmiri saffron gifting collection with burgundy boxes, ivory bag, and autumn Chinar leaves"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="relative rounded-2xl border border-[#C99A35]/35 bg-[#3E121D]/85 p-5">
                <div className="pointer-events-none absolute right-2 top-2">
                  <MughalCornerFiligree position="tr" />
                </div>
                <div className="flex items-center gap-2 text-[#DFB963]">
                  <Gift className="h-4 w-4" />
                  <span className="text-[10px] uppercase tracking-[0.24em]">
                    Bespoke Craft
                  </span>
                </div>
                <p className="mt-2 font-[var(--font-serif)] text-xl text-[#F8F3E9]">
                  {giftProduct ? giftProduct.name : 'KONG POSH Luxury Gift Box'}
                </p>
                {giftProduct && (
                  <div className="mt-1 flex flex-wrap items-baseline gap-2 text-sm">
                    <span className="text-[#DFB963]">
                      {giftProduct.weight} · {formatPrice(giftProduct.price)}
                    </span>
                    {giftDiscount?.hasDiscount && giftDiscount.originalPrice && (
                      <>
                        <span className="text-xs text-[#F8F3E9]/55 line-through">
                          {formatPrice(giftDiscount.originalPrice)}
                        </span>
                        <span className="rounded-full bg-[#C99A35]/20 px-2 py-0.5 text-[10px] font-medium text-[#DFB963]">
                          {giftDiscount.savingsPercent}% Off
                        </span>
                      </>
                    )}
                  </div>
                )}
                <Link
                  to={giftProduct ? `/saffron/${giftProduct.slug}` : '/our-saffron'}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F3E9] underline decoration-[#C99A35] underline-offset-4 hover:text-[#DFB963]"
                >
                  Inspect Gift Box Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Occasion Interactive Selector */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3">
              {GIFT_OCCASIONS.map((occasion) => {
                const active = occasion.id === activeOccasion.id;
                return (
                  <button
                    key={occasion.id}
                    type="button"
                    onClick={() => setSelectedOccasionId(occasion.id)}
                    className={`rounded-xl border px-4 py-3.5 text-left transition-all duration-300 ${
                      active
                        ? 'border-[#DFB963] bg-[#F8F3E9] text-[#29251F] shadow-lg'
                        : 'border-[#C99A35]/30 bg-[#3E121D]/60 text-[#F8F3E9] hover:border-[#DFB963]/70'
                    }`}
                  >
                    <span
                      className={`block text-[9.5px] uppercase tracking-[0.22em] ${
                        active ? 'text-[#581D2B]' : 'text-[#DFB963]'
                      }`}
                    >
                      {occasion.tag}
                    </span>
                    <span className="mt-1 block font-[var(--font-serif)] text-lg leading-snug">
                      {occasion.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative mt-5 rounded-2xl border border-[#C99A35]/35 bg-[#3E121D]/90 p-6 sm:p-8">
              <div className="pointer-events-none absolute left-2 top-2">
                <MughalCornerFiligree position="tl" />
              </div>
              <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#DFB963]">
                {activeOccasion.recommendedWeight}
              </p>
              <h3 className="mt-2 font-[var(--font-serif)] text-3xl text-[#F8F3E9]">
                {activeOccasion.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F3E9]/85 sm:text-base">
                {activeOccasion.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#C99A35]/20 pt-4 text-sm text-[#F8F3E9]/80">
                {activeOccasion.presentationDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFB963]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 space-y-3">
                <DualWhatsAppButtons
                  message={giftMessage}
                  labelPrefix="Order Gift on WhatsApp"
                  modalTitle={`Gift Enquiry · ${activeOccasion.title}`}
                  emailHref={giftEmail.href}
                  variant="gold"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Link
                    to={`/contact?product=${encodeURIComponent(`Gift Collection — ${activeOccasion.title}`)}#enquiry-form`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F8F3E9]/35 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F3E9] transition hover:border-[#DFB963] hover:text-[#DFB963]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Request Gift Quote
                  </Link>
                  <a
                    href={giftEmail.href}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DFB963]/45 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#DFB963] transition hover:bg-[#DFB963] hover:text-[#29251F]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Enquire by Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!expanded && (
          <div className="mt-12 text-center">
            <Link
              to="/gift-collection"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFB963]/55 px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#DFB963] transition hover:bg-[#DFB963] hover:text-[#29251F]"
            >
              Explore Complete Gift Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
