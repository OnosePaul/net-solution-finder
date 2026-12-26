import type { Product } from '@/data/catalog-metadata';
import { productCardSummary } from './product-card-summary';

export type ProductOption = Pick<Product, 'slug' | 'name'>;
export type CartProductData = ProductCardData & Pick<Product, 'installation'>;
export type ProductCardData = Pick<Product, 'slug' | 'name' | 'brand' | 'category' | 'benefit' | 'price' | 'discountPrice' | 'quoteOnly' | 'priceHidden' | 'labels' | 'icon' | 'accent' | 'image'> & { summary?: string };
export const HOME_PRODUCT_SLUGS = ['tp-link-deco-x20-3-pack', 'tp-link-archer-mr600', 'huawei-e5576-320', 'ubiquiti-u6-lite', 'nodewave-dual-wan-router-b2', 'tp-link-tl-sg1008p', 'ezviz-c3tn', 'ezviz-eb8-4g', 'hikvision-ds-7608ni-q1-8p', 'wgp-mini-ups-103', 'ecoflow-river-2-pro', 'felicity-ivem3524', 'hexanet-5g-home-router', 'hikvision-ds-2cd1143g2-i', 'zkteco-mb20', 'felicity-lpbf24100'];

export function visibleSelection<T extends { slug: string }>(items: T[], hidden: Set<string>, limit: number): T[] {
  return items.filter(p => !hidden.has(p.slug)).slice(0, limit);
}
export function cardData(p: Product & { summary?: string }): ProductCardData {
  return { slug: p.slug, name: p.name, brand: p.brand, category: p.category, benefit: p.benefit, summary: productCardSummary(p), price: p.price, ...(p.discountPrice == null ? {} : { discountPrice: p.discountPrice }), ...(p.quoteOnly == null ? {} : { quoteOnly: p.quoteOnly }), ...(p.priceHidden ? { priceHidden: true } : {}), labels: p.labels, icon: p.icon, accent: p.accent, ...(p.image ? { image: p.image } : {}) };
}