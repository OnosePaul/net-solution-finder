<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules

- TypeScript includes only `bun-types/test` for Bun test APIs, not Bun runtime globals, so test declarations cannot alter browser/Worker fetch signatures.

- Performance: same-site variable fonts and responsive hero media retain existing branding; the speed-test component is outside route modules so store visits do not eagerly load its interactive code.
- Global RPC bearer attachment uses `lazyAttachAuth` in `src/start.ts`, intentionally replacing the generated eager attacher with equivalent session/header behavior; keep CSRF and authentication intact while loading the account SDK only on use.

- AI solution advice streams through the AI SDK Responses boundary with catalogue-search tools; anonymous transcript capabilities are hashed server-side and saved conversations have staff-only RLS reads, keeping customer transcripts out of public access.
- AI proposed packages come from a recommendation tool validated against that turn's searched catalogue with quantity-aware budget totals; Add all to cart rechecks current prices, hidden state and country verification, while support handoffs include product links without implying a booking or proven compatibility.

- Budget shopper uses catalogue-derived priced options and a pure budget-cap helper; selections are enquiry shortlists, not automatic compatible system bundles, so unverified compatibility and ancillary costs are never assumed.

- `src/data/catalog.ts` owns product assembly and search; `catalog-metadata.ts` owns lightweight taxonomy/types/facets and `product-pricing.ts` owns formatting/override reads, so shared chrome never imports the full product graph.
- Shared/home/department/product/category/brand/comparison reads use bounded server-function DTOs and Query hydration; comparison searches return at most 20 names and selections stay in URL parameters, preserving SSR and keyboard access without catalogue-wide dropdown DOM.
- Cart state lives in `src/lib/cart.tsx` React context, persisted to localStorage — no backend orders yet.
- Checkout awaits lead persistence through `saveCheckoutOrder` before success, cart clearing and saved-order analytics; failed/rejected saves retain cart and form for retry, and confirmed orders use an explicit full-message WhatsApp link to avoid async popup blocking.
- Category slugs stay at root via `src/routes/$category.tsx`; filters stay local to avoid thin indexable URLs.
- Category-specific extender buying content uses `ExtenderBuyingGuide` on the existing category route; catalogue-derived price ranges and crawlable links avoid competing keyword pages.
- `src/lib/analytics.ts` keeps local search logs alongside sanitized commercial measurement.
- Catalogue: categories carry `dept` + `sub` (subgroup) in `src/data/catalog.ts`; products live in `src/data/products.ts`; planned content (solutions, industries, guides, services) in `src/data/site.ts` — keeps SEO slugs flat while grouping navigation.
- Department safety notices live on the department and render via `SafetyNotices dept=...` — one source for mandatory warnings.
- Country availability: `src/data/countries.ts` + `useCountry()`; products list verified `countries` and add-to-cart is disabled elsewhere — never show unverified availability.
- Business, installation and checkout requests save to the `leads` table (anon insert only, staff read/update via `user_roles`) and also open WhatsApp; `/admin` is the sales workflow. First signed-in user can claim admin via `claim_first_admin()`.
- Solution, industry and bundle content lives in `src/data/solutions.ts`, `industries.ts`, `bundles.ts`; detail pages are `/solutions/$slug` and `/industries/$slug` — data-driven so admin can later replace the files with a database.
- Find My Solution, CCTV builder and solar calculator are rule-based client tools (no AI) — per brief, until customer data exists.
- Brands live in `src/data/brands.ts` with tier 1 consumer / 2 professional / 3 enterprise; tier-3 and `quoteOnly` products never go through retail checkout — keeps enterprise sales in the quote workflow.
- Imported ranges use neutral catalogue/builder modules with FAQs. Never expose supplier identities; hide unverified stock and quote missing prices.

