import { sampleProducts } from "./products";
import { zteMf935 } from "./product-zte-mf935";
import { paxvisionSc001aw } from "./product-paxvision-sc001aw";
import { connectivityProducts } from "./products-connectivity";
import { sheetProducts } from "./products-sheet";
import { networkingProducts } from "./products-networking";
import { securityProducts } from "./products-security";
import { powerProducts } from "./products-power";
import { radioProducts } from "./products-radio";
import { reviewedPriceBySlug } from "./price-review";
import { enterpriseUpdates } from "./enterprise-updates";
import { businessImages } from "./business-images";
import { octoberImages } from "./october-images";
import { maritimeImages } from "./maritime-catalogue";
import { octoberProducts } from "./products-october";
import { networkingImportProducts } from "./products-networking-import";
import { mikrotikProducts } from "./products-mikrotik";
import { ubiquitiProducts } from "./products-ubiquiti";
import { ruijieProducts } from "./products-ruijie";
import { verifiedPhotos } from "./verified-photos";
import { marketplaceUsdBySlug } from "./marketplace-prices";
import { applyMarketplacePrice } from "./marketplace-price-rules";
import { deriveCopyPlan } from "./product-copy";
import { applyRouterContent } from './router-content';
import { DELIVERY_ESTIMATE } from '@/lib/commerce-policy';
import { cleanProductCopy } from '@/lib/customer-copy';
import { applyPriorityProductContent } from './priority-product-content';

import { sheetPriceBySlug } from "./sheet-catalogue";

/**
 * WiFi Store catalogue — single source of truth until a database backs the store.
 * Products are SAMPLES; replace with the real list and prices.
 */

export * from './catalog-metadata';
export { effectivePrice, isHidden, formatNaira } from '@/lib/product-pricing';
import { categories, categoryBySlug, type Product, type Category } from './catalog-metadata';

const suppliedAccessPointSlugs = new Set([
  "mikrotik-cap-ac", "mikrotik-cap-xl-ac", "tp-link-omada-eap225", "tp-link-eap225-outdoor",
  "ubiquiti-uap-ac-lr", "ubiquiti-u6-pro", "ubiquiti-u7-pro", "ubiquiti-nanostation-5ac-loco",
  "ubiquiti-uap-ac-lite", "ubiquiti-u6-mesh", "ubiquiti-u6", "ubiquiti-u7-outdoor",
  "ubiquiti-uap-ac-pro", "ubiquiti-u6-lite", "ubiquiti-u6-lr",
]);

/** Repeat listings of the same brand + model imported from different sheets — one page kept per item. */
const duplicateSlugs = new Set([
  "tenda-rx3-ax1800-dual-band-gigabit-wifi6-router", "ubiquiti-networks-u6-mesh-access-point",
  "tp-link-re450-1750-wi-fi-range-extender", "tp-link-sg105-5-port-gigabit-switch",
  "tp-link-cpe510-pharos-outdoor-5ghz-13dbi-wifi-poe-access-point-300mbps-n",
  "tp-link-mc220l-media-converter-gigabit-ethernet-to-1000base-sx-lx-lh-fib",
  "tenda-ac6-v5-0-ac1200-smart-dual-band-wifi-router", "tenda-ac8-ac1200-dual-band-gigabit-wireless-router",
  "tenda-ac21-ac2100-dual-band-gigabit-wireless-router", "tenda-ac23-ac2100-dual-band-gigabit-router",
  "ubiquiti-u6-lr-unifi-long-range-wifi6-access-point-dual-band-2-4-ghz-5-g",
  "netgear-r7000-nighthawk-ac1900-smart-wi-fi-router", "asustor-as5104t-4-bay-nas-diskless",
  "netgear-jgs516-prosafe-16-port-gigabit-switch", "netgear-wax214-ax1800-dual-band-access-point",
  "d-link-dgs-1210-28p-24-port-gigabit-smart-managed-switch", "d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch",
  "asus-rt-n12-wireless-superspeed-n-router", "linksys-ea7500-ac1900-wifi-router",
  "linksys-ea6350-ac1200-dual-band-smart-wi-fi-gigabit-router", "cisco-4451-x-integrated-services-router",
  "cisco-business-cbs350-48p-managed-switch-48-port-ge-poe-4x1g-sfp-limited",
  "cisco-catalyst-9200-48-port-poe-network-essentials", "tp-link-tl-wr841n-wireless-n-router",
  "cisco-asa-5508-x-network-security-firewall-appliance-8port",
  "netgear-d7800-nighthawk-x4s-ac2600-simultaneous-dual-band",
]);

