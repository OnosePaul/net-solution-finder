import { getOverride } from './overrides';
import type { Product } from '@/data/catalog-metadata';
export type PricedProduct = Pick<Product, 'slug' | 'price' | 'discountPrice'>;
/** True when staff switched this product's price off: it shows "Request price" and cannot be bought online. */
export const isPriceHidden = (p: Pick<Product, 'slug'> & { priceHidden?: boolean }) => p.priceHidden === true || getOverride(p.slug)?.show_price === false;
export const effectivePrice = (p: PricedProduct & { priceHidden?: boolean }) => isPriceHidden(p) ? 0 : getOverride(p.slug)?.price ?? p.discountPrice ?? p.price;
/** Hidden by staff, or redirected to another product: either way it leaves every listing. */
export const isHidden = (p: Pick<Product, 'slug'>) => { const o = getOverride(p.slug); return o?.hidden === true || !!o?.redirect_to; };
const nairaFormatter = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
export const formatNaira = (n: number) => nairaFormatter.format(n);

/** The price as shoppers see it: a figure, "Request price" when staff switched it off, or quotation wording. */
export const priceLabel = (p: PricedProduct & { quoteOnly?: boolean; priceHidden?: boolean }) => isPriceHidden(p) ? 'Request price' : p.quoteOnly || effectivePrice(p) <= 0 ? 'Price on quotation' : formatNaira(effectivePrice(p));
