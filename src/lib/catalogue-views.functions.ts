import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { mergedIntoProduct } from '@/data/product-redirects';
import { cardData, HOME_PRODUCT_SLUGS, visibleSelection } from './catalogue-selection';

export const homeProducts = createServerFn({ method: 'GET' }).handler(async () => {
  const [{ productBySlug }, { readPublicOverrides }, { withPrice }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
  const state = await readPublicOverrides();
  return HOME_PRODUCT_SLUGS.flatMap(slug => {
    const product = productBySlug(slug);
    const override = state.overrides.find(o => o.slug === slug);
    return !product || override?.hidden ? [] : [cardData(withPrice(product, override?.price))];
  });
});

export const departmentProducts = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ id: z.enum(['networking', 'security', 'power']) }))
  .handler(async ({ data }) => {
    const [{ productsInCategory, categories, departmentById }, { readPublicOverrides }, { withPrice }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicOverrides();
    const d = departmentById(data.id);
    const cats = categories.filter(c => c.dept === data.id || d.shared.includes(c.slug));
    const counts = Object.fromEntries(cats.map(c => [c.slug, productsInCategory(c.slug).length]));
    const selected = [...new Set(cats.filter(c => c.dept === data.id && !c.canonical).flatMap(c => productsInCategory(c.slug)))].slice(0, 8);
    const popular = selected.flatMap(p => {
      const edit = state.overrides.find(o => o.slug === p.slug);
      return edit?.hidden ? [] : [cardData(withPrice(p, edit?.price))];
    });
    return { counts, popular };
  });

export const catalogueOptions = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ q: z.string().max(180), limit: z.number().int().min(1).max(20) }))
  .handler(async ({ data }) => {
    const [{ searchProducts, products }, { readPublicOverrides }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server')]);
    const state = await readPublicOverrides();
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
      return p ? [{ ...cardData(p), installation: p.installation }] : [];
    });
  });

export const productDetail = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ productBySlug, productsInCategory }, { readPublicCatalogueState }, { withPrice }, { brandForProduct }, { applyContent }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality'), import('@/data/brands'), import('./product-content')]);
    const base = productBySlug(data.slug);
    if (!base) return null;
    const state = await readPublicCatalogueState();
    const override = state.overrides.find(o => o.slug === base.slug);
    // A merged listing keeps staff page edits saved under its old address until the kept page has its own.
    const inherited = override?.content ? undefined : state.overrides.find(o => o.content && mergedIntoProduct(base.slug).includes(o.slug));
    const p = applyContent(base, override?.content ?? inherited?.content);
    const find = (slugs: string[]) => slugs.flatMap(slug => {
      const product = productBySlug(slug), edit = state.overrides.find(o => o.slug === slug);
      return product && !edit?.hidden ? [cardData(withPrice(product, edit?.price))] : [];
    });
    const brand = brandForProduct(p);
    return { product: withPrice(p, override?.price), evidence: state.evidence.find(e => e.slug === p.slug), hidden: override?.hidden === true, brand: brand ? { slug: brand.slug } : null, required: find(p.requiredAccessories), recommended: find(p.recommendedAccessories), alternatives: find(p.alternatives), related: find(productsInCategory(p.category).filter(x => x.slug !== p.slug && !p.alternatives.includes(x.slug)).slice(0, 4).map(p => p.slug)) };
  });

export const categoryProducts = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ productsInCategory }, { readPublicOverrides }, { withPrice }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicOverrides();
    return productsInCategory(data.slug).flatMap(p => {
      const edit = state.overrides.find(o => o.slug === p.slug);
      return edit?.hidden ? [] : [withPrice(p, edit?.price)];
    });
  });

export const brandProducts = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ brandBySlug, productsForBrand, tierInfo }, { readPublicOverrides }, { withPrice }] = await Promise.all([import('@/data/brands'), import('./catalogue-state.server'), import('./seo-quality')]);
    const brand = brandBySlug(data.slug);
    if (!brand) return null;
    const state = await readPublicOverrides();
    const items = productsForBrand(brand).flatMap(p => {
      const edit = state.overrides.find(o => o.slug === p.slug);
      return edit?.hidden ? [] : [cardData(withPrice(p, edit?.price))];
    });
    return { brand, items, tier: tierInfo[brand.tier] };
  });

export const reviewedPage = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180), kind: z.enum(['collection', 'comparison']) }))
  .handler(async ({ data }) => {
    const [{ products, productBySlug }, { readPublicCatalogueState }, { withPrice, publicationIssues }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicCatalogueState();
    const page = state.pages.find(p => p.kind === data.kind && p.slug === data.slug);
    if (!page || publicationIssues(page, products).length || page.product_slugs.some(slug => state.overrides.some(o => o.slug === slug && o.hidden))) return null;
    const items = page.product_slugs.flatMap(slug => {
      const p = productBySlug(slug);
      if (!p) return [];
      const priced = withPrice(p, state.overrides.find(o => o.slug === slug)?.price);
      return [{ ...priced, requiredAccessories: priced.requiredAccessories.map(s => productBySlug(s)?.name ?? s) }];
    });
    return { page, items };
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