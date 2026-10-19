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

- Catalogue data lives in `src/data/catalog.ts` (categories, products, search synonyms, filter facets) — single source of truth until a database backs the store.
- Cart state lives in `src/lib/cart.tsx` React context, persisted to localStorage — no backend orders yet.
- Category pages use SEO slugs at the root via `src/routes/$category.tsx`; filters are component state, not URL params, to avoid thin indexable filter URLs.
- Store events are logged locally via `src/lib/analytics.ts` so "searches with no results" reporting works before analytics is connected.
- Catalogue: categories carry `dept` + `sub` (subgroup) in `src/data/catalog.ts`; products live in `src/data/products.ts`; planned content (solutions, industries, guides, services) in `src/data/site.ts` — keeps SEO slugs flat while grouping navigation.
- Department safety notices live on the department and render via `SafetyNotices dept=...` — one source for mandatory warnings.
- Country availability: `src/data/countries.ts` + `useCountry()`; products list verified `countries` and add-to-cart is disabled elsewhere — never show unverified availability.
- Business, installation and checkout requests save to the `leads` table (anon insert only, staff read/update via `user_roles`) and also open WhatsApp; `/admin` is the sales workflow. First signed-in user can claim admin via `claim_first_admin()`.
- Solution, industry and bundle content lives in `src/data/solutions.ts`, `industries.ts`, `bundles.ts`; detail pages are `/solutions/$slug` and `/industries/$slug` — data-driven so admin can later replace the files with a database.
- Find My Solution, CCTV builder and solar calculator are rule-based client tools (no AI) — per brief, until customer data exists.
- Brands live in `src/data/brands.ts` with tier 1 consumer / 2 professional / 3 enterprise; tier-3 and `quoteOnly` products never go through retail checkout — keeps enterprise sales in the quote workflow.
- Imported ranges use neutral catalogue/builder modules with FAQs. Never expose supplier identities; hide unverified stock and quote missing prices.

- Power range: `src/data/power-catalogue.ts` (generated rows) + `src/data/products-power.ts` (templated descriptions, buying warnings, 4 AEO FAQs) — keeps supplier data neutral and stock omitted.
- Pricing: all prices round to the nearest ₦1,000 in `src/data/catalog.ts`; live-reviewed prices (3% below highest trusted Nigerian listing) live in `src/data/price-review.ts` and override source rows — one place to refresh market prices.
- Imported networking ranges use `networking-catalogue.ts` rows plus `products-networking.ts` category templates; supplied prices round globally, and availability stays unverified.
- Speed test lives at /speed-test (served at fast.wifistore.ng via host check in __root beforeLoad); measurement/ISP/readings endpoints are under /api/public/speed and readings are stored server-side only in speed_readings (no client policies) — keeps contributions anonymous and rate-limited.
- Staff dashboard is `/admin` (layout `src/routes/admin.tsx`, children `admin.*.tsx`, no store chrome); price/hide edits live in `product_overrides` and are applied over catalogue files through `effectivePrice`/`isHidden` via `OverridesProvider` — catalogue files stay the source of truth, the dashboard only overrides.
- Dashboard articles live in the `articles` table and publish at `/articles/$slug` (public server fn with publishable client); staff roles are granted by email through `set_staff_role()` (admin only).
- Business-networking price-list rows live in `src/data/business-catalogue.ts` (same row shape as networking, optional overview) and render through `products-networking.ts` templates — one generator for all networking imports.
- October imports live in `october-catalogue.ts` and reuse the networking/power builders through `products-october.ts`; photos import asset pointers through `october-images.ts`, preserving existing photos and URLs when matching older listings.
