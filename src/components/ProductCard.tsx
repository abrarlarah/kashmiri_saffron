import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Crown, Mail, ShoppingBag } from 'lucide-react';
import type { Product } from '../config/products';
import { formatPrice, getDiscountInfo } from '../config/products';
import { useCart } from '../context/CartContext';
import { useWhatsAppModal } from '../context/WhatsAppContext';
import { buildProductEmailPayload } from '../utils/email';
import { buildProductWhatsAppMessage } from '../utils/whatsapp';
import { WhatsAppSign } from './WhatsAppSign';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addItem } = useCart();
  const { openWhatsAppModal } = useWhatsAppModal();
  const productMessage = buildProductWhatsAppMessage(product, 1);
  const productEmail = buildProductEmailPayload(product, 1);
  const primaryImage = product.images[0];
  const discount = getDiscountInfo(product);
  const isBestSeller = Boolean(product.bestSeller);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden rounded-2xl transition-all duration-500 ${
        isBestSeller
          ? 'border-2 border-[#C99A35] bg-[#F8F3E9] ring-1 ring-[#C99A35]/40 shadow-[0_18px_50px_rgba(88,29,43,0.16)] lg:-translate-y-2'
          : 'border border-[#C99A35]/25 bg-[#F8F3E9] shadow-[0_10px_30px_rgba(41,37,31,0.05)] hover:border-[#C99A35]/60 hover:shadow-[0_18px_45px_rgba(88,29,43,0.1)]'
      }`}
    >
      {isBestSeller && (
        <div className="flex items-center justify-center gap-1.5 bg-[#581D2B] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DFB963]">
          <Crown className="h-3 w-3" />
          House Best Seller · Most Preferred
        </div>
      )}
      {/* Product Photography */}
      <Link
        to={`/saffron/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-[#F1E9DA]"
      >
        {primaryImage && (
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}

        {/* Top Badges */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#C99A35]/40 bg-[#F8F3E9]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#29251F] backdrop-blur-sm">
            {product.weight}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] backdrop-blur-sm ${
              isBestSeller
                ? 'border border-[#DFB963]/70 bg-[#581D2B]/95 text-[#DFB963]'
                : 'bg-[#263D32]/90 text-[#F8F3E9]'
            }`}
          >
            {isBestSeller && <Crown className="h-3 w-3" />}
            {product.availabilityLabel}
          </span>
        </div>

        {/* Subtle bottom view overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#29251F]/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#A97E24]">
            <span>{product.category}</span>
            <span>SKU · {product.sku}</span>
          </div>

          <Link to={`/saffron/${product.slug}`} className="block">
            <h3 className="mt-2 font-[var(--font-serif)] text-2xl leading-snug text-[#29251F] transition group-hover:text-[#581D2B]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#544D44]">
            {product.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[#C99A35]/20 pt-5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#544D44]">
                  Special Price
                </span>
                {discount.hasDiscount && (
                  <span className="rounded-full bg-[#581D2B]/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#581D2B]">
                    {discount.savingsPercent}% Off
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-[var(--font-serif)] text-2xl font-medium text-[#581D2B]">
                  {formatPrice(product.price)}
                </span>
                {discount.hasDiscount && discount.originalPrice && (
                  <span className="text-sm text-[#544D44]/70 line-through">
                    {formatPrice(discount.originalPrice)}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <a
                href={productEmail.href}
                aria-label={`Order ${product.name} via email`}
                title={`Order ${product.shortName} via email`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#29251F]/15 text-[#581D2B] transition hover:border-[#581D2B] hover:bg-[#581D2B] hover:text-[#F8F3E9]"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => addItem(product, 1)}
                aria-label={`Add ${product.name} to selection`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#29251F]/15 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#29251F] transition hover:border-[#581D2B] hover:bg-[#581D2B] hover:text-[#F8F3E9]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to={`/saffron/${product.slug}`}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] transition ${
                isBestSeller
                  ? 'bg-[#581D2B] text-[#F8F3E9] hover:bg-[#3E121D]'
                  : 'border border-[#581D2B]/30 text-[#581D2B] hover:border-[#581D2B] hover:bg-[#581D2B]/5'
              }`}
            >
              View Product
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() =>
                openWhatsAppModal({
                  title: `Order ${product.shortName}`,
                  subtitle: `${formatPrice(product.price)} · Choose WhatsApp or Email`,
                  message: productMessage,
                  emailHref: productEmail.href,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#263D32] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F8F3E9] transition hover:bg-[#581D2B]"
            >
              <WhatsAppSign className="h-3.5 w-3.5 text-[#25D366]" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
