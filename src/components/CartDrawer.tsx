import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Minus, Plus, Send, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CURRENCY_CONFIG, formatPrice } from '../config/products';
import { buildCartEmailPayload } from '../utils/email';
import { buildCartWhatsAppMessage } from '../utils/whatsapp';
import { DualWhatsAppButtons } from './DualWhatsAppButtons';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    estimatedTotal,
    totalSavings,
  } = useCart();
  const navigate = useNavigate();

  const cartMessage = buildCartWhatsAppMessage(items);
  const cartEmail = buildCartEmailPayload(items);

  const handleProceedAsEnquiry = () => {
    closeCart();
    navigate('/contact?from=cart#enquiry-form');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#29251F]/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-label="Selection Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F3E9] text-[#29251F] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C99A35]/25 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[#581D2B]" />
                <div>
                  <h2 className="font-[var(--font-serif)] text-2xl leading-none text-[#29251F]">
                    Your Selection
                  </h2>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#A97E24]">
                    WhatsApp Order Concierge
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close selection bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#29251F]/15 text-[#29251F] transition hover:border-[#581D2B] hover:text-[#581D2B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C99A35]/35 bg-[#F1E9DA] text-[#581D2B]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-[var(--font-serif)] text-2xl text-[#29251F]">
                    Your selection is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#544D44]">
                    Explore our Kashmiri saffron jars and burgundy gift boxes to compose your order.
                  </p>
                  <Link
                    to="/our-saffron"
                    onClick={closeCart}
                    className="mt-6 rounded-full bg-[#581D2B] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition hover:bg-[#3E121D]"
                  >
                    Explore Saffron Collection
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 rounded-xl border border-[#C99A35]/20 bg-white/70 p-3.5"
                    >
                      <Link
                        to={`/saffron/${product.slug}`}
                        onClick={closeCart}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F1E9DA]"
                      >
                        <img
                          src={product.images[0]?.src}
                          alt={product.images[0]?.alt || product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/saffron/${product.slug}`}
                              onClick={closeCart}
                              className="font-[var(--font-serif)] text-lg leading-snug text-[#29251F] hover:text-[#581D2B]"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="text-[#544D44]/60 transition hover:text-[#581D2B]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#544D44]">
                            {product.weight} · SKU {product.sku}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#29251F]/15 bg-[#F8F3E9]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[#29251F] hover:text-[#581D2B]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-medium">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[#29251F] hover:text-[#581D2B]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="font-medium text-[#581D2B]">
                              {formatPrice(product.price * quantity)}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <span className="block text-[11px] text-[#544D44]/65 line-through">
                                {formatPrice(product.originalPrice * quantity)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="border-t border-[#C99A35]/25 bg-[#F1E9DA] px-6 py-5 space-y-4">
                {totalSavings > 0 && (
                  <div className="flex items-baseline justify-between text-xs text-[#263D32]">
                    <span className="uppercase tracking-[0.18em]">Total Discount Savings</span>
                    <span className="font-semibold">−{formatPrice(totalSavings)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#544D44]">
                    Estimated Subtotal
                  </span>
                  <span className="font-[var(--font-serif)] text-2xl text-[#581D2B]">
                    {formatPrice(estimatedTotal)}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#544D44]">
                  {CURRENCY_CONFIG.pricingNote}
                </p>

                <div className="space-y-2.5">
                  <DualWhatsAppButtons
                    message={cartMessage}
                    labelPrefix="Order Selection on WhatsApp"
                    modalTitle="Order Selection on WhatsApp"
                    modalSubtitle={`Estimated Total: ${formatPrice(estimatedTotal)}`}
                    emailHref={cartEmail.href}
                    layout="stack"
                  />

                  <a
                    href={cartEmail.href}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C99A35]/45 bg-[#F8F3E9] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#29251F] transition hover:border-[#581D2B] hover:text-[#581D2B]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#A97E24]" />
                    Order Selection via Email
                  </a>

                  <button
                    type="button"
                    onClick={handleProceedAsEnquiry}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#581D2B]/35 bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#581D2B] transition hover:bg-[#581D2B]/5"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit as Website Enquiry
                  </button>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full pt-1 text-center text-[11px] uppercase tracking-[0.18em] text-[#544D44]/75 hover:text-[#581D2B]"
                  >
                    Clear Selection
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
