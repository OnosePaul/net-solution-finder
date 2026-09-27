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
- Store is organised into three departments (`departments` in `src/data/catalog.ts`) over category groups; department pages are static routes sharing `src/components/department-page.tsx` — keeps SEO slugs flat while grouping navigation.
- Department safety notices (solar disclaimer, installer, privacy law) live on the department and render via `SafetyNotices` on department, category and product pages — one source for mandatory warnings.
