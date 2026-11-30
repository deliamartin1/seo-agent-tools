# Ecommerce SEO Checklist

For stores that sell online: category pages that carry the revenue, product pages that must outrank marketplaces, and the faceted-navigation traps that quietly eat crawl budget. The order matters — money pages first, catalogue hygiene second, content last. The run is only done when the final report exists and every number in it was measured during the run.

## Preconditions

Do not start without all of these. If one is missing, say which and stop — do not guess it.

- **The revenue order** — the categories and products ranked by actual sales or margin, from the store's own data. SEO effort follows money, not catalogue order; without the ranking, say so and work from traffic data instead, flagged as a substitute.
- **Platform access** — the store admin or codebase, enough to change templates, canonicals, and navigation. Audit-only access produces a gap list, not fixes.
- **Search Console access** for the store domain — ecommerce problems (index bloat, dead product pages) are diagnosed from its data, not guessed.
- **The catalogue facts** — product count, category depth, whether filters/sorts create URLs, and how out-of-stock products are currently handled.

## Evidence rule (read this first)

Every claim in the output must be backed by something actually observed in this run — the live category or product page as fetched, the Search Console figure read, the index count counted. Never report a canonical as correct that you did not fetch, a category as optimised that you did not open, or a traffic figure you did not measure. If a number isn't in the report, it didn't happen.

## Step 1 — Money pages first

- [ ] Open the top 5 revenue categories live. Each needs: a unique H1, real buying-guide copy above or below the grid (not a keyword paragraph), and the products Google expects for the query (check the SERP's product mix).
- [ ] Check each money category's indexation and its top queries in Search Console — a category ranking for its product names instead of its category term has an intent problem, not a content problem.
- [ ] Product pages for the top 20 sellers: unique descriptions (never the manufacturer's feed text verbatim), Product schema with price/availability that matches the page, and reviews marked up where they genuinely exist.

Evidence to record: the 5 categories with their checks, the top-20 product list with schema/description status per product.

## Step 2 — Facets, filters, and crawl traps

- [ ] Crawl or sample the filter/sort URL space: colour × size × sort × page combinations. Count how many are indexable; the correct number for most stores is a small, deliberate allowlist (the combinations people actually search, e.g. "red dresses"), everything else canonicalised or noindexed.
- [ ] Search-results pages, wishlist/compare URLs, and session-parameter URLs must never be indexable — verify each with a live fetch, not the robots.txt alone.
- [ ] Pagination: category pages paginate with crawlable links and self-referencing canonicals per page — a canonical from page 2 to page 1 throws away every product only page 2 lists.

Evidence to record: the facet URL count before/after, the allowlist, and the fetched proof for each trap class.

## Step 3 — Dead and out-of-stock products

- [ ] Out-of-stock products: keep the page live (with schema availability updated) while the product may return — it keeps its links and rankings; redirect only when permanently discontinued, and then to the nearest equivalent product or parent category, never the homepage.
- [ ] Discontinued products with no equivalent: a genuine 404/410 is correct — but first check Search Console for backlinks or traffic worth a redirect.
- [ ] Seasonal products (the classic case) keep their URL year-round; re-activating last year's URL beats minting a new one every season.

Evidence to record: the out-of-stock rule in force, the redirect list with destinations, the 404 list with its backlink check.

## Step 4 — Structured data and feeds

- [ ] Product, Offer, Review/AggregateRating, BreadcrumbList and ItemList (categories) schema validated on one page of each type — price and availability in the markup must match the rendered page exactly; a mismatch is a manual-action risk, not a nit.
- [ ] The Merchant Center / shopping feed carries the same prices, availability and titles as the site; feed-site drift is the most common silent revenue leak in ecommerce SEO.
- [ ] Image URLs in schema and feeds are the large, current product images — the ones that win the image pack and the free listings.

Evidence to record: the validation result per page type, the feed-vs-site spot check (10 products, field by field).

## Step 5 — Report

Close the run with the report below, then schedule the two standing checks: money-page positions monthly, facet/index counts quarterly — ecommerce catalogues rot continuously, so a one-off audit decays.

## Output format

One report per store, containing:

1. Money pages: the top categories and products checked, with per-item status and the fixes shipped.
2. Crawl traps: facet/indexable URL counts before and after, the allowlist, the trap classes verified by fetch.
3. Dead-product handling: the rule in force, redirects shipped, 404s confirmed safe.
4. Schema and feed: validation results per page type, the 10-product feed-vs-site comparison.
5. Baselines for the standing checks: money-page positions and index counts as measured this run, with the next check dates.
