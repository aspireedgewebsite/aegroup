// Runs after the client and server builds: writes one complete HTML file per page, the 404 page and the sitemaps.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { writeOgImages } from "./og-images.mjs";

const dist = path.resolve("dist");
const server = await import(pathToFileURL(path.resolve(".ssr/entry-server.js")).href);
const { SITE_URL, notFoundPage, pages, render, renderHead, ogImage, pageImages, videos, embedUrl, thumbnail } = server;

const write = (file, text) => {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Template: inline the stylesheet so the first paint needs no extra request
let template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
template = template.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_m, href) =>
  `<style>${fs.readFileSync(path.join(dist, href), "utf-8").trim()}</style>`,
);
for (const slot of ["<!--head-->", "<!--app-->", "<style>"])
  if (!template.includes(slot)) throw new Error(`index.html is missing ${slot}`);

const manifest = JSON.parse(fs.readFileSync(path.join(dist, ".vite/manifest.json"), "utf-8"));
const entry = Object.values(manifest).find((c) => c.isEntry);
/** Script files a page component needs beyond the main bundle, so they can be preloaded. */
const chunksFor = (component) => {
  const seen = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk || chunk === entry || seen.has(chunk.file)) return;
    seen.add(chunk.file);
    (chunk.imports ?? []).forEach(visit);
  };
  visit(`src/pages/${component}.tsx`);
  return [...seen];
};

const build = async (page, url) => {
  const app = await render(url);
  if (app.includes("<!--$!-->")) throw new Error(`${url} did not finish rendering`);
  const preload = chunksFor(page.component).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join("");
  // Function replacements, because page text may contain "$"
  return template.replace("<!--head-->", () => renderHead(page) + preload).replace("<!--app-->", () => app);
};

for (const page of pages) {
  write(path.join(page.path, "index.html"), await build(page, page.path));
}
write("404.html", await build(notFoundPage, "/404"));

// Sitemaps: an index plus one file per content type
const listed = pages.filter((p) => !p.noindex);
const newest = listed.map((p) => p.updated).sort().at(-1);
const xml = (root, ns, body) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${ns}>\n${body}\n</${root}>\n`;
const loc = (p) => `<loc>${esc(SITE_URL + p.path)}</loc>`;

write(
  "sitemap-pages.xml",
  xml("urlset", "", listed.map((p) => `  <url>${loc(p)}<lastmod>${p.updated}</lastmod></url>`).join("\n")),
);
const sitemaps = ["sitemap-pages.xml"];

write(
  "sitemap-images.xml",
  xml(
    "urlset",
    ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    listed
      .map((p) => `  <url>${loc(p)}${pageImages(p).map((i) => `<image:image><image:loc>${esc(SITE_URL + i)}</image:loc></image:image>`).join("")}</url>`)
      .join("\n"),
  ),
);
sitemaps.push("sitemap-images.xml");

// An empty sitemap is an error in Search Console, so the video one is only written once there are videos
const withVideos = listed.filter((p) => p.videos?.length);
if (withVideos.length) {
  write(
    "sitemap-videos.xml",
    xml(
      "urlset",
      ' xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"',
      withVideos
        .map(
          (p) =>
            `  <url>${loc(p)}${p.videos
              .map(
                (v) =>
                  `<video:video><video:thumbnail_loc>${esc(thumbnail(v))}</video:thumbnail_loc><video:title>${esc(v.title)}</video:title><video:description>${esc(v.description)}</video:description><video:player_loc>${esc(embedUrl(v))}</video:player_loc><video:publication_date>${v.uploadDate}</video:publication_date></video:video>`,
              )
              .join("")}</url>`,
        )
        .join("\n"),
    ),
  );
  sitemaps.push("sitemap-videos.xml");
}
// sitemap.xml keeps the address already submitted to search engines; it is now the index
write(
  "sitemap.xml",
  xml("sitemapindex", "", sitemaps.map((s) => `  <sitemap><loc>${SITE_URL}/${s}</loc><lastmod>${newest}</lastmod></sitemap>`).join("\n")),
);

// Plain-text summaries for AI tools
write("llms.txt", server.llmsTxt());
write("llms-full.txt", server.llmsFullTxt());

// Sharing images
await writeOgImages([...pages, notFoundPage], ogImage, dist);

// What still needs real information from Aspireedge
const env = (name, what) => (process.env[name] ? [] : [`${name}: ${what}`]);
const todos = [
  ...server.listTodos(videos),
  ...env("VITE_FORM_KEY", "Web3Forms key, so forms send email instead of opening WhatsApp"),
  ...env("VITE_GA_ID", "Google Analytics 4 measurement ID"),
  ...env("VITE_CLARITY_ID", "Microsoft Clarity project ID"),
  ...fs.readdirSync("content/blog").map((f) => fs.readFileSync(`content/blog/${f}`, "utf-8"))
    .filter((t) => !/^draft: *false/m.test(t)).map((t) => `Blog draft to finish and publish: ${t.match(/^title: *(.+)$/m)[1].trim()}`),
];
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync(
  "reports/todo.md",
  `# Still to fill in (${todos.length})\n\nWritten by every build. Facts go in src/data/site-facts.ts, videos in src/data/videos.ts, posts in content/blog,\nand names starting with VITE_ are settings on Vercel (see .env.example).\n\n${todos.map((t) => `- [ ] ${t}`).join("\n")}\n`,
);

fs.rmSync(path.join(dist, ".vite"), { recursive: true });
console.log(`Prerendered ${pages.length} pages + 404, ${sitemaps.length} sitemaps, ${todos.length} facts still to fill in`);

if (process.env.INDEXNOW_PING === "1") await import("./indexnow.mjs");
