import { siteConfig } from '../data/siteConfig';
import { CartItem } from '../context/CartContext';
import { calculateSampleShipping, formatINR } from './formatters';

export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.whatsappNumberPlaceholder.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppMessage(items: CartItem[]): string {
  if (items.length === 0) {
    return `Hello ${siteConfig.brandName}! I am exploring your demo storefront and would like to enquire about your khakhra varieties. (Demo Enquiry)`;
  }

  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.weight}) x ${item.quantity} = ${formatINR(
        item.unitPrice * item.quantity
      )}`
  );

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = calculateSampleShipping(subtotal);
  const total = subtotal + shipping;

  return [
    `Hello ${siteConfig.brandName}!`,
    `I would like to place a demo order enquiry with these items:`,
    '',
    ...lines,
    '',
    `Sample Subtotal: ${formatINR(subtotal)}`,
    `Sample Delivery: ${shipping === 0 ? 'Free (Demo Threshold)' : formatINR(shipping)}`,
    `Approximate Demo Total: ${formatINR(total)}`,
    '',
    `(Sent from the ${siteConfig.brandName} interactive demo website)`,
  ].join('\n');
}

export function buildBulkWhatsAppMessage(details?: {
  name?: string;
  occasion?: string;
  quantity?: string;
  notes?: string;
}): string {
  const parts = [
    `Hello ${siteConfig.brandName}!`,
    `I would like to enquire about Bulk / Corporate / Celebration Khakhra orders.`,
  ];

  if (details?.name) parts.push(`Name: ${details.name}`);
  if (details?.occasion) parts.push(`Occasion: ${details.occasion}`);
  if (details?.quantity) parts.push(`Estimated Quantity / Packs: ${details.quantity}`);
  if (details?.notes) parts.push(`Notes: ${details.notes}`);
  parts.push(`(Demo website enquiry)`);

  return parts.join('\n');
}
