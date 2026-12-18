import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Crown,
  Mail,
  Minus,
  Phone,
  Plus,
  Send,
  ShoppingBag,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { CURRENCY_CONFIG, PRODUCTS, formatPrice, getDiscountInfo, getProductBySlug } from '../config/products';
import { useCart } from '../context/CartContext';
import { buildProductEmailPayload } from '../utils/email';
import { buildProductWhatsAppMessage } from '../utils/whatsapp';
import { ChinarDivider } from '../components/ChinarOrnament';
import { DualWhatsAppButtons } from '../components/DualWhatsAppButtons';
import { ProductCard } from '../components/ProductCard';
import { SEOHead } from '../components/SEOHead';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const { addItem } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8F3E9] px-4 pt-28 text-center">
        <SEOHead
          title="Product Not Found — KONG POSH"
          description="The requested saffron edition could not be found."
        />
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#A97E24]">
          Collection Lookup
        </p>
        <h1 className="mt-3 font-[var(--font-serif)] text-4xl text-[#29251F]">
          This edition was not found.
        </h1>
        <Link
          to="/our-saffron"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#581D2B] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Our Saffron
        </Link>
      </section>
    );
  }

  const activeImage = product.images[selectedImageIdx] || product.images[0];
  const whatsappMessage = buildProductWhatsAppMessage(product, quantity);
  const emailOrder = buildProductEmailPayload(product, quantity);
  const subtotal = product.price * quantity;
  const discount = getDiscountInfo(product);
  const originalSubtotal = (discount.originalPrice ?? product.price) * quantity;
  const totalSavings = Math.max(0, originalSubtotal - subtotal);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <SEOHead
        title={`${product.name} — KONG POSH | The Saffron House of Kashmir`}
        description={product.description}
      />

      <section className="bg-[#F8F3E9] pb-20 pt-28 text-[#29251F] sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#544D44]">
            <Link to="/" className="hover:text-[#581D2B]">
              Home
            </Link>
            <span>/</span>
            <Link to="/our-saffron" className="hover:text-[#581D2B]">
              Our Saffron
            </Link>
            <span>/</span>
            <span className="font-medium text-[#581D2B]">{product.shortName}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Multi-Image Gallery */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#C99A35]/35 bg-[#F1E9DA] shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    initial={{ opacity: 0.3, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.45 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-[#C99A35]/30 bg-[#29251F]/75 px-4 py-2.5 text-xs text-[#F8F3E9] backdrop-blur-sm">
                  {activeImage.caption}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
                {product.images.map((image, idx) => {
                  const isActive = idx === selectedImageIdx;
                  return (
                    <button
                      key={`${product.id}-img-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={`View image ${idx + 1}: ${image.caption}`}
                      className={`group overflow-hidden rounded-xl border transition ${
                        isActive
                          ? 'border-[#581D2B] ring-2 ring-[#C99A35]'
                          : 'border-[#C99A35]/25 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Details & Ordering Panel */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                {product.bestSeller && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A35] bg-[#581D2B] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFB963]">
                    <Crown className="h-3.5 w-3.5" />
                    House Best Seller
                  </span>
                )}
                <span className="rounded-full bg-[#263D32] px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F8F3E9]">
                  {product.availabilityLabel}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#A97E24]">
                  SKU · {product.sku}
                </span>
              </div>

              <h1 className="mt-4 font-[var(--font-serif)] text-3xl leading-[1.12] text-[#29251F] sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-2 font-[var(--font-serif)] text-xl italic text-[#581D2B]">
                {product.subtitle}
              </p>

              <ChinarDivider tone="gold" className="my-6 justify-start" />

              <div className="flex flex-wrap items-baseline justify-between gap-4 rounded-2xl border border-[#C99A35]/30 bg-[#F1E9DA] px-6 py-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#544D44]">
                    Weight / Presentation
                  </span>
                  <span className="mt-1 block font-[var(--font-serif)] text-2xl text-[#29251F]">
                    {product.weight}
                  </span>
                </div>
                <div className="text-left sm:text-right">
                  <div className="flex items-center gap-2 sm:justify-end">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#544D44]">
                      Special House Price
                    </span>
                    {discount.hasDiscount && (
                      <span className="rounded-full bg-[#581D2B] px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#DFB963]">
                        {discount.savingsPercent}% Off · Save {formatPrice(discount.savingsAmount)}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2.5 sm:justify-end">
                    <span className="font-[var(--font-serif)] text-3xl font-medium text-[#581D2B]">
                      {formatPrice(product.price)}
                    </span>
                    {discount.hasDiscount && discount.originalPrice && (
                      <span className="text-base text-[#544D44]/70 line-through">
                        {formatPrice(discount.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="mt-2 text-xs text-[#544D44]">{CURRENCY_CONFIG.pricingNote}</p>

              <p className="mt-6 text-base leading-relaxed text-[#29251F]/90">
                {product.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#544D44]">
                {product.storyNote}
              </p>

              {/* Highlights */}
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 rounded-xl border border-[#C99A35]/20 bg-white/60 px-3.5 py-2.5 text-xs text-[#29251F]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#263D32]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Quantity & Ordering Controls */}
              <div className="mt-8 rounded-2xl border border-[#C99A35]/35 bg-white/75 p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-[10.5px] uppercase tracking-[0.22em] text-[#544D44]">
                      Select Quantity
                    </span>
                    <div className="mt-2 inline-flex items-center rounded-full border border-[#29251F]/20 bg-[#F8F3E9]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="px-4 py-2.5 text-[#29251F] transition hover:text-[#581D2B]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span
                        data-testid="pdp-quantity"
                        className="min-w-10 text-center text-sm font-semibold text-[#29251F]"
                      >
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="px-4 py-2.5 text-[#29251F] transition hover:text-[#581D2B]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block text-[10.5px] uppercase tracking-[0.22em] text-[#544D44]">
                      Estimated Total
                    </span>
                    <div className="mt-1 flex items-baseline gap-2.5 sm:justify-end">
                      <span className="font-[var(--font-serif)] text-3xl text-[#581D2B]">
                        {formatPrice(subtotal)}
                      </span>
                      {discount.hasDiscount && (
                        <span className="text-sm text-[#544D44]/70 line-through">
                          {formatPrice(originalSubtotal)}
                        </span>
                      )}
                    </div>
                    {totalSavings > 0 && (
                      <span className="mt-0.5 block text-[11px] font-medium text-[#263D32]">
                        You save {formatPrice(totalSavings)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Primary & Secondary Ordering Methods */}
                <div className="mt-6 space-y-3">
                  <DualWhatsAppButtons
                    message={whatsappMessage}
                    labelPrefix={`Order on WhatsApp · ${formatPrice(subtotal)}`}
                    modalTitle={`Order ${product.shortName}`}
                    modalSubtitle={`${quantity} × ${product.weight} · ${formatPrice(subtotal)}`}
                    emailHref={emailOrder.href}
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => addItem(product, quantity)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#581D2B] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F3E9] transition hover:bg-[#3E121D]"
                    >
                      <ShoppingBag className="h-4 w-4 text-[#DFB963]" />
                      Add to Selection
                    </button>

                    <Link
                      to={`/contact?product=${encodeURIComponent(product.name)}&qty=${encodeURIComponent(`${quantity} Unit${quantity > 1 ? 's' : ''}`)}#enquiry-form`}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#581D2B]/35 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#581D2B] transition hover:bg-[#581D2B]/5"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Website Enquiry
                    </Link>
                  </div>

                  <a
                    href={emailOrder.href}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C99A35]/45 bg-[#F8F3E9] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#29251F] transition hover:border-[#581D2B] hover:text-[#581D2B]"
                  >
                    <Mail className="h-4 w-4 text-[#A97E24]" />
                    Order by Email · {BUSINESS_CONFIG.email}
                  </a>

                  {/* Direct Phone Call Links */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C99A35]/20 pt-3 text-xs text-[#544D44]">
                    <span>Prefer calling directly?</span>
                    <div className="flex flex-wrap gap-4">
                      <a
                        href={BUSINESS_CONFIG.phones.primary.telHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#581D2B] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#A97E24]" />
                        {BUSINESS_CONFIG.phones.primary.display}
                      </a>
                      <a
                        href={BUSINESS_CONFIG.phones.secondary.telHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#581D2B] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#A97E24]" />
                        {BUSINESS_CONFIG.phones.secondary.display}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Craft & Storage Specifications */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#C99A35]/25 bg-[#F1E9DA]/70 p-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A97E24]">Origin</p>
                  <p className="mt-1 text-sm text-[#29251F]">{product.details.origin}</p>
                </div>
                <div className="rounded-xl border border-[#C99A35]/25 bg-[#F1E9DA]/70 p-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A97E24]">Vessel</p>
                  <p className="mt-1 text-sm text-[#29251F]">{product.details.vessel}</p>
                </div>
                <div className="rounded-xl border border-[#C99A35]/25 bg-[#F1E9DA]/70 p-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A97E24]">
                    Aroma & Infusion
                  </p>
                  <p className="mt-1 text-sm text-[#29251F]">{product.details.aromaAndInfusion}</p>
                </div>
                <div className="rounded-xl border border-[#C99A35]/25 bg-[#F1E9DA]/70 p-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A97E24]">Storage</p>
                  <p className="mt-1 text-sm text-[#29251F]">{product.details.storage}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Editions */}
      <section className="border-t border-[#C99A35]/20 bg-[#F1E9DA] py-20 text-[#29251F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#A97E24]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-[var(--font-serif)] text-3xl sm:text-4xl">
                More from the Saffron House
              </h2>
            </div>
            <Link
              to="/our-saffron"
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#581D2B] underline decoration-[#C99A35] underline-offset-4"
            >
              View All Editions
            </Link>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
