# Product SEO safeguard audit — 2026-11-22

Scope: source-code inspection of product route, canonical helper, Product JSON-LD, sitemap handler, robots directives and FAQ correction. This is **not** a live Google Search Console audit.

## Confirmed in repository
- Product route `/product/$slug` uses `pageHead(..., /product/{slug})` and the `pageHead` helper emits an absolute canonical URL at `https://wifistore.ng`.
- Product pages emit Product and BreadcrumbList JSON-LD. Product offers omit unverified stock availability; quotation-only items omit zero-price offers.
- Hidden product overrides produce `noindex` in the product route and are excluded from the sitemap.
- `public/robots.txt` allows crawlers and points to `https://wifistore.ng/sitemap.xml`.
- Sitemap uses `products` from the catalogue and includes non-hidden `/product/{slug}` paths. Its database reads paginate through all results rather than silently truncating at 1000.
- PR #10 fixed model-inappropriate FAQs and added regression coverage; successful build and merge confirmed.

## Risks and follow-up checks
1. **Live access unverified:** attempts to retrieve `/sitemap.xml`, `/robots.txt` and `/product/tp-link-c24` through the available web retrieval failed. Check the deployed origin with an HTTP client or browser and verify 200 responses, canonical and JSON-LD in rendered HTML.
2. **Sitemap dependency:** missing Supabase configuration or failed database reads return HTTP 503. Check production environment, response status, XML validity and Google Search Console sitemap fetch status. Preserve fail-closed behavior rather than publishing partial URLs.
3. **Indexing is not guaranteed:** verify URL Inspection for a sample of imported products, including `/product/tp-link-c24`, `/product/tp-link-td-w9960`, `/product/tp-link-tl-wa1201`, `/product/tp-link-eap115` and `/product/mikrotik-crs309-1g-8s`. Record Google-selected canonical, crawl/index status, and any duplicate or soft-404 classification.
4. **Structured-data validation:** test live pages in Google Rich Results Test and inspect Product/Offer, merchant listings, shipping and return warnings. Source code presence does not establish rendered validity.
5. **FAQ structured data:** the route emits FAQPage markup for non-editorial products. Verify that questions and answers are visibly rendered, accurate and not duplicated; FAQ rich-result eligibility is restricted and should not be treated as a ranking or appearance guarantee.
6. **Canonical consistency:** confirm production host and redirects resolve `www`, `http`, query variants and trailing slashes to the chosen canonical, without loops or duplicate indexable URLs.
7. **Indexability vs quality:** audit whether imported product pages have unique helpful content, working product imagery, internal links and clear availability. Build success is not a substitute for visual QA.
8. **Search Console:** review Pages/Indexing and Sitemaps reports, submit priority URLs for inspection only after deployment, and compare indexed URLs with the sitemap.

## Release gate before catalogue expansion
- PR #10 merged with green CI: **done**.
- Repository-level canonical, Product JSON-LD, sitemap and robots inspection: **done**.
- Live HTML, sitemap HTTP response, robots response, rich results and Search Console verification: **pending**.
- Do not claim live SEO compliance or indexing until those pending checks are complete.

Relevant files: `src/routes/product.$slug.tsx`, `src/components/page-bits.tsx`, `src/lib/seo-quality.ts`, `src/routes/sitemap[.]xml.tsx`, `public/robots.txt`, `src/data/products-networking-import.ts`.
