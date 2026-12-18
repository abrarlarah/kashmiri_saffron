import { BUSINESS_CONFIG, type PhoneContact } from '../config/business';
import { formatPrice, getDiscountInfo, type Product } from '../config/products';

export interface CartLineItem {
  product: Product;
  quantity: number;
}

export function buildWhatsAppUrl(
  message: string,
  target: 'primary' | 'secondary' | PhoneContact = 'primary',
): string {
  const digits =
    typeof target === 'object'
      ? target.whatsappDigits
      : target === 'secondary'
        ? BUSINESS_CONFIG.phones.secondary.whatsappDigits
        : BUSINESS_CONFIG.phones.primary.whatsappDigits;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(
  product: Product,
  quantity = 1,
): string {
  const total = product.price * quantity;
  const discount = getDiscountInfo(product);
  const priceLine = discount.hasDiscount && discount.originalPrice
    ? `• Discounted Price: ${formatPrice(product.price)} (Reg. ${formatPrice(discount.originalPrice)}, ${discount.savingsPercent}% off) × ${quantity} = ${formatPrice(total)}`
    : `• Listed Price: ${formatPrice(product.price)} × ${quantity} = ${formatPrice(total)}`;

  return [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    `I would like to order:`,
    `• Product: ${product.name}`,
    `• SKU: ${product.sku}`,
    `• Weight / Variant: ${product.weight}`,
    `• Quantity: ${quantity}`,
    priceLine,
    ``,
    `Please confirm availability and delivery details.`,
  ].join('\n');
}

export function buildCartWhatsAppMessage(items: CartLineItem[]): string {
  if (items.length === 0) {
    return `Hello ${BUSINESS_CONFIG.brandName}, I would like to enquire about ordering pure Kashmiri saffron.`;
  }

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const originalTotal = items.reduce(
    (sum, item) => sum + (item.product.originalPrice ?? item.product.price) * item.quantity,
    0,
  );
  const savings = Math.max(0, originalTotal - total);

  const lines = items.map((item, idx) => {
    const lineTotal = formatPrice(item.product.price * item.quantity);
    const discount = getDiscountInfo(item.product);
    const origSuffix =
      discount.hasDiscount && discount.originalPrice
        ? ` (was ${formatPrice(discount.originalPrice * item.quantity)})`
        : '';
    return `${idx + 1}. ${item.product.name} (${item.product.weight}, SKU: ${item.product.sku}) × ${item.quantity} — ${lineTotal}${origSuffix}`;
  });

  return [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    `I would like to place an order enquiry for the following selection:`,
    ``,
    ...lines,
    ``,
    `Estimated Subtotal: ${formatPrice(total)}${savings > 0 ? ` (Savings: ${formatPrice(savings)})` : ''}`,
    `Please confirm final harvest pricing and dispatch details.`,
  ].join('\n');
}

export function buildGiftWhatsAppMessage(occasionTitle: string): string {
  return [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    `I am interested in your Luxury Gift Collection for: ${occasionTitle}.`,
    `Could you share packaging options, quantities, and bespoke gifting details?`,
  ].join('\n');
}

export function buildGeneralWhatsAppMessage(): string {
  return `Hello ${BUSINESS_CONFIG.brandName}, I would like to enquire about your Kashmiri saffron collection.`;
}
