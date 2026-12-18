import { BUSINESS_CONFIG } from '../config/business';
import { formatPrice, getDiscountInfo, type Product } from '../config/products';
import type { CartLineItem } from './whatsapp';

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildProductEmailPayload(product: Product, quantity = 1) {
  const total = product.price * quantity;
  const discount = getDiscountInfo(product);
  const priceLine =
    discount.hasDiscount && discount.originalPrice
      ? `Price: ${formatPrice(product.price)} (Reg. ${formatPrice(discount.originalPrice)}, ${discount.savingsPercent}% off) x ${quantity} = ${formatPrice(total)}`
      : `Price: ${formatPrice(product.price)} x ${quantity} = ${formatPrice(total)}`;

  const subject = `KONG POSH Order Enquiry — ${product.name} (${quantity}x)`;
  const body = [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    ``,
    `I would like to order:`,
    `Product: ${product.name}`,
    `SKU: ${product.sku}`,
    `Weight / Variant: ${product.weight}`,
    `Quantity: ${quantity}`,
    priceLine,
    ``,
    `Customer Name:`,
    `Phone / WhatsApp:`,
    `Delivery City / Address:`,
    ``,
    `Please confirm availability and dispatch details.`,
  ].join('\n');

  return { subject, body, href: buildMailtoUrl(subject, body) };
}

export function buildCartEmailPayload(items: CartLineItem[]) {
  if (items.length === 0) {
    return buildGeneralEmailPayload();
  }

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const originalTotal = items.reduce(
    (sum, item) => sum + (item.product.originalPrice ?? item.product.price) * item.quantity,
    0,
  );
  const savings = Math.max(0, originalTotal - total);

  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} (${item.product.weight}, SKU: ${item.product.sku}) x ${item.quantity} — ${formatPrice(item.product.price * item.quantity)}`,
  );

  const subject = `KONG POSH Order Selection (${items.reduce((s, i) => s + i.quantity, 0)} items)`;
  const body = [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    ``,
    `I would like to place an order enquiry for the following selection:`,
    ...lines,
    ``,
    `Estimated Subtotal: ${formatPrice(total)}${savings > 0 ? ` (Savings: ${formatPrice(savings)})` : ''}`,
    ``,
    `Customer Name:`,
    `Phone / WhatsApp:`,
    `Delivery City / Address:`,
  ].join('\n');

  return { subject, body, href: buildMailtoUrl(subject, body) };
}

export function buildGiftEmailPayload(occasionTitle: string) {
  const subject = `KONG POSH Gift Collection Enquiry — ${occasionTitle}`;
  const body = [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    ``,
    `I am interested in your Luxury Gift Collection for: ${occasionTitle}.`,
    `Please share packaging options, quantities, and bespoke gifting details.`,
    ``,
    `Customer Name:`,
    `Phone / WhatsApp:`,
    `Estimated Quantity:`,
    `Event / Delivery City:`,
  ].join('\n');

  return { subject, body, href: buildMailtoUrl(subject, body) };
}

export function buildGeneralEmailPayload() {
  const subject = `KONG POSH Saffron Enquiry`;
  const body = [
    `Hello ${BUSINESS_CONFIG.brandName},`,
    ``,
    `I would like to enquire about your Kashmiri saffron collection.`,
    ``,
    `Customer Name:`,
    `Phone / WhatsApp:`,
  ].join('\n');

  return { subject, body, href: buildMailtoUrl(subject, body) };
}
