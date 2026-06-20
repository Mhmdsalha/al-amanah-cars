const priceFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

export function formatPrice(price: number | string) {
  const numericPrice = typeof price === "string" ? Number(price) : price;

  if (!Number.isFinite(numericPrice)) {
    return "السعر عند التواصل";
  }

  return `${priceFormatter.format(numericPrice)} د.أ`;
}
