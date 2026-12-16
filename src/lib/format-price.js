export function formatLuxuryPriceShort(amount) {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const label = millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1);
    return `$${label}M`;
  }
  return `$${Math.round(amount / 1000)}K`;
}