const productRows: Product[] = [...sampleProducts, ...connectivityProducts, zteMf935, paxvisionSc001aw]
  .map((p): Product => {
    const price = sheetPriceBySlug[p.slug];
    if (price == null) return p;
    const { discountPrice: _d, ...rest } = p;
    return { ...rest, price };
  })
  .concat(sheetProducts)
  .concat(networkingProducts)
  .concat(securityProducts)
  .concat(powerProducts)
  .concat(radioProducts)
  .concat(octoberProducts)
  .concat(networkingImportProducts)
  .concat(mikrotikProducts)
  .concat(ubiquitiProducts)
  .concat(ruijieProducts)
  .filter((p) => !duplicateSlugs.has(p.slug))
  // No warehouse stock feed exists: placeholder stock counts are dropped so pages and schema never claim stock.
  .map((p): Product => { if (p.stock == null) return p; const { stock: _s, ...rest } = p; return rest; })
  .map((p): Product => { const image = verifiedPhotos[p.slug] ?? businessImages[p.slug] ?? p.image ?? octoberImages[p.slug] ?? maritimeImages[p.slug]; return image ? { ...p, image } : p; })
  .map((p): Product => {
    const up = enterpriseUpdates[p.slug];
    if (!up) return p;
    const quote = up.price > 5000000;
    const priceText = `₦${up.price.toLocaleString("en-NG")}`;
    const { discountPrice: _d, ...rest } = p;
    return {
      ...rest, price: up.price, overview: up.overview, benefit: up.overview.split(/(?<=\.)\s/)[0]!,
      ...(quote ? { quoteOnly: true } : {}),
      faqs: p.faqs.map((f, i) => i === 0 && /how much/i.test(f.q)
        ? { ...f, a: quote ? `The ${p.brand} ${p.model} is priced on quotation because licensing and configuration vary. Send your requirements on WhatsApp for a quote.` : `The ${p.brand} ${p.model} costs ${priceText} at WiFi Store, with delivery across Nigeria. The final price and availability are confirmed on WhatsApp before you pay by bank transfer.` }
        : f),
    };
  })
  .map((p): Product => {
    const reviewed = enterpriseUpdates[p.slug] ? undefined : reviewedPriceBySlug[p.slug];
    const withAnswers = suppliedAccessPointSlugs.has(p.slug) && p.faqs.length === 0
      ? {
          ...p,
          faqs: [
            { q: `How much is the ${p.name} in Nigeria?`, a: `The ${p.brand} ${p.model} costs ₦${(reviewed ?? p.price).toLocaleString("en-NG")} at WiFi Store. The final price and availability are confirmed on WhatsApp before payment.` },
            { q: `Who is the ${p.brand} ${p.model} for?`, a: `${p.whoFor} It is best suited to ${p.bestFor.join(" and ").toLowerCase()}.` },
            { q: `Does the ${p.brand} ${p.model} need professional installation?`, a: p.installation === "required" ? "Yes. Professional installation is required for correct mounting, cabling and setup." : "Professional installation is recommended for correct placement, PoE power and controller setup." },
            { q: `What should I check before buying the ${p.brand} ${p.model}?`, a: [...p.beforeYouBuy, "Confirm the exact model version, controller compatibility, PoE requirement and warranty before payment."].join(" ") },
          ],
        }
      : p;
    if (reviewed != null && !p.quoteOnly) {
      const { discountPrice: _d, ...rest } = withAnswers;
      return { ...rest, price: reviewed };
    }
    if (!withAnswers.price) return withAnswers;
    const r = (n: number) => Math.max(1000, Math.round(n / 1000) * 1000);
    return { ...withAnswers, price: r(withAnswers.price), ...(withAnswers.discountPrice ? { discountPrice: r(withAnswers.discountPrice) } : {}) };
  })
  // Owner decision (Nov 2026): items priced above ₦5m show their price instead of "Price on quotation".
  .map((p): Product => {
    if (!p.quoteOnly || !(p.price > 5_000_000)) return p;
    const { quoteOnly: _q, ...rest } = p;
    const priceText = `₦${p.price.toLocaleString("en-NG")}`;
    return {
      ...rest,
      faqs: p.faqs.map((f) => /how much|price/i.test(f.q) && /quot/i.test(f.a)
        ? { ...f, a: `The ${p.brand} ${p.model} costs ${priceText} at WiFi Store. Final price, availability and delivery are confirmed on WhatsApp before you pay by bank transfer.` }
        : f),
    };
  })
  .map((p): Product => applyMarketplacePrice(p, marketplaceUsdBySlug[p.slug]));

const baseProducts: Product[] = productRows;

// Per-product copy: replaces templated/duplicated benefit, overview, whoFor and
// before-you-buy text with unique, spec-grounded wording (see product-copy.ts).
const copyPlan = deriveCopyPlan(productRows, new Map(categories.map((c) => [c.slug, c.name])));

export const products: Product[] = baseProducts.map((p) => {
  const copy = copyPlan.get(p.slug);
  return cleanProductCopy({ ...applyPriorityProductContent(applyRouterContent(copy ? { ...p, ...copy } : p)), delivery: DELIVERY_ESTIMATE });
});

