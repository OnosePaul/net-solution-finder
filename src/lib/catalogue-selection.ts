import type { Product } from '@/data/catalog-metadata';
import { productCardSummary } from './product-card-summary';

export type ProductOption = Pick<Product, 'slug' | 'name'>;
export type CartProductData = ProductCardData & Pick<Product, 'installation'>;
export type ProductCardData = Pick<Product, 'slug' | 'name' | 'brand' | 'category' | 'benefit' | 'price' | 'discountPrice' | 'quoteOnly' | 'labels' | 'icon' | 'accent' | 'image'> & { summary?: string };
export const HOME_PRODUCT_SLUGS = ['nodewave-mesh-3pack', 'hexanet-4g-router-a12', 'roam-pocket-mifi-m3', 'nodewave-ceiling-ap-6', 'nodewave-dual-wan-router-b2', 'nodewave-poe-switch-8', 'clearsight-wifi-bullet-3mp', 'clearsight-4g-solar-cam', 'clearsight-nvr-8-poe', 'voltkeep-router-mini-ups', 'powerpod-station-500', 'sunvolt-hybrid-inverter-3-5kva', 'hexanet-5g-home-router', 'clearsight-ip-dome-4mp', 'idgate-fingerprint-f20', 'sunvolt-lithium-24v-100ah'];

export function visibleSelection<T extends { slug: string }>(items: T[], hidden: Set<string>, limit: number): T[] {
  return items.filter(p => !hidden.has(p.slug)).slice(0, limit);
}
export function cardData(p: Product): ProductCardData {
  return { slug: p.slug, name: p.name, brand: p.brand, category: p.category, benefit: p.benefit, summary: productCardSummary(p), price: p.price, ...(p.discountPrice == null ? {} : { discountPrice: p.discountPrice }), ...(p.quoteOnly == null ? {} : { quoteOnly: p.quoteOnly }), labels: p.labels, icon: p.icon, accent: p.accent, ...(p.image ? { image: p.image } : {}) };
}