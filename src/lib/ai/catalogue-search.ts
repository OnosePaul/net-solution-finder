export type SearchItem = {
  slug: string;
  name: string;
  model: string;
  category: string;
  price: number;
  countries: readonly string[];
  quoteOnly?: boolean;
  hidden?: boolean;
  benefit: string;
  specs: { label: string; value: string }[];
  beforeYouBuy: string[];
  compatibleWith: string[];
  requiredAccessories: string[];
  image?: string;
};

export function findCatalogueItems<T extends SearchItem>(
  items: T[],
  query: string,
  country: string,
  budget: number | null,
) {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 1);
  return items
    .filter(
      (p) => !p.hidden && (budget == null || (p.price > 0 && !p.quoteOnly && p.price <= budget)),
    )
    .map((p) => ({
      p,
      score: words.reduce(
        (n, w) =>
          n + (`${p.name} ${p.model} ${p.category} ${p.benefit}`.toLowerCase().includes(w) ? 1 : 0),
        0,
      ),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.p.price - b.p.price)
    .slice(0, 8)
    .map(({ p }) => ({
      slug: p.slug,
      name: p.name,
      model: p.model,
      price: p.quoteOnly || p.price <= 0 ? null : p.price,
      category: p.category,
      countryVerified: p.countries.includes(country),
      availability: "Confirm with WiFi Store before payment",
      url: `https://wifistore.ng/product/${p.slug}`,
      image: p.image,
      benefit: p.benefit,
      specs: p.specs,
      compatibility: p.compatibleWith,
      requiredAccessories: p.requiredAccessories,
      limits: p.beforeYouBuy,
    }));
}
