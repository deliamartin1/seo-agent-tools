# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Four new checker tools in the engine (17 analyzers total): Heading
  Structure Checker, Readability Checker (Flesch + grade level), SERP
  Preview Checker (title/description pixel width) and Security Headers
  Checker — each with unit tests for its pure helpers (2026-11-30).
- Two new full-format skills: `programmatic-seo` (pilot-then-scale page
  generation) and `ecommerce-seo` (money pages, facet traps, dead
  products, feeds) — the suite is now 10 skills, all passing the format
  validator (2026-11-30).

### Fixed
- `skills/.expected-incomplete` still listed schema-gaps after its
  expansion merged, which failed the skill-format validator on main;
  the list is now empty (2026-11-30).

### Fixed
- BotView counted text chunks inside a single `<h1>` as multiple headings,
  falsely flagging pages whose heading text is split across nested markup.
  `PageParser` now counts `<h1>` elements (2026-11-30).
- Nested `<h1>` before the previous one closes, an empty unclosed `<h1>`
  at end-of-file, and words split across inline markup ("Hel<b>lo</b>")
  are now counted/joined correctly in `PageParser`.
- The sitemap check now says `fetch failed (HTTP …)` when the fetch
  fails, instead of the same "missing/empty" as a genuinely empty sitemap.
- README sample-audit score corrected to 100/100; the ai-visibility skill
  no longer says BotView counts H1 text nodes (2026-11-30).
- Re-ran the frinjo.me sample audit with the fix: 100/100 (was 94/100);
  `examples/sample-audit-report.md` updated from the real re-run
  (2026-11-30).

### Added
- CI now runs the BotView Python unit tests (`tools/test_botview_overview.py`,
  9 tests) on every push and PR (#58) (2026-11-30).
- Test suite for the 13 analyzers in `tools/src/lib/seo-tools.ts`:
  107 tests, all passing (#34) (2026-11-30).
- Sample BotView audit report at `examples/sample-audit-report.md`,
  showing the findings format (#30) (2026-11-30).
- `package.json` and `tsconfig.json` under `tools/`, so the tools can be
  installed and type-checked standalone (#26) (2026-11-30).
- Issue and pull-request templates under `.github/` (#25) (2026-11-30).
- CI workflow (`.github/workflows/ci.yml`): BotView smoke test plus a
  guarded typecheck/test pass (#22) (2026-11-30).
- GitHub Pages site at `docs/index.html` (2026-11-30).
- Merged the former `seo-agent-kit` repository into `seo-agent-tools`: 8 agent
  skills, the BotView Python auditor, and `CONTRIBUTING` + `CODE_OF_CONDUCT`
  (2026-11-30).
- Live tools source code: 13 checkers across `lib`, the API route, the runner,
  and pages (2026-11-26).
- Agent suite (`agents/SKILL.md`) and the MIT license (2026-11-26).
- Initial project README (2026-11-26).

### Changed
- Five skills expanded into full step-by-step workflows: brand-mentions
  (#24), technical-audit (#29), ai-visibility (#31), llms-txt (#32), and
  gsc-regex (#33) (2026-11-30).
- `AI_CRAWLERS` in `tools/src/lib/seo-tools.ts` expanded from 4 to the
  8 bots BotView checks: GPTBot, ChatGPT-User, ClaudeBot, Claude-Web,
  PerplexityBot, Google-Extended, CCBot, and Bytespider (#27)
  (2026-11-30).

### Fixed
- Robots.txt parser verified against RFC 9309 and the gaps found were
  fixed (#23) (2026-11-30).

[Unreleased]: https://github.com/rootsiemen/seo-agent-tools/commits/main