- Power range: `src/data/power-catalogue.ts` (generated rows) and `solar-catalogue.ts` + `src/data/products-power.ts` (templated descriptions, buying warnings, 4 AEO FAQs) — keeps supplier data neutral and stock omitted.
- Pricing: all prices round to the nearest ₦1,000 in `src/data/catalog.ts`; live-reviewed prices (3% below highest trusted Nigerian listing) live in `src/data/price-review.ts` and override source rows — one place to refresh market prices.
- Missing-price marketplace reviews use a separate exact-slug USD map and `marketplace-price-rules.ts`, applied after catalogue imports; source evidence stays outside public data and staff overrides retain priority — prevents vendor disclosure and accidental repricing of existing priced listings.
- Networking imports use neutral rows and shared builders; `products-networking-import.ts` adds category cautions and hosted photos without treating spreadsheet stock as verified availability.
- Speed test lives at /speed-test (served at fast.wifistore.ng via host check in __root beforeLoad); measurement/ISP/readings endpoints are under /api/public/speed and readings are stored server-side only in speed_readings (no client policies) — keeps contributions anonymous and rate-limited.
- Staff dashboard is `/admin` (layout `src/routes/admin.tsx`, children `admin.*.tsx`, no store chrome); price/hide edits live in `product_overrides` and are applied over catalogue files through `effectivePrice`/`isHidden` via `OverridesProvider` — catalogue files stay the source of truth, the dashboard only overrides.
- Dashboard articles live in the `articles` table and publish at `/articles/$slug` (public server fn with publishable client); staff roles are granted by email through `set_staff_role()` (admin only).
- Staff email selection uses bounded `search_staff_accounts()` with an in-function admin check; role changes still use `set_staff_role()`, so account discovery and grants never rely on client permissions.
- Staff invitations verify the caller's admin role before using the server-only account client; emails return to the canonical public invitation page, and partial role-save failures must never claim staff access succeeded.
- Business-networking price-list rows live in `src/data/business-catalogue.ts` (same row shape as networking, optional overview) and render through `products-networking.ts` templates — one generator for all networking imports.
- October imports live in `october-catalogue.ts` (CCTV/access list in `cctv-catalogue.ts`, split into security, networking and power rows) and reuse the networking/power builders through `products-october.ts`; photos import asset pointers through `october-images.ts`, preserving existing photos and URLs when matching older listings.
- Product evidence and reviewed search pages live in public.product_evidence and public.seo_pages, managed at /admin/seo; the database and shared publication gate reject incomplete reviews so feature pages cannot scale from unverified tags.
- Public catalogue loaders read safe overrides and evidence through publicCatalogueState before rendering; shared SEO helpers produce price answers and Product markup from the same effective data so crawler and customer prices agree.
- Category and brand pagination uses validated page search parameters with self-canonicals; all other filter selections remain local state to avoid indexing filter combinations.
- Sanitized commerce_events records path, page type, event and referral channel only; saved-lead events occur after successful lead insertion, keeping WhatsApp clicks distinct from enquiries and revenue.
- Dynamic sitemap URLs derive from catalogue and published content, excluding aliases and hidden items; public database lists use ordered pagination and fail closed rather than return partial XML. Preserve historical dates of unknown provenance, add new dates only from page-specific timestamps.
- Enterprise list rows live in src/data/enterprise-catalogue.ts (NetworkingRow + per-slug templates) built by products-networking.ts — one builder for all networking imports.
- MikroTik model-only additions use products-mikrotik.ts over the shared networking builder with model-specific facts and hosted manufacturer photos; unknown prices and countries remain quote-only and unverified rather than assumed.
- Ubiquiti model additions use ubiquiti-catalogue.ts and products-ubiquiti.ts with exact colour/length/package variants and manufacturer evidence in ubiquiti-sources.ts; device-type guidance prevents accessories being sold as cameras, radios or UPS units.
- Ruijie/Reyee model additions use ruijie-catalogue.ts and products-ruijie.ts over the shared networking builder, with exact-model manufacturer evidence in ruijie-sources.ts; revisions stay distinct and accessories use device-specific guidance rather than router or backup-power claims.
- Stock: product files never set stock counts (catalog.ts strips them) and schema omits availability unless supplier evidence confirms it; exact-model photos for priority products live in `src/data/verified-photos.ts`, published as absolute URLs — keeps Google data matched to verified facts.
- SIM-category buyer guidance (MiFi, 5G routers and USB modems) lives in `src/components/cellular-buying-guide.tsx`; every category emits CollectionPage/ItemList markup from the visible page of products.
- Priority-page differentiation stays in existing category guidance and catalogue/guide records; scenario-specific diagnosis and system dependencies add useful answers without creating competing URLs or implying original testing.
- Product copy uniqueness: templated/duplicated `benefit`, `overview`, `whoFor` and `beforeYouBuy` are replaced at the end of the `products` chain in `catalog.ts` via `deriveCopyPlan` in `src/data/product-copy.ts`, which rebuilds them from each product's own specs, labels and bestFor data — new imports must stay data-driven (no shared template sentences) or the dedupe logic re-flags them.
- Exact-model editorial router content is applied after copy derivation through `router-content.ts`, without commercial or URL/image fields; factual card summaries are projected server-side, preserving small client DTOs and preventing generic family data from implying verified regional compatibility.
- `commerce-policy.ts` owns common delivery estimates and disjoint shipping regions; return markup links the conditional policy without inventing a finite return window, return fees, handling times or delivery fees.
- Controlled impression-led enrichments use `priority-product-content.ts` after generic derivation; exact manufacturer sources accompany the batch without altering prices, SKUs, URLs or unverified images.
- Targeted editorial batches use lightweight `targeted-page-content.ts` for page metadata/guidance and constrained technical-only patches in `targeted-product-content.ts` after copy derivation; internal verification gaps stay in `targeted-product-verification.ts`, preventing editorial work from changing commercial identities or shipping unsupported model claims.
- Staff product-page edits live in `product_overrides.content` (jsonb) and are merged in `productDetail` through `sanitizeContent`/`applyContent` in `src/lib/product-content.ts`; only whitelisted content fields apply, so edits never change price, slug or hidden state.
- Staff-uploaded product photos go to the private `product-images` bucket (public buckets are blocked by the workspace) and are served through `/api/public/product-image/$` with long caching; uploads/edits are staff-only via storage policies.
- Product change history is written only by a database trigger on `product_overrides` into `product_edit_log` (admin-only read, no client writes) and shown at `/admin/product-history`; any new way of saving product edits must go through `product_overrides` so it is recorded with the signed-in staff member.
- Renamed/merged product slugs live in `product-redirects.ts`; the product loader throws a real 301, renames keep `stableProductKey` copy seeding and inherit old-slug staff edits; same-product pairs go to the owner, never auto-merged.
