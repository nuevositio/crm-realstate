/**
 * Formats a property price for display.
 * Returns "A consultar" when priceOnRequest is true or price is null.
 */
export function formatPrice(
  price: number | null,
  currency: string = "USD",
  priceOnRequest: boolean = false
): string {
  if (priceOnRequest || price === null) {
    return "A consultar";
  }

  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Formats an area value in square metres or hectares.
 */
export function formatArea(value: number, unit: "m2" | "ha" = "m2"): string {
  if (unit === "ha") {
    return `${new Intl.NumberFormat("es-UY").format(value)} ha`;
  }
  return `${new Intl.NumberFormat("es-UY").format(value)} m²`;
}
