// Works out which URLs to send to IndexNow after a Production deploy and writes
// them to $GITHUB_OUTPUT as `urls` (space separated canonical www URLs).
//
// - Manual run with all=true: submits every URL in the live sitemap.xml.
// - Manual run with "urls": normalizes and submits the provided paths or URLs.
// - Deploy run: every file changed since the previous successful Production
//   deployment (GitHub deployments API; HEAD~1 when none is found). Only pages
//   whose own source or content file changed are submitted, plus /sitemap.xml
//   when a page is added or removed. Shared code only changes submit nothing.
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";

const SITE = "https://www.cleanrowsdata.com";
const ALLOWED_HOSTS = new Set(["cleanrowsdata.com", "www.cleanrowsdata.com"]);
const {
  GITHUB_REPOSITORY,
  GITHUB_TOKEN,
  GITHUB_OUTPUT,
  INPUT_URLS = "",
  INPUT_ALL = "",
  DEPLOY_SHA = "",
  DEPLOY_ID = "",
} = process.env;

function normalizeUrl(raw) {
  const value = raw.trim();
  if (!value) return null;
  let parsed;
  try {
    parsed = /^https?:\/\//i.test(value)
      ? new URL(value)
      : new URL(value.startsWith("/") ? value : `/${value}`, SITE);
  } catch {
    console.log(`Skipping invalid URL: ${value}`);
    return null;
  }
  if (!ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) {
    console.log(`Skipping off-site URL: ${value}`);
    return null;
  }
  const pathname = parsed.pathname.replace(/\/+$/, "") || "/";
  return `${SITE}${pathname}`;
}

function output(rawUrls) {
  const unique = [...new Set(rawUrls.map(normalizeUrl).filter(Boolean))].sort();
  console.log(unique.length ? `URLs (${unique.length}):\n  ${unique.join("\n  ")}` : "No URLs to submit.");
  if (GITHUB_OUTPUT) appendFileSync(GITHUB_OUTPUT, `urls=${unique.join(" ")}\n`);
}

if (INPUT_ALL.trim().toLowerCase() === "true") {
  console.log("Manual dispatch with all=true: fetching live sitemap.");
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`Sitemap fetch failed: HTTP ${res.status}`);
  const xml = await res.text();
  output([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc));
  process.exit(0);
}

if (INPUT_URLS.trim()) {
  output(INPUT_URLS.trim().split(/\s+/));
  process.exit(0);
}

async function api(path) {
  const res = await fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}${path}`, {
    headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub API ${path}: HTTP ${res.status}`);
  return res.json();
}

/** The commit of the last successful Production deployment before this one. */
async function previousProductionSha() {
  // Newest first: only deployments older than this one count.
  const deployments = await api("/deployments?environment=Production&per_page=100");
  const current = deployments.findIndex((d) => String(d.id) === DEPLOY_ID || d.sha === DEPLOY_SHA);
  for (const d of deployments.slice(current + 1)) {
    if (d.sha === DEPLOY_SHA) continue;
    const statuses = await api(`/deployments/${d.id}/statuses?per_page=20`);
    if (statuses.some((s) => s.state === "success")) return d.sha;
  }
  return null;
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const head = DEPLOY_SHA || git("rev-parse", "HEAD");
let base = null;
try {
  base = await previousProductionSha();
} catch (error) {
  console.log(`Could not read deployments (${error.message}); using ${head}~1.`);
}
try {
  if (base) git("cat-file", "-e", `${base}^{commit}`);
} catch {
  console.log(`Previous deploy ${base} is not in this checkout; using ${head}~1.`);
  base = null;
}
base ??= `${head}~1`;
console.log(`Changes ${base}..${head}`);

const changes = git("diff", "--name-status", "--no-renames", base, head)
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [statusCode, file] = line.split("\t");
    return { status: statusCode[0], file };
  });
console.log(`Changed files:\n  ${changes.map((c) => `${c.status} ${c.file}`).join("\n  ") || "(none)"}`);

const SHARED = /^(src\/(layouts|components|data|styles|lib|content\/authors)\/|public\/[^/]+\.(js|css)$|astro\.config\.)/;
const paths = [];
let sharedChanged = false;
let sitemapChanged = false;
for (const { status, file } of changes) {
  const isDeleted = status === "D";
  const isAddedOrRemoved = status === "A" || status === "D";
  if (file === "src/data/llms.md" && !isDeleted) paths.push("/llms.txt");
  if (SHARED.test(file)) sharedChanged = true;
  const post = file.match(/^src\/content\/posts\/(.+)\.(mdoc|md)$/);
  if (post) {
    if (isAddedOrRemoved) sitemapChanged = true;
    if (!isDeleted) paths.push(`/blog/${post[1]}`);
    paths.push("/blog");
  }
  const page = file.match(/^src\/pages\/(.+)\.(astro|ts)$/);
  if (!page) continue;
  if (page[1].includes("[")) {
    sharedChanged = true;
    continue;
  }
  if (page[1] === "404" || page[1].endsWith("/404") || page[1].startsWith("v2/")) continue;
  if (isAddedOrRemoved && page[2] === "astro") sitemapChanged = true;
  if (isDeleted) continue;
  // llms.txt.ts -> /llms.txt, foo/index.astro -> /foo, index.astro -> /
  const path = "/" + page[1].replace(/(^|\/)index$/, "");
  paths.push(path === "/" ? "/" : path.replace(/\/$/, ""));
}

if (sitemapChanged) paths.push("/sitemap.xml");
const filtered = paths.filter((p) => !p.startsWith("/404"));
if (!filtered.length && sharedChanged) {
  console.log("Shared code only: skipped full resubmit");
  if (GITHUB_OUTPUT) appendFileSync(GITHUB_OUTPUT, "urls=\n");
  process.exit(0);
}
output(filtered);