const productIndex = new Map(products.map((p) => [p.slug, p]));
export const productBySlug = (slug: string) => productIndex.get(slug);
export const productsInCategory = (slug: string) => {
  const target = categoryBySlug(slug)?.canonical?.slice(1) ?? slug;
  return products.filter((p) => p.category === target || p.alsoIn?.includes(target));
};
/** Everyday words → categories. Checked against the query before plain text matching. */
export const searchSynonyms: { terms: string[]; categories: string[] }[] = [
  { terms: ["wifi booster", "booster", "repeater", "extender", "weak wifi"], categories: ["wifi-extenders", "mesh-wifi"] },
  { terms: ["mifi", "pocket wifi", "hotspot", "portable wifi"], categories: ["mifi"] },
  { terms: ["modem", "dongle"], categories: ["4g-routers", "5g-routers", "usb-modems"] },
  { terms: ["cctv camera", "cctv", "camera", "security camera"], categories: ["cctv-cameras", "ip-cameras", "wifi-cameras"] },
  { terms: ["solar cctv", "solar camera"], categories: ["solar-cctv"] },
  { terms: ["router ups", "mini ups", "ups"], categories: ["router-ups", "dc-ups", "ups-systems"] },
  { terms: ["generator", "gen", "diesel generator", "petrol generator"], categories: ["generators", "solar-generators"] },
  { terms: ["walkie talkie", "walkie-talkie", "radio", "two way radio"], categories: ["two-way-radios", "cb-radios"] },
  { terms: ["horn antenna", "sector antenna", "twistport", "5ghz antenna"], categories: ["network-antennas"] },
  { terms: ["marine radio", "vhf radio", "marine vhf", "gmdss", "dsc radio", "boat radio", "icom marine", "sailor"], categories: ["marine-radios"] },
  { terms: ["speed log", "doppler log", "marine navigation", "bridge equipment"], categories: ["marine-navigation"] },
  { terms: ["satellite phone", "sat phone", "thuraya", "iridium"], categories: ["satellite-phones"] },
  { terms: ["gps", "navigator"], categories: ["gps-navigators"] },
  { terms: ["pdu", "power strip", "extension", "power cable"], categories: ["rack-pdus", "surge-protection", "power-cables"] },
  { terms: ["ip phone", "voip phone", "sip phone", "office phone", "hotel phone"], categories: ["ip-phones"] },
  { terms: ["pbx", "ip pbx", "ipbx", "pabx", "phone system", "voip gateway", "gsm gateway", "fxo", "fxs", "ucm"], categories: ["voip-pbx"] },
  { terms: ["conference phone", "meeting room phone"], categories: ["conference-phones"] },
  { terms: ["dect phone", "cordless phone", "wireless office phone"], categories: ["dect-phones"] },
  { terms: ["phone base station", "phone extension module"], categories: ["phone-accessories"] },
  { terms: ["charger", "adapter", "power supply", "psu"], categories: ["power-supplies", "network-accessories"] },
  { terms: ["fingerprint machine", "fingerprint", "attendance", "biometric"], categories: ["biometric-attendance"] },
  { terms: ["inverter"], categories: ["inverters", "hybrid-inverters", "portable-power-stations"] },
  { terms: ["internet backup", "backup internet", "nepa", "light off"], categories: ["router-ups", "4g-routers", "portable-power-stations"] },
  { terms: ["starlink"], categories: ["starlink-accessories"] },
  { terms: ["battery", "batteries"], categories: ["solar-batteries", "lithium-batteries", "tubular-batteries"] },
  { terms: ["access point", "ceiling wifi"], categories: ["access-points", "outdoor-access-points"] },
  { terms: ["switch", "poe"], categories: ["network-switches", "poe-switches"] },
  { terms: ["recorder", "nvr", "dvr"], categories: ["nvrs", "dvrs"] },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

export function matchedSynonymCategories(query: string): string[] {
  const q = norm(query);
  const hits = new Set<string>();
  for (const s of searchSynonyms) if (s.terms.some((t) => q.includes(t))) s.categories.forEach((c) => hits.add(c));
  return [...hits];
}

export function searchProducts(query: string): Product[] {
  const q = norm(query);
  if (!q) return [];
  const syn = new Set(matchedSynonymCategories(q));
  const words = q.split(" ").filter((w) => w.length > 1);
  const scored = products.map((p) => {
    const hay = norm([p.name, p.brand, p.model, p.category, ...(p.alsoIn ?? []), ...p.tags].join(" "));
    let score = 0;
    if (syn.has(p.category) || p.alsoIn?.some((c) => syn.has(c))) score += 5;
    if (hay.includes(q)) score += 4;
    for (const w of words) if (hay.includes(w)) score += 1;
    // require most words to match when there's no synonym hit
    const wordHits = words.filter((w) => hay.includes(w)).length;
    if (!syn.size && wordHits < Math.ceil(words.length / 2)) score = 0;
    return { p, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).map((s) => s.p);
}

export function suggestCategories(query: string): Category[] {
  const q = norm(query);
  const syn = matchedSynonymCategories(q);
  const words = q.split(" ").filter((w) => w.length > 2);
  const byWord = categories.filter((c) => words.some((w) => norm(c.name + " " + c.tagline).includes(w)));
  const all = [...syn.map((s) => categoryBySlug(s)!).filter(Boolean), ...byWord];
  return all.filter((c, i) => all.findIndex((x) => x.slug === c.slug) === i);
}

