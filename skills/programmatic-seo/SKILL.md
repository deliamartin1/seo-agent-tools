# Programmatic SEO Playbook

For building search pages at scale from structured data: location pages, integration pages, template/comparison pages, directory listings. Programmatic SEO works when every generated page answers a real query better than a hand-written page could at that scale — and fails, expensively, when it mass-produces thin pages Google treats as doorway spam. The order matters: prove the pattern on 10 pages before generating 10,000. The run is only done when the final report exists and every number in it was measured during the run.

## Preconditions

Do not start without all of these. If one is missing, say which and stop — do not guess it.

- **The data source** — the structured dataset the pages are generated from (locations, products, integrations, entities), with a named owner who keeps it accurate. Stale data at scale is a quality incident, not a content strategy.
- **One proven template** — a single hand-built page of this type that already ranks or converts, or a competitor's page that does. Generating an unproven template multiplies an unknown.
- **The query pattern** — the repeatable search pattern the pages target (e.g. "{service} in {city}", "{tool} vs {tool}"), with evidence the pattern has real demand: Search Console data, keyword data, or a competitor ranking on it.
- **Indexation budget** — a decision, in writing, for how many pages launch in wave 1 (recommended: 10–50) and what measured result unlocks wave 2.

## Evidence rule (read this first)

Every claim in the output must be backed by something actually observed in this run — the live generated page as fetched, the Search Console figures read, the dataset rows counted. Never report a page as unique that you did not diff against its siblings, a query pattern as high-demand that you did not measure, or an indexation rate you did not check. If a number isn't in the report, it didn't happen.

## Step 1 — Prove the query pattern

Before any generation, prove people search the pattern and Google rewards pages for it:

- [ ] Pull the pattern's demand: Search Console queries matching the pattern on any existing pages, or keyword-tool volume for 10 representative instances.
- [ ] Open the top 3 ranking pages for 3 representative instances. Record what data they show that a template must match or beat (unique facts, local data, media, tools).
- [ ] Kill the pattern here if the SERP is dominated by pages whose value is editorial (guides, journalism) rather than data — templates lose those fights.

Evidence to record: the pattern, the demand figures, the 3 SERP snapshots, and the go/no-go call with its reason.

## Step 2 — Design the template around unique data

A page earns its index slot with data its siblings do not have. For each page instance, list the fields that differ; if two instances differ only in a name, they are one page, not two.

- [ ] Every page carries at least 3 data points unique to its instance (local facts, real prices, real inventory, entity-specific detail) — verified against the dataset, not generated filler.
- [ ] Body copy is written as slots around the data, not spun text: no synonym-swapping, no "{city} is a great place for {service}" Mad Libs.
- [ ] Internal links connect each page to its parent hub and its nearest siblings (nearest by geography, category, or use case) — never an orphan, never a link farm footer.
- [ ] Each page gets a unique title, H1 and meta description composed from its unique fields — duplicates across instances are a launch blocker.

Evidence to record: the template, the field list per instance, and a diff of 3 sample instances showing the unique data on each.

## Step 3 — Generate the pilot wave

- [ ] Generate wave 1 only: 10–50 pages, one pattern, one template.
- [ ] Fetch 5 generated pages live and check them like a user: correct data, no placeholder text, no broken slots, page renders without the dataset's raw markup leaking.
- [ ] Submit the pilot URLs for indexing and add them to the sitemap as their own section so their performance can be read separately.

Evidence to record: the pilot URL list, the 5 fetched pages with their check results, the sitemap section.

## Step 4 — Measure before scaling

Wait for data — at minimum 2–4 weeks or 100+ impressions per page pattern, whichever comes first:

- [ ] Indexation rate of the pilot (Search Console Pages report, pilot sitemap section): below 50% indexed means the pattern has a quality problem — fix before scaling, never scale into it.
- [ ] Impressions and average position per page: a healthy pattern shows most pages earning impressions; a pattern where 5 pages earn everything and 45 earn nothing is a thin-content warning.
- [ ] Zero-click or zero-impression pages get a named cause (not indexed, indexed but no demand, demand but outranked) — "wait longer" is only acceptable with a date attached.

Evidence to record: indexation rate, the per-page table, the cause assigned to every zero page.

## Step 5 — Scale, prune, or kill

- [ ] Scale: indexation ≥ 70% and impressions spread across the pattern → generate the next wave (max 5× the pilot), same measurement rules.
- [ ] Prune: a sub-pattern (one geography, one category) dragging the average down gets noindexed or merged — dead weight taxes the whole domain's crawl budget.
- [ ] Kill: indexation < 50% after a genuine template fix attempt → take the pattern down. A failed pattern removed is a success of the process, not of the pages.

Evidence to record: the decision, the wave-2 URL count or the prune/kill list, and the date of the next measurement.

## Output format

One report per pattern, containing:

1. The pattern and the dataset behind it (source, row count, owner).
2. Pilot results: pages generated, indexation rate, impressions/position summary, the zero-page causes.
3. The scale / prune / kill decision with the numbers that forced it.
4. The template's unique-data fields and the 3-instance diff.
5. Open risks: data staleness, near-duplicate clusters, crawl-budget cost — each with its next check date.
