import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { SITE_URL, notFoundSeo, pages, structuredData, type PageSeo } from "./src/data/seo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Replaces exactly one match, and fails the build if index.html no longer has it. */
const swap = (html: string, pattern: RegExp, value: string) => {
  if (!pattern.test(html)) throw new Error(`seo-plugin: ${pattern} not found in index.html`);
  return html.replace(pattern, (_m, before: string, after: string) => before + value + after);
};

const render = (template: string, page: PageSeo | null) => {
  const title = esc((page ?? notFoundSeo).title);
  const description = esc((page ?? notFoundSeo).description);
  let html = swap(template, /(<title>)[^<]*(<\/title>)/, title);
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, description);
  for (const prefix of ['property="og', 'name="twitter']) {
    html = swap(html, new RegExp(`(<meta ${prefix}:title" content=")[^"]*(")`), title);
    html = swap(html, new RegExp(`(<meta ${prefix}:description" content=")[^"]*(")`), description);
  }
  if (!page) {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, "");
    return swap(html, /(<meta name="robots" content=")[^"]*(")/, "noindex");
  }

  const url = SITE_URL + page.path;
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  const json = JSON.stringify(structuredData(page)).replace(/</g, "\\u003c");
  return swap(html, /(<script id="structured-data"[^>]*>)[^<]*(<\/script>)/, json);
};

/** After the build: one HTML file per page with its own search tags, a real 404 page, and the sitemap. */
export const seoPlugin = (): Plugin => {
  let outDir = "";
  return {
    name: "aspireedge-seo",
    apply: "build",
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle: () => {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf-8");
      for (const page of pages) {
        const file = path.join(outDir, page.path, "index.html");
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, render(template, page));
      }
      fs.writeFileSync(path.join(outDir, "404.html"), render(template, null));

      const urls = pages.map(
        (p) => `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`,
      );
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
    },
  };
};
