import lastmod from "../data/lastmod.json";

// The day a page last changed, written by scripts/lastmod.mjs from git. The visible
// line in the Hero, dateModified in the schema and the sitemap all read this one source.
const routeOf = (pathname: string) => pathname.replace(/\/$/, "") || "/";
export const changedOn = (pathname: string): string | undefined =>
  (lastmod as Record<string, string | null>)[routeOf(pathname)] ?? undefined;

/** List, compare and service pages show who wrote them and when they changed. */
export const showsByline = (pathname: string) => /^\/(lists|compare|services|for)\//.test(routeOf(pathname));

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
