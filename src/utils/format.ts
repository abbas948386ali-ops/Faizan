import { storeConfig } from '../config/storeConfig';

export function formatPrice(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat(storeConfig.currency.locale, {
    maximumFractionDigits: storeConfig.currency.decimals,
  }).format(rounded);
  return `${storeConfig.currency.symbol} ${formatted}`;
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= storeConfig.shipping.freeThreshold
    ? 0
    : storeConfig.shipping.standardFee;
}

export function clampQuantity(qty: number, max = 10): number {
  if (!Number.isFinite(qty) || qty < 1) return 1;
  return Math.min(Math.floor(qty), max);
}
