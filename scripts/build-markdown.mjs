// Post build: write a markdown copy of every built HTML page for agents that
// send "Accept: text/markdown". Reads dist/client (the static output of the
// Vercel adapter) and writes md/<path>.md into dist/client and, when present,
// .vercel/output/static, which is what Vercel deploys. Build time only.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { parse } from "node-html-parser";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const ORIGIN = "https://www.cleanrowsdata.com";
const SRC = "dist/client";
const OUTS = [SRC, ".vercel/output/static"].filter((d) => existsSync(d));

const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
td.use(gfm);
td.remove(["script", "style", "noscript", "form", "svg", "button", "template", "iframe"]);

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "md" || name === "_astro" ? [] : htmlFiles(p);
    return name === "index.html" ? [p] : [];
  });

const joinInlineChildren = (container, sep) => {
  const children = container.childNodes.filter(
    (node) => (node.nodeType === 1 && node.text.trim()) || (node.nodeType === 3 && node.text.trim())
  );
  for (let i = 1; i < children.length; i++) {
    const prev = children[i - 1];
    const curr = children[i];
    if (prev.nodeType === 1 && curr.nodeType === 1 && !/^H[1-6]$/.test(prev.tagName)) {
      curr.insertAdjacentHTML("beforebegin", sep);
    }
  }
};

const padAfter = (el, text = " ") => {
  if (!el || !el.parentNode) return;
  const rawAfter = el.nextSibling?.nodeType === 3 ? el.nextSibling.text : "";
  if (!/^\s/.test(rawAfter)) el.insertAdjacentHTML("afterend", text);
};

let count = 0;
for (const file of htmlFiles(SRC)) {
  const route = "/" + relative(SRC, dirname(file)).replace(/\\/g, "/");
  const root = parse(readFileSync(file, "utf8"));
  const main = root.querySelector("main");
  if (!main) continue;
  const h1 = main.querySelector("h1");
  if (!h1) continue;
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute("href") || ORIGIN + (route === "/" ? "/" : route);

  // Drop navigation, forms, cookie banners and anything hidden from readers.
  main
    .querySelectorAll('nav, header, footer, form, script, style, noscript, [aria-hidden="true"], [hidden], #cookie-banner, [aria-label="Cookie preferences"], .ed-breadcrumb, .ed-scroll-hint')
    .forEach((el) => el.remove());

  // Absolute links and image sources.
  main.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (href.startsWith("/") && !href.startsWith("//")) a.setAttribute("href", ORIGIN + href);
    else if (href.startsWith("#")) a.setAttribute("href", canonical + href);
  });
  main.querySelectorAll("img[src]").forEach((img) => {
    const src = img.getAttribute("src");
    if (src.startsWith("/") && !src.startsWith("//")) img.setAttribute("src", ORIGIN + src);
  });

  // Insert " · " between inline chips and badges so adjacent tags stay separate.
  main
    .querySelectorAll(".damage, .file-checks, .profile-footer, .ed-filecard-chips, .sample-chips, .ed-samples-chips, .chips, .blog-meta, .tool-warning-header, .tool-example-btn, .ed-mask-person > div, .file-top > div, .ed-filecard-bar > div, .scene-person > div, .workspace-chrome, .file-columns, .funnel-stage > div:first-child")
    .forEach((el) => joinInlineChildren(el, " · "));

  main
    .querySelectorAll(".scene-brief > div, .scene-stamp > div, .scene-delivery > div, .hero-proof p, .payment, .fb-name, .cg-rule p, .ed-answer strong, .announcement > span:first-child")
    .forEach((el) => {
      if (el.matches(".ed-answer strong")) padAfter(el, " ");
      else if (el.matches(".announcement > span:first-child")) padAfter(el, " · ");
      else joinInlineChildren(el, " ");
    });

  main
    .querySelectorAll(".verified-badge, .ed-found-badge, .tool-sev-tag")
    .forEach((el) => {
      if (el.previousElementSibling && el.text.trim()) el.insertAdjacentHTML("beforebegin", " · ");
    });

  // Insert a space between step numbers / counters and adjacent titles.
  main
    .querySelectorAll(".eyebrow > span, .ed-step-num, .stage-num, .ed-index, .wnf-num, .legal-body h2 > span, .verification-points article > span, .ed-sample-path li > span:first-child, .ed-kicker > span")
    .forEach((el) => padAfter(el, " "));

  main
    .querySelectorAll(".ed-brief dl > div, .ed-example-brief dl > div, .calculator-result .cost-row, .calculator-result .savings, .field-row-item, .ed-filecard-rows > div")
    .forEach((row) => joinInlineChildren(row, " "));

  // Keep every table cell single-line so turndown-plugin-gfm emits valid pipe tables.
  main.querySelectorAll("table th, table td").forEach((cell) => {
    cell.querySelectorAll("br").forEach((br) => br.replaceWith(" "));
    let nested = cell.querySelector("div, p");
    while (nested) {
      if (nested.nextElementSibling) nested.insertAdjacentHTML("afterend", " ");
      nested.replaceWith(nested.innerHTML);
      nested = cell.querySelector("div, p");
    }
    cell.set_content(cell.innerHTML.replace(/\s+/g, " ").trim());
  });

  const title = h1.text.replace(/\s+/g, " ").trim();
  h1.remove();
  const body = td
    .turndown(main.toString())
    .replace(/\)\[/g, ") [")
    .replace(/(?: · ){2,}/g, " · ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const md = `# ${title}\n\nSource: ${canonical}\n\n${body}\n`;
  const rel = route === "/" ? "index" : route.slice(1);
  for (const out of OUTS) {
    const target = join(out, "md", rel + ".md");
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, md);
  }
  count++;
}
console.log(`[markdown] wrote ${count} pages to ${OUTS.map((o) => o + "/md").join(" and ")}`);
