import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { mergedIntoProduct } from '@/data/product-redirects';
import { resolveRedirect } from './product-flags';
import { cardData, HOME_PRODUCT_SLUGS, visibleSelection } from './catalogue-selection';
import { withImportedBlurb, withImportedCopy } from './customer-copy';

export const homeProducts = createServerFn({ method: 'GET' }).handler(async () => {
  const [{ productBySlug }, { readPublicOverrides }, { withEdit }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
  const state = await readPublicOverrides();
  return HOME_PRODUCT_SLUGS.flatMap(slug => {
    const product = productBySlug(slug);
    const override = state.overrides.find(o => o.slug === slug);
    return !product || override?.hidden ? [] : [cardData(withEdit(withImportedBlurb(product, override?.content), override))];
  });
});

export const departmentProducts = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ id: z.enum(['networking', 'security', 'power']) }))
  .handler(async ({ data }) => {
    const [{ productsInCategory, categories, departmentById }, { readPublicOverrides }, { withEdit }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicOverrides();
    const d = departmentById(data.id);
    const cats = categories.filter(c => c.dept === data.id || d.shared.includes(c.slug));
    const counts = Object.fromEntries(cats.map(c => [c.slug, productsInCategory(c.slug).length]));
    const selected = [...new Set(cats.filter(c => c.dept === data.id && !c.canonical).flatMap(c => productsInCategory(c.slug)))].slice(0, 8);
    const popular = selected.flatMap(p => {
      const edit = state.overrides.find(o => o.slug === p.slug);
      return edit?.hidden ? [] : [cardData(withEdit(withImportedBlurb(p, edit?.content), edit))];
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
    const [{ productBySlug }, { readPublicOverrides }, { withEdit }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicOverrides();
    return [...new Set(data.slugs)].flatMap(slug => {
      const p = productBySlug(slug);
      // Only the "price switched off" state is applied here; staff prices keep coming from the live override list.
      return p ? [{ ...cardData(state.overrides.some(o => o.slug === slug && o.show_price === false) ? withEdit(p, { show_price: false }) : p), installation: p.installation }] : [];
    });
  });

export const productDetail = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ productBySlug, productsInCategory }, { readPublicCatalogueState }, { withEdit }, { brandForProduct }, { applyContent }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality'), import('@/data/brands'), import('./product-content')]);
    const base = productBySlug(data.slug);
    if (!base) return null;
    const state = await readPublicCatalogueState();
    const target = resolveRedirect(base.slug, state.overrides, slug => !!productBySlug(slug));
    if (target) return { redirectTo: target };
    const override = state.overrides.find(o => o.slug === base.slug);
    const filled = (c: unknown) => !!c && typeof c === 'object' && Object.keys(c).length > 0;
    // A merged listing keeps staff page edits saved under its old address until the kept page has its own.
    const inherited = filled(override?.content) ? undefined : state.overrides.find(o => filled(o.content) && mergedIntoProduct(base.slug).includes(o.slug));
    const p = withImportedCopy(applyContent(base, inherited?.content ?? override?.content), inherited?.content ?? override?.content);
    const find = (slugs: string[]) => slugs.flatMap(slug => {
      const product = productBySlug(slug), edit = state.overrides.find(o => o.slug === slug);
      return product && !edit?.hidden ? [cardData(withEdit(withImportedBlurb(product, edit?.content), edit))] : [];
    });
    const brand = brandForProduct(p);
    return { product: withEdit(p, override), evidence: state.evidence.find(e => e.slug === p.slug), hidden: override?.hidden === true, noindex: override?.noindex === true, brand: brand ? { slug: brand.slug } : null, required: find(p.requiredAccessories), recommended: find(p.recommendedAccessories), alternatives: find(p.alternatives), related: find(productsInCategory(p.category).filter(x => x.slug !== p.slug && !p.alternatives.includes(x.slug)).slice(0, 4).map(p => p.slug)) };
  });

export const categoryProducts = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ productsInCategory }, { readPublicOverrides }, { withEdit }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicOverrides();
    return productsInCategory(data.slug).flatMap(p => {
      const edit = state.overrides.find(o => o.slug === p.slug);
      return edit?.hidden ? [] : [withEdit(withImportedBlurb(p, edit?.content), edit)];
    });
  });

export const brandProducts = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ brandBySlug, productsForBrand, tierInfo }, { readPublicOverrides }, { withEdit }] = await Promise.all([import('@/data/brands'), import('./catalogue-state.server'), import('./seo-quality')]);
    const brand = brandBySlug(data.slug);
    if (!brand) return null;
    const state = await readPublicOverrides();
    const items = productsForBrand(brand).flatMap(p => {
      const edit = state.overrides.find(o => o.slug === p.slug);
      return edit?.hidden ? [] : [cardData(withEdit(withImportedBlurb(p, edit?.content), edit))];
    });
    return { brand, items, tier: tierInfo[brand.tier] };
  });

export const reviewedPage = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ slug: z.string().max(180), kind: z.enum(['collection', 'comparison']) }))
  .handler(async ({ data }) => {
    const [{ products, productBySlug }, { readPublicCatalogueState }, { withEdit, publicationIssues }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicCatalogueState();
    const page = state.pages.find(p => p.kind === data.kind && p.slug === data.slug);
    if (!page || publicationIssues(page, products).length || page.product_slugs.some(slug => state.overrides.some(o => o.slug === slug && o.hidden))) return null;
    const items = page.product_slugs.flatMap(slug => {
      const p = productBySlug(slug);
      if (!p) return [];
      const priced = withEdit(p, state.overrides.find(o => o.slug === slug));
      return [{ ...priced, requiredAccessories: priced.requiredAccessories.map(s => productBySlug(s)?.name ?? s) }];
    });
    return { page, items };
  });

export const comparisonData = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ a: z.string().max(180), b: z.string().max(180) }))
  .handler(async ({ data }) => {
    const [{ productBySlug, products }, { readPublicCatalogueState }, { withEdit, publicationIssues }] = await Promise.all([import('@/data/catalog'), import('./catalogue-state.server'), import('./seo-quality')]);
    const state = await readPublicCatalogueState();
    const items = [...new Set([data.a, data.b])].flatMap(slug => {
      const product = productBySlug(slug);
      const override = state.overrides.find(o => o.slug === slug);
      if (!product || override?.hidden) return [];
      const p = withEdit(product, override);
      return [{ ...p, requiredAccessories: p.requiredAccessories.map(s => productBySlug(s)?.name ?? s) }];
    });
    const approved = state.pages.filter(p => p.kind === 'comparison' && publicationIssues(p, products).length === 0).map(p => ({ id: p.id, slug: p.slug, title: p.title }));
    return { items, approved };
  });