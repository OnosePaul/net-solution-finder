import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { cardData, HOME_PRODUCT_SLUGS, visibleSelection } from './catalogue-selection';

export const homeProducts = createServerFn({ method: 'GET' }).handler(async () => {
  const [{ productBySlug }, { readPublicCatalogueState }, { withPrice }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
  const state = await readPublicCatalogueState();
  return HOME_PRODUCT_SLUGS.flatMap(slug => {
    const product = productBySlug(slug);
    const override = state.overrides.find(o => o.slug === slug);
    return !product || override?.hidden ? [] : [cardData(withPrice(product, override?.price))];
  });
});

export const catalogueOptions = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ q: z.string().max(180), limit: z.number().int().min(1).max(20) }))
  .handler(async ({ data }) => {
    const [{ searchProducts, products }, { readPublicCatalogueState }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server')]);
    const state = await readPublicCatalogueState();
    const hidden = new Set(state.overrides.filter(o => o.hidden).map(o => o.slug));
    const matches = data.q.trim() ? searchProducts(data.q) : products;
    return visibleSelection(matches, hidden, data.limit).map(p => ({ slug: p.slug, name: p.name }));
  });

export const cartPrices = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slugs: z.array(z.string().max(180)).max(500) }))
  .handler(async ({ data }) => {
    const { productBySlug } = await import('@/data/catalog');
    return [...new Set(data.slugs)].flatMap(slug => {
      const p = productBySlug(slug);
      return p ? [{ slug, price: p.price, discountPrice: p.discountPrice }] : [];
    });
  });

export const comparisonData = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ a: z.string().max(180), b: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ productBySlug, products }, { readPublicCatalogueState }, { withPrice, publicationIssues }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicCatalogueState();
    const items = [...new Set([data.a, data.b])].flatMap(slug => {
      const product = productBySlug(slug);
      const override = state.overrides.find(o => o.slug === slug);
      if (!product || override?.hidden) return [];
      const p = withPrice(product, override?.price);
      return [{ ...p, requiredAccessories: p.requiredAccessories.map(s => productBySlug(s)?.name ?? s) }];
    });
    const approved = state.pages.filter(p => p.kind === 'comparison' && publicationIssues(p, products).length === 0).map(p => ({ id: p.id, slug: p.slug, title: p.title }));
    return { items, approved };
  });