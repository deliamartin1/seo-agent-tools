# GSC Buyer-Intent Regex

Your Search Console query list is mostly noise. This filter isolates the queries from people with a wallet out — the ones worth building content for. Used in production on frinjo.me and usaattorneys.company.

This skill is the standalone form of the Keyword Research Agent's BOFU Content Finder check in `agents/SKILL.md` (bottom-of-funnel queries: cost, price, best, vs, near me, hire). It runs the same steps in the same order, with the same evidence rules, so its findings merge cleanly into the orchestrator's report and into the [content-clusters skill](../content-clusters/SKILL.md).

## Preconditions — confirm before you start

- [ ] You have access to the site's Google Search Console property (Performance → Search results).
- [ ] The property has query data — a brand-new property with no impressions yet has nothing to filter; note that and stop.
- [ ] Date range set to **Last 3 months** — shorter windows hide the pattern on low-traffic sites.
- [ ] You can export or screenshot the Queries table (filtered and unfiltered) — the evidence for every later step comes from those two captures.

## The regex

In Google Search Console → Performance → Search results → click the filter on the **Queries** table → choose **Custom (regex)** → "Matches regex":

```
\b(buy|shop|order|pricing|price|cost|hire|book|schedule|reserve|near me|in stock|available|same day|best|vs|review|reviews|alternative|alternatives|deal|discount)\b
```

(The word boundaries matter — without them, "vs" and "cost" match inside unrelated words and half your list is garbage.)

## Evidence rule (read this first)

Every claim in the output must be backed by one of the two captures — the unfiltered Queries table and the filtered one. Record the unfiltered totals before you filter (Step 1); never report an opportunity from memory or from a filtered view alone. If a number is not in a capture, it is not in the report.

## Step 1 — Record the unfiltered totals first

Before you filter anything, capture the baseline the opportunity statement needs.

- [ ] Date range is **Last 3 months**.
- [ ] Queries table unfiltered: record total queries, total impressions, total clicks.
- [ ] Screenshot or export the unfiltered table — you will compare against it in Step 7.

Evidence: the unfiltered totals (query count, impressions, clicks) and the unfiltered export/screenshot, from this run.

## Step 2 — Apply the regex on Queries

- [ ] In Performance → Search results, open the filter on the **Queries** table.
- [ ] Choose **Custom (regex)** → **Matches regex** and paste the regex above exactly.
- [ ] Confirm the filter is active on the Queries table (the table shrinks and the filter chip shows the regex).
- [ ] Sort by **impressions**. Clicks will be near zero on a young site; impressions are the signal.

Evidence: the filtered Queries table as displayed, with the regex filter visibly applied.

## Step 3 — Capture the filtered evidence

- [ ] Screenshot or export the filtered table.
- [ ] Record the filtered totals: filtered query count, filtered impressions, filtered clicks.
- [ ] Keep both captures (filtered AND unfiltered) — context matters; a filtered list without its baseline is not evidence.

Evidence: the filtered export/screenshot and the filtered totals, from this run.

## Step 4 — Cluster the results by intent theme

Do not report the raw query list. Group by what the searcher wants, not by literal string.

- [ ] Group every filtered query into an intent theme (e.g. a cost theme, a comparison theme, a "near me" theme).
- [ ] Record per cluster: query count, total impressions, total clicks, and the average position range.
- [ ] A cluster is only a cluster if it has more than one query — a single query is a straggler (Step 5) or latent demand (Step 6), not a cluster.

Evidence: the cluster list with per-cluster counts, impressions, and position ranges, computed from the filtered table in Step 3.

Real example (attorney directory, from production): 19 filtered queries collapsed into two clusters — business-lawyer cost (~40 impressions) and divorce-lawyer cost (~24) — which became the top two content priorities. Hand those clusters to the [content-clusters skill](../content-clusters/SKILL.md) for validation before any page is written.

## Step 5 — Hunt near-page-1 stragglers

- [ ] List every filtered query at average position **8–25**.
- [ ] For each, note its impressions and clicks — a straggler with steady impressions is a quick win: one expanded page can move it into click range.
- [ ] Check which page currently serves it (Pages tab) before recommending a new page — expanding the existing ranking page protects an asset a new URL would throw away.

Evidence: the straggler list (query, position, impressions, clicks, serving page), from the filtered table.

Real examples (from production): "which health insurance is best in pakistan" at 8.0 and a comparison query at 10.0, on an otherwise quiet site.

## Step 6 — Flag latent demand

- [ ] List every filtered query at average position **60+** with steady impressions.
- [ ] Read it as latent demand, not failure: Google is testing you on the topic; build the definitive page.
- [ ] Do not report these as "failing" queries — position 60+ with impressions means the association exists and the content is under-built.

Evidence: the latent-demand list (query, position, impressions), from the filtered table.

## Step 7 — State the opportunity honestly

- [ ] Compare filtered vs. unfiltered totals from Steps 1 and 3.
- [ ] Write the opportunity as one sentence with the real numbers: filtered queries out of total queries, filtered impressions out of total impressions, filtered clicks.
- [ ] Never report the filtered numbers without the unfiltered baseline beside them.

Evidence: the filtered-vs-unfiltered comparison and the opportunity sentence, with the numbers from this run.

Real example (from production): "19 of 114 queries carry buyer intent; they hold 67 of 314 impressions and 0 clicks — that's the gap to close."

## Step 8 — Hand off

- [ ] Clusters from Step 4 go to the [content-clusters skill](../content-clusters/SKILL.md) for validation (its Step 1 mines the same GSC export; its Step 4 decides build order: expand existing ranking pages first, flagships next, spin-offs last).
- [ ] Stragglers from Step 5 go to the On-Page SEO Agent (or the page owner) as expand-the-existing-page tasks, not new-page tasks.
- [ ] Latent demand from Step 6 goes to the Keyword Research Agent / Content Brief Agent as new-page candidates.

Evidence: the handoff list naming, for each cluster/straggler/latent-demand item, where it went and why.

## Output format

An agent given only this file must return exactly this report — no extra sections, no missing ones. Every number in it comes from this run's captures (Steps 1–3); a number without a capture behind it is not reported.

```markdown
## GSC Buyer-Intent Regex — <site> — <date range>
### Totals
- Unfiltered: NN queries, NN impressions, NN clicks
- Filtered (buyer intent): NN queries, NN impressions, NN clicks
- Opportunity: "<filtered> of <total> queries carry buyer intent; they hold <filtered> of <total> impressions and <filtered> clicks — that's the gap to close."
### Clusters
| # | Intent theme | Queries | Impressions | Clicks | Avg position |
|---|--------------|---------|-------------|--------|--------------|
### Near-page-1 stragglers (position 8–25)
| Query | Position | Impressions | Clicks | Serving page |
|-------|----------|-------------|--------|--------------|
### Latent demand (position 60+, steady impressions)
| Query | Position | Impressions |
|-------|----------|-------------|
### Handoff
- <cluster/straggler/item> → <content-clusters / On-Page / Keyword Research> — <why>
```

## Traps

- Don't judge by clicks on a small site — positions 50–90 generate impressions, not clicks, and the regex view will look empty if you sort by clicks.
- Long-tail cost/price queries are often served by your *guide* pages, not your homepage. Check the Pages tab with the same regex mindset before concluding a page "isn't working."
- Don't apply the regex to the Pages table by mistake — the filter belongs on Queries. A filtered Pages table is not buyer intent.
- Don't report a cluster from a single query — one query is a straggler or latent demand, not a theme.
- Don't invent totals. If the export is missing, say so and re-export; never estimate the filtered or unfiltered counts.
