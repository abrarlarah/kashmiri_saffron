import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Crown, Mail, ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatPrice, getDiscountInfo } from '../config/products';
import { useCart } from '../context/CartContext';
import { buildProductEmailPayload } from '../utils/email';
import { buildProductWhatsAppMessage } from '../utils/whatsapp';
import { DualWhatsAppButtons } from './DualWhatsAppButtons';
import { MughalCornerFiligree } from './ChinarOrnament';

export const BestSellerSpotlight: React.FC = () => {
  const bestSeller = PRODUCTS.find((p) => p.bestSeller);
  const { addItem } = useCart();

  if (!bestSeller) return null;

  const discount = getDiscountInfo(bestSeller);
  const primaryImage = bestSeller.images[0];
  const whatsappMessage = buildProductWhatsAppMessage(bestSeller, 1);
  const emailPayload = buildProductEmailPayload(bestSeller, 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-12 overflow-hidden rounded-3xl border border-[#C99A35]/60 bg-gradient-to-br from-[#581D2B] via-[#4A1723] to-[#29251F] text-[#F8F3E9] shadow-[0_24px_65px_rgba(88,29,43,0.22)]"
    >
      <div className="pointer-events-none absolute left-3 top-3 z-10">
        <MughalCornerFiligree position="tl" />
      </div>
      <div className="pointer-events-none absolute bottom-3 right-3 z-10">
        <MughalCornerFiligree position="br" />
      </div>

      <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
        {/* Image Frame */}
        <div className="lg:col-span-5">
          <Link
            to={`/saffron/${bestSeller.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-[#C99A35]/50 bg-[#29251F]"
          >
            {primaryImage && (
              <img
                src={primaryImage.src}
                alt={primaryImage.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/70 bg-[#29251F]/90 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#DFB963] backdrop-blur-sm">
                <Crown className="h-3.5 w-3.5" />
                House Best Seller
              </span>
              <span className="rounded-full bg-[#C99A35] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#29251F]">
                {bestSeller.weight}
              </span>
            </div>
          </Link>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/50 bg-[#C99A35]/15 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#DFB963]">
              <Crown className="h-3 w-3" />
              Most Chosen Edition · {bestSeller.availabilityLabel}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F8F3E9]/70">
              SKU · {bestSeller.sku}
            </span>
          </div>

          <h3 className="mt-4 font-[var(--font-serif)] text-3xl leading-[1.12] text-[#F8F3E9] sm:text-4xl lg:text-5xl">
            {bestSeller.name}
          </h3>
          <p className="mt-2 font-[var(--font-serif)] text-xl italic text-[#DFB963]">
            {bestSeller.subtitle}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F3E9]/85 sm:text-base">
            {bestSeller.description}
          </p>

          {/* Price Highlight Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C99A35]/40 bg-[#29251F]/45 px-5 py-4">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#DFB963]">
                Best Seller Offer
              </span>
              <div className="mt-1 flex flex-wrap items-baseline gap-3">
                <span className="font-[var(--font-serif)] text-3xl font-medium text-[#F8F3E9] sm:text-4xl">
                  {formatPrice(bestSeller.price)}
                </span>
                {discount.hasDiscount && discount.originalPrice && (
                  <span className="text-base text-[#F8F3E9]/55 line-through">
                    {formatPrice(discount.originalPrice)}
                  </span>
                )}
              </div>
            </div>
            {discount.hasDiscount && (
              <span className="rounded-full bg-[#C99A35] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#29251F]">
                {discount.savingsPercent}% Off · Save {formatPrice(discount.savingsAmount)}
              </span>
            )}
          </div>

          {/* Key Highlights */}
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {bestSeller.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-[#F8F3E9]/85 sm:text-sm"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Primary Actions */}
          <div className="mt-7 space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                to={`/saffron/${bestSeller.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C99A35] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#29251F] transition hover:bg-[#DFB963]"
              >
                Inspect {bestSeller.weight}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <button
                type="button"
                onClick={() => addItem(bestSeller, 1)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFB963]/55 bg-[#F8F3E9] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#581D2B] transition hover:bg-[#DFB963] hover:text-[#29251F]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Selection
              </button>
              <a
                href={emailPayload.href}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F8F3E9]/35 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F3E9] transition hover:border-[#DFB963] hover:text-[#DFB963]"
              >
                <Mail className="h-4 w-4 text-[#DFB963]" />
                Order by Email
              </a>
            </div>

            <DualWhatsAppButtons
              message={whatsappMessage}
              labelPrefix="Order on WhatsApp"
              variant="outline"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
