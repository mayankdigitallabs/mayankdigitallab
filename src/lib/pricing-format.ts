export function formatCurrencyAmount(amount: number, currencyCode: string) {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currencyCode || "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  }
}

export function formatPlanPriceLabel(priceLabel: string, currencyCode: string) {
  const numericMatch = priceLabel.match(/([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]+)?|[0-9]+(?:\.[0-9]+)?)/);
  if (!numericMatch) return priceLabel;

  const rawAmount = numericMatch[0].replace(/,/g, "");
  const amount = Number(rawAmount);
  if (!Number.isFinite(amount)) return priceLabel;

  const start = numericMatch.index ?? 0;
  const suffix = priceLabel.slice(start + numericMatch[0].length).trimStart();
  const formattedAmount = formatCurrencyAmount(amount, currencyCode);

  if (!suffix) return formattedAmount;
  const separator = suffix.startsWith("/") ? "" : " ";
  return `${formattedAmount}${separator}${suffix}`;
}
