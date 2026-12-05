import { siteConfig } from '../data/siteConfig';

export function formatINR(amount: number): string {
  return `${siteConfig.shipping.currencySymbol}${amount.toLocaleString('en-IN')}`;
}

export function calculateSampleShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= siteConfig.shipping.freeShippingThreshold
    ? 0
    : siteConfig.shipping.sampleFlatRate;
}

export function generateDemoOrderId(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `SLK-DEMO-${randomDigits}`;
}
