# Local SEO Checklist

For businesses that win customers from a place: law firms, clinics, trades, stores. The order matters — profile first, citations second, reviews always. Run the steps in order, for one business at a time. The run is only done when the Step 5 report exists and every number in it was measured during the run.

## Preconditions

Do not start without all of these. If one is missing, say which and stop — do not guess it.

- **The business facts as they should appear everywhere** — real-world business name, address, phone, website. Step 2 turns these into the canonical NAP; if the facts themselves are undecided, there is nothing to make consistent yet.
- **Single-location or multi-location** — this decides the profile landing URL rule in Step 4, so settle it before starting.
- **Access to the Google Business Profile** (owner or manager). Without it you can audit the public profile but not fix it — record the Step 1 items you could not change as gaps, do not report them as checked.
- **Access to the website** — Step 4 checks location pages and `LocalBusiness` schema on the live site. Without it, Step 4 is a gap list, not a check.

## Evidence rule (read this first)

Every claim in the output must be backed by something actually observed in this run — the live profile as opened, a listing page fetched, a review count counted, a GBP insights figure read. Never report a field as correct that you did not see, a listing as fixed that you did not re-open, or a number you did not measure. If a number isn't in the report, it didn't happen.

## Step 1 — Google Business Profile

Open the live profile first and record it as it stands — primary category, business name, address, phone, hours, website, services list, photos, Q&A, attributes. That baseline is the evidence every change below is measured against. Then work the profile itself:

- [ ] **Primary category** is the most specific one available (e.g. "Divorce lawyer", not "Lawyer"; "Plumber", not "Contractor"). Add every legitimate secondary category.
- [ ] Business name = the real-world name. No keyword stuffing ("Best Cheap Plumber NYC") — it's a suspension risk and it doesn't work anymore.
- [ ] Address, phone, hours, website — exactly correct. Mark service areas if the business goes to customers.
- [ ] **Services list** filled in, one entry per service, with descriptions. This is free keyword surface most profiles leave empty.
- [ ] Photos: storefront/office, team, work — real photos, refreshed occasionally, beat stock every time.
- [ ] Q&A: seed the 5 questions customers actually ask (cost, timing, areas served) and answer them yourself.
- [ ] Attributes (women-led, wheelchair accessible, payment types…) — all that apply.

Evidence to record: the profile URL, the baseline as found, and the before/after value of every field changed.

## Step 2 — NAP consistency & citations

NAP = Name, Address, Phone. Inconsistency across directories is a quiet ranking leak.

- [ ] Pick ONE canonical spelling of name/address/phone (down to "St." vs "Street") and use it everywhere. The canonical form comes from the preconditions, not from whichever listing you open first.
- [ ] Core citations: Google, Bing Places, Apple Maps, Yelp, Facebook, the top directories for the country.
- [ ] **Niche directories — attorneys:** Avvo, Justia, FindLaw, Martindale-Hubbell, Lawyers.com, state bar listing. (Every profession has its equivalent set; being listed where the niche's customers verify credentials matters more than 50 generic directories.)
- [ ] Audit existing listings for old addresses/phone numbers from moves and rebrands — duplicates and stale entries are the usual finding.
- [ ] Re-open every listing you changed and confirm the canonical NAP is what is now live — an edit submitted is not an edit published.

Evidence to record: the canonical NAP as decided, and per directory: listing URL, status as found (correct / stale / duplicate / missing), and the fix applied.

## Step 3 — Reviews flow

Record the starting point first: current review count and average rating, counted on the profile. Step 5's report is measured against it. Then set the flow up:

- [ ] A short review link/QR the business actually hands to happy customers at the moment of satisfaction (end of a case, end of a job) — not a mass email later.
- [ ] Every review gets a reply, good or bad, within a few days. Replies are read by the next customer, not the reviewer.
- [ ] Never buy reviews, never gate (asking only happy customers). Both are detectable and penalized.

Evidence to record: review count + average as counted at the start of the run, the review link/QR as handed over, and how many existing reviews are still unreplied.

## Step 4 — Website tie-in

- [ ] One location/service page per real offering, linked from the profile (profile landing URL should be the location page, not the homepage, for multi-location businesses).
- [ ] `LocalBusiness` schema with matching NAP on those pages — see the [schema skill](../schema-gaps/SKILL.md).
- [ ] The site's directory/profile pages and the GBP must not contradict each other on hours, services, or areas. Check the live pages against the Step 1 baseline, not against memory.

Evidence to record: the location/service page URLs, whether `LocalBusiness` schema is present on each and whether its NAP matches the canonical NAP exactly, and any GBP-vs-site contradiction found.

## Step 5 — Report

Monthly, one page: profile views/calls/direction requests (from GBP insights), review count + average, citations fixed, AI visibility score ([BotView](../../tools/)) trend. Every figure comes from the evidence recorded in Steps 1–4 — a figure nobody measured does not go in. If a number isn't in the report, it didn't happen.

Checklist:
- [ ] Every number in the report traces to evidence recorded in this run.
- [ ] Open gaps from every step are listed, with the step they belong to — a gap hidden is a gap repeated next month.

Evidence to record: the report itself, in the output format below.

## Output format

Return exactly this, filled in. Every field is filled or marked `n/a` with the reason — never left blank, never guessed.

```markdown
## Local SEO — <business name> (<date>)
### Google Business Profile
- Profile: <url>
- Primary category: <category as live>
- Changes made: <field: before → after, or "none">

### Citations
- Canonical NAP: <name / address / phone as decided>
| Directory | Status as found | Fix applied |
|---|---|---|
| <directory> | <correct / stale / duplicate / missing> | <fix or "none"> |

### Reviews
- Count: <n> — average: <x.x> (counted <date>)
- Unreplied reviews: <n>
- Review link/QR handed over: <yes / no — why>

### Website tie-in
- Location/service pages: <urls>
- LocalBusiness schema: <present / absent per page> — NAP matches canonical: <yes / no>
- GBP-vs-site contradictions: <none, or list them>

### Monthly numbers
- Profile views / calls / direction requests (GBP insights): <figures>
- Review count + average: <figures>
- Citations fixed: <n>
- AI visibility score (BotView) trend: <figure + direction>

### Open gaps
1. <what is still missing, and which step it belongs to>
```

## Traps

- **Keyword-stuffed business name.** "Best Cheap Plumber NYC" is a suspension risk and doesn't rank — the real-world name only.
- **The mass email later.** A review ask sent days after the job underperforms the link/QR handed over at the moment of satisfaction — and asking only happy customers is gating, which is penalized.
- **50 generic directories.** Being listed where the niche's customers verify credentials matters more; do the profession's own set properly before padding the count.
- **Homepage as the profile landing URL.** For multi-location businesses the profile must land on the location page, not the homepage.
- **GBP and site contradicting each other.** Different hours, services, or areas on the site vs the profile is a finding, not a detail — check them against each other every run.
- **Numbers from memory.** A report figure that was not measured in this run is an invented figure. If it isn't in the evidence, it isn't in the report.
