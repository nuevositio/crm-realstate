/**
 * Generates a unique property code in the format PROP-YYYY-XXXXX
 * where XXXXX is a random uppercase alphanumeric string.
 */
export function generatePropertyCode(): string {
  const year = new Date().getFullYear();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const random = Array.from({ length: 5 }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join("");
  return `PROP-${year}-${random}`;
}
