// Writes src/data/lastmod.json: the date each sitemap route last changed in
// content, taken from git. A page's date is the newest commit that touched
// any file it renders copy from:
//   - the page file itself
//   - local components and data files it imports, followed recursively
//   - for list pages, only that page's own block in list-roles.ts plus the
//     shared constants at the top of that file (not every other list page)
//   - for pages that list blog posts, the newest post
// Layouts, header, footer, the contact form and purely presentational
// components are left out on purpose: a site wide chrome change is not a
// content change for every URL.
//
// Files or list blocks with uncommitted edits get today's date, so running
// this before a commit records the change that commit makes.
//
// The script needs full git history. In a shallow clone or without git (for
// example on a CI builder) it exits without touching the committed file.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const OUT = join(ROOT, "src/data/lastmod.json");
const PAGES = join(ROOT, "src/pages");
const POSTS = join(ROOT, "src/content/posts");
const ROLES = "src/data/list-roles.ts";

const CHROME = [
  /^src\/layouts\//,
  /^src\/lib\//,
  /^src\/components\/Contact\.astro$/,
  /^src\/components\/editorial\/(Hero|FAQ|Related|InlineLinks|MaskedRows|TableSection|RoleListBody)\.astro$/,
  /^src\/data\/entity\.ts$/,
];

const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).trim();

try {
  if (git("rev-parse", "--is-shallow-repository") !== "false") {
    console.log("lastmod: shallow clone, keeping the committed src/data/lastmod.json");
    process.exit(0);
  }
} catch {
  console.log("lastmod: no git history, keeping the committed src/data/lastmod.json");
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
const dirty = new Set(
  git("status", "--porcelain", "--untracked-files=all")
    .split("\n")
    .filter(Boolean)
    .map((l) => l.slice(3).replace(/^.* -> /, "")),
);
const fileDateCache = new Map();
function fileDate(rel) {
  if (fileDateCache.has(rel)) return fileDateCache.get(rel);
  let d = dirty.has(rel) ? today : git("log", "-1", "--format=%cs", "--", rel);
  if (!d) d = today;
  fileDateCache.set(rel, d);
  return d;
}

// --- list-roles.ts blocks -------------------------------------------------
function blocks(text) {
  const lines = text.split("\n");
  const out = new Map();
  let firstStart = lines.length;
  lines.forEach((line, i) => {
    const m = line.match(/^\s{2,4}key: "([^"]+)",$/);
    if (!m) return;
    let s = i;
    while (s > 0 && !/^(rolePages\.push\(\{|\s{0,2}\{)\s*$/.test(lines[s])) s--;
    let e = i;
    const end = /^rolePages\.push/.test(lines[s]) ? /^\}\);\s*$/ : /^\s{0,2}\},?\s*$/;
    while (e < lines.length - 1 && !end.test(lines[e])) e++;
    firstStart = Math.min(firstStart, s);
    out.set(m[1], { start: s + 1, end: e + 1, text: lines.slice(s, e + 1).join("\n") });
  });
  // Type definitions are not page copy, so the shared part starts after the last interface.
  let sharedStart = 0;
  for (let i = 0; i < firstStart; i++) {
    if (!/^export interface /.test(lines[i])) continue;
    while (i < firstStart && lines[i] !== "}") i++;
    sharedStart = i + 1;
  }
  return { map: out, sharedStart, preambleEnd: firstStart, preamble: lines.slice(sharedStart, firstStart).join("\n") };
}
const rolesNow = blocks(readFileSync(join(ROOT, ROLES), "utf8"));
let rolesHead = { map: new Map(), preamble: "" };
try {
  rolesHead = blocks(git("show", `HEAD:${ROLES}`));
} catch {}
function rangeDate(start, end) {
  const out = git("log", "-1", "--format=%cs", "--no-patch", `-L${start},${end}:${ROLES}`);
  return out.split("\n")[0] || today;
}
const preambleDate =
  rolesNow.preamble !== rolesHead.preamble ? today : rangeDate(rolesNow.sharedStart + 1, Math.max(rolesNow.sharedStart + 1, rolesNow.preambleEnd));
function roleDate(key) {
  const b = rolesNow.map.get(key);
  if (!b) return null;
  const head = rolesHead.map.get(key);
  const d = !head || head.text !== b.text ? today : rangeDate(b.start, b.end);
  return max(d, preambleDate);
}

// --- imports ---------------------------------------------------------------
function resolveImport(fromAbs, spec) {
  if (!spec.startsWith(".")) return null;
  const base = resolve(dirname(fromAbs), spec.replace(/\?.*$/, ""));
  for (const c of [base, base + ".ts", base + ".astro", base + ".js", base + ".mjs", join(base, "index.ts")]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null;
}
function deps(abs, seen = new Set()) {
  const rel = relative(ROOT, abs);
  if (seen.has(rel)) return seen;
  seen.add(rel);
  const src = readFileSync(abs, "utf8");
  for (const m of src.matchAll(/(?:import|from)\s+['"]([^'"]+)['"]/g)) {
    const r = resolveImport(abs, m[1]);
    if (!r) continue;
    const rr = relative(ROOT, r);
    if (CHROME.some((re) => re.test(rr))) continue;
    // list-roles.ts is dated per page block below, so its own imports
    // (hub cards, schema ids) are not followed from here.
    if (rr === ROLES) { seen.add(rr); continue; }
    deps(r, seen);
  }
  return seen;
}

const max = (...ds) => ds.filter(Boolean).sort().at(-1);

// --- posts -----------------------------------------------------------------
const posts = existsSync(POSTS) ? readdirSync(POSTS).filter((f) => /\.mdo?c$|\.md$/.test(f)) : [];
const result = {};
let newestPost = null;
for (const f of posts) {
  const rel = relative(ROOT, join(POSTS, f));
  const src = readFileSync(join(POSTS, f), "utf8");
  if (/^draft:\s*true/m.test(src)) continue;
  const d = fileDate(rel);
  result[`/blog/${f.replace(/\.(mdoc|md)$/, "")}`] = d;
  newestPost = max(newestPost, d);
}

// --- pages -----------------------------------------------------------------
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
for (const abs of walk(PAGES)) {
  const rel = relative(PAGES, abs);
  if (!rel.endsWith(".astro") || rel.includes("[") || rel === "404.astro" || rel.startsWith("v2/")) continue;
  const route = ("/" + rel.replace(/\.astro$/, "").replace(/\/?index$/, "")) || "/";
  const src = readFileSync(abs, "utf8");
  let date = null;
  for (const dep of deps(abs)) {
    date = max(date, dep === ROLES ? null : fileDate(dep));
  }
  for (const m of src.matchAll(/rolePage\(\s*"([^"]+)"\s*\)/g)) date = max(date, roleDate(m[1]));
  if (/getPosts\s*\(/.test(src) && newestPost) date = max(date, newestPost);
  result[route === "" ? "/" : route] = date;
}

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
console.log(`lastmod: wrote ${Object.keys(sorted).length} routes to src/data/lastmod.json`);
