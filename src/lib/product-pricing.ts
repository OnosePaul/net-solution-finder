import { getOverride } from './overrides';
import type { Product } from '@/data/catalog-metadata';
export type PricedProduct = Pick<Product, 'slug' | 'price' | 'discountPrice'>;
export const effectivePrice = (p: PricedProduct) => getOverride(p.slug)?.price ?? p.discountPrice ?? p.price;
export const isHidden = (p: Pick<Product, 'slug'>) => getOverride(p.slug)?.hidden === true;
const nairaFormatter = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
export const formatNaira = (n: number) => nairaFormatter.format(n);
