/**
 * Shared UI primitives for the SEO checker tools.
 *
 * `btnPrimary` is the class list for the main call-to-action button (used by
 * `SeoToolRunner` for its "Run the …" submit button). It lives here so the
 * pages and the runner share one button style, and so the tools type-check
 * standalone — see issue #35. Add further shared primitives to this module
 * as the pages need them.
 */
export const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-orange-600 px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-200 disabled:opacity-60";
