import type { APIRoute } from "astro";
import { getPosts, isoDate } from "../lib/blog";
// Last content change per route, from git. Regenerate with
// `node scripts/lastmod.mjs` (the build runs it when full history exists).
import lastmod from "../data/lastmod.json";

const contentDate = (route: string) => (lastmod as Record<string, string | null>)[route] ?? undefined;
const newest = (...dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1);

// Every static .astro page becomes a sitemap entry, so new pages are listed
// automatically. Blog posts come from the content collection (drafts excluded).
const pages = Object.keys(import.meta.glob("./**/*.astro"));

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://www.cleanrowsdata.com");
  const posts = await getPosts();
  const routes = pages
    .filter((file) => !file.endsWith("/404.astro") && !file.includes("[") && !file.startsWith("./v2/"))
    .map((file) => file.replace(/^\.\//, "/").replace(/\.astro$/, "").replace(/\/?index$/, "") || "/")
    .filter((route) => route !== "/blog" || posts.length > 0)
    .sort()
    .map((route) => ({ loc: new URL(route, origin).href, lastmod: contentDate(route) }));
  const entries = [
    ...routes,
    ...posts.map((post) => ({
      loc: new URL(`/blog/${post.id}`, origin).href,
      lastmod: newest(isoDate(post.data.updatedDate ?? post.data.publishedDate), contentDate(`/blog/${post.id}`)),
    })),
  ]
    .map(({ loc, lastmod }) => `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`)
    .join("\n");
  // A page without a date means src/data/lastmod.json was not refreshed before the commit.
  const undated = routes.filter((route) => !route.lastmod).map((route) => route.loc);
  if (import.meta.env.PROD && undated.length > 0) {
    throw new Error(`sitemap: no lastmod for ${undated.join(", ")}. Run npm run lastmod in a full clone and commit src/data/lastmod.json.`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
