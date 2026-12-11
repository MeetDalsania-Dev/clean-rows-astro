// Post build: minify the CSS and JS copied from /public (Astro copies them
// as is) and the inline <style> and <script> blocks in every built HTML page.
// Bundled files under _astro are already minified by Vite. Build time only.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { transformSync } from "esbuild";

const ROOTS = ["dist/client", ".vercel/output/static"].filter((d) => existsSync(d));
const min = (code, loader) => {
  try {
    return transformSync(code, { loader, minify: true, legalComments: "none" }).code.trim();
  } catch {
    return code;
  }
};
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "_astro" || name === "md" ? [] : walk(p);
    return [p];
  });

let files = 0;
for (const root of ROOTS) {
  for (const file of walk(root)) {
    const ext = extname(file);
    if (ext === ".css" || ext === ".js") {
      writeFileSync(file, min(readFileSync(file, "utf8"), ext.slice(1)));
      files++;
    } else if (ext === ".html") {
      let html = readFileSync(file, "utf8");
      if (file === join(root, "index.html")) {
        html = html.replace(/<link\s+rel="stylesheet"\s+href="(\/_astro\/[^"]+\.css)"\s*\/?>/g, (all, href) => {
          const cssPath = join(root, href.slice(1));
          return existsSync(cssPath) ? `<style>${min(readFileSync(cssPath, "utf8"), "css")}</style>` : all;
        });
      }
      html = html
        .replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (all, attrs, css) => (css.trim() ? `<style${attrs}>${min(css, "css")}</style>` : all))
        .replace(/<script((?:(?!\bsrc=)[^>])*)>([\s\S]*?)<\/script>/g, (all, attrs, js) =>
          !js.trim() || /type="application\/(ld\+)?json"/.test(attrs) ? all : `<script${attrs}>${min(js, "js")}</script>`,
        );
      writeFileSync(file, html);
      files++;
    }
  }
}
console.log(`[minify] processed ${files} files in ${ROOTS.join(" and ")}`);
