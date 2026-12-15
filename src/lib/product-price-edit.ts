/** Shared dashboard price rules; blank restores the catalogue price. */
export function parseProductPrice(input: string): number | null {
  if (input.trim() === "") return null;
  const price = Math.round(Number(input) / 1000) * 1000;
  if (!Number.isFinite(price) || price < 1000) throw new Error("Enter a price of at least ₦1,000");
  return price;
}