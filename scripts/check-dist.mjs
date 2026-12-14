// Checks the built site and writes reports/seo-final-report.md.
// Usage: npm run build && npm run check     (add --external to also test links to other websites)
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { JSDOM } from "jsdom";

const SITE = "https://aspireedgegroup.com";
const PORT = 4199;
const BASE = `http://localhost:${PORT}`;
const dist = path.resolve("dist");
const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

const server = spawn(process.execPath, ["scripts/serve-dist.mjs", "dist", String(PORT)], { stdio: "ignore" });
process.on("exit", () => server.kill());
for (let i = 0; i < 50; i++) {
  try {
    await fetch(BASE);
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 100));
  }
}

// ---------- schema.org vocabulary
const vocabFile = path.join(os.tmpdir(), "schemaorg-current-https.jsonld");
if (!fs.existsSync(vocabFile)) {
  const res = await fetch("https://schema.org/version/latest/schemaorg-current-https.jsonld");
  if (!res.ok) throw new Error(`Could not download the schema.org vocabulary (${res.status})`);
  fs.writeFileSync(vocabFile, await res.text());
}
const arr = (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const short = (id) => id.replace("schema:", "");
const parents = new Map();
const domains = new Map();
for (const node of JSON.parse(fs.readFileSync(vocabFile, "utf-8"))["@graph"]) {
  const name = short(node["@id"]);
  if (arr(node["@type"]).includes("rdf:Property")) domains.set(name, arr(node["schema:domainIncludes"]).map((d) => short(d["@id"])));
  else if (arr(node["@type"]).includes("rdfs:Class")) parents.set(name, arr(node["rdfs:subClassOf"]).map((d) => short(d["@id"])));
}
const ancestors = (type, seen = new Set()) => {
  if (!seen.has(type)) {
    seen.add(type);
    (parents.get(type) ?? []).forEach((p) => ancestors(p, seen));
  }
  return seen;
};
/** What Google needs before it can use each type. */
const required = {
  Organization: ["name", "url"], WebSite: ["name", "url"], LocalBusiness: ["name", "address"], Course: ["name", "description", "provider"],
  Event: ["name", "startDate", "location"], FAQPage: ["mainEntity"], Question: ["name", "acceptedAnswer"], Answer: ["text"],
  BreadcrumbList: ["itemListElement"], ItemList: ["itemListElement"], ListItem: ["position"], Offer: ["price", "priceCurrency"],
  HowTo: ["name", "step"], BlogPosting: ["headline", "datePublished", "author", "image"], VideoObject: ["name", "thumbnailUrl", "uploadDate"],
  Service: ["name", "provider"],
};
const validate = (node, where) => {
  if (Array.isArray(node)) return node.forEach((n) => validate(n, where));
  if (!node || typeof node !== "object") return;
  const types = arr(node["@type"]);
  if (types.length) {
    for (const t of types) if (!parents.has(t)) fail(where, `unknown schema.org type ${t}`);
    const all = new Set(types.flatMap((t) => [...ancestors(t)]));
    for (const key of Object.keys(node)) {
      if (key.startsWith("@")) continue;
      if (!domains.has(key)) fail(where, `unknown property ${types}.${key}`);
      else if (!domains.get(key).some((d) => all.has(d))) fail(where, `${key} is not allowed on ${types}`);
    }
    for (const t of types)
      for (const key of required[t] ?? []) if (node[key] === undefined || node[key] === "") fail(where, `${t} is missing ${key}`);
  }
  Object.values(node).forEach((v) => validate(v, where));
};

// ---------- pages
const htmlFiles = fs
  .readdirSync(dist, { recursive: true })
  .map((f) => String(f).replace(/\\/g, "/"))
  .filter((f) => f.endsWith("index.html"));
const routes = htmlFiles.map((f) => `/${f.replace(/\/?index\.html$/, "")}`).sort();
const norm = (s) => s.replace(/\s+/g, " ").trim();

const rows = [];
const linkedFrom = new Map();
const external = new Map();
const missingAlt = [];
const badImages = [];
const ids = new Map();
const anchorLinks = [];

for (const route of [...routes, "/404-test-page"]) {
  const res = await fetch(BASE + route, { redirect: "manual" });
  const html = await res.text();
  const { document } = new JSDOM(html).window;
  const is404 = route === "/404-test-page";
  const get = (sel, attr) => document.querySelector(sel)?.getAttribute(attr) ?? "";
  const noindex = get('meta[name="robots"]', "content").includes("noindex");
  const title = document.title;
  const description = get('meta[name="description"]', "content");
  const canonical = get('link[rel="canonical"]', "href");
  const h1s = [...document.querySelectorAll("h1")].map((h) => norm(h.textContent));
  const root = document.getElementById("root");
  const text = norm(
    [...root.querySelectorAll("*")].flatMap((el) => [...el.childNodes]).filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" "),
  );
  const plain = norm(root.textContent);
  ids.set(route, new Set([...document.querySelectorAll("[id]")].map((e) => e.id)));

  if (res.status !== (is404 ? 404 : 200)) fail(route, `returned ${res.status}`);
  if (h1s.length !== 1) fail(route, `has ${h1s.length} H1 headings`);
  if (!is404 && canonical !== SITE + route) fail(route, `canonical is ${canonical}`);
  for (const t of ["og:title", "og:description", "og:image", "og:url", "og:type"])
    if (!get(`meta[property="${t}"]`, "content")) fail(route, `is missing ${t}`);
  if (get('meta[name="twitter:card"]', "content") !== "summary_large_image") fail(route, "is missing twitter:card");
  const og = get('meta[property="og:image"]', "content").replace(SITE, "");
  if (!fs.existsSync(path.join(dist, og))) fail(route, `sharing image ${og} does not exist`);
  if (/\bTODO\b/.test(text) && !noindex) fail(route, "shows a TODO to visitors");
  if (/opacity:\s*0[;"]/.test(root.innerHTML)) fail(route, "has content hidden with opacity 0");

  let level = 0;
  for (const h of document.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
    const n = Number(h.tagName[1]);
    if (n > level + 1) fail(route, `heading jumps from H${level} to H${n}: ${norm(h.textContent).slice(0, 50)}`);
    level = n;
  }

  const types = [];
  for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
    const data = JSON.parse(s.textContent);
    validate(data["@graph"], route);
    for (const node of data["@graph"]) {
      types.push(...arr(node["@type"]));
      if (node["@type"] === "FAQPage")
        for (const q of node.mainEntity) {
          if (!plain.includes(norm(q.name))) fail(route, `FAQ question is not visible: ${q.name}`);
          if (!plain.includes(norm(q.acceptedAnswer.text))) fail(route, `FAQ answer is not visible: ${q.name}`);
        }
      if (node["@type"] === "HowTo")
        for (const step of node.step) if (!plain.includes(step.name) || !plain.includes(step.text)) fail(route, `HowTo step is not visible: ${step.name}`);
    }
  }

  for (const img of document.querySelectorAll("img")) {
    if (!img.hasAttribute("alt")) missingAlt.push(`${route}: ${img.src}`);
    if (!img.getAttribute("width") || !img.getAttribute("height")) fail(route, `image has no size: ${img.src}`);
    const src = img.getAttribute("src");
    if (src.startsWith("/") && !fs.existsSync(path.join(dist, src))) badImages.push(`${route}: ${src}`);
  }
  for (const a of document.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (!norm(a.textContent) && !a.getAttribute("aria-label")) fail(route, `link has no text: ${href}`);
    if (/^https?:/.test(href)) external.set(href.split("?")[0], (external.get(href.split("?")[0]) ?? new Set()).add(route));
    else if (/^[/#]/.test(href)) {
      const [to, hash] = href.split("#");
      const target = to || route;
      if (to && to !== route) linkedFrom.set(target, (linkedFrom.get(target) ?? new Set()).add(route));
      if (hash) anchorLinks.push([route, target, hash]);
    }
  }
  rows.push({ route: is404 ? "any unknown URL" : route, status: res.status, title, description, canonical, h1: h1s.join(" / "), words: text.split(" ").length, types: [...new Set(types)], noindex });
}

const brokenInternal = [...linkedFrom]
  .filter(([to]) => !routes.includes(to) && !fs.existsSync(path.join(dist, to)))
  .map(([to, from]) => `${to} (linked from ${[...from].slice(0, 3).join(", ")})`);
for (const [from, to, hash] of anchorLinks) if (ids.has(to) && !ids.get(to).has(hash)) brokenInternal.push(`${from} links to ${to}#${hash}, which does not exist`);
const orphans = rows.filter((r) => !r.noindex && r.route !== "/" && !linkedFrom.has(r.route)).map((r) => r.route);
[...brokenInternal, ...orphans.map((o) => `${o} has no links pointing to it`), ...badImages].forEach((b) => fail("links", b));

// ---------- redirects and headers
const www = await fetch(`${BASE}/courses`, { redirect: "manual", headers: { "x-test-host": "www.aspireedgegroup.com" } });
const slash = await fetch(`${BASE}/about/`, { redirect: "manual" });
const home = await fetch(BASE);
if (www.status !== 301) fail("www redirect", `returned ${www.status}`);
const headerNames = ["strict-transport-security", "x-content-type-options", "referrer-policy", "content-security-policy"];
for (const h of headerNames) if (!home.headers.get(h)) fail("headers", `${h} is missing`);

// ---------- other websites
const externalResults = [];
if (process.argv.includes("--external"))
  for (const url of external.keys()) {
    let status;
    try {
      status = (await fetch(url, { signal: AbortSignal.timeout(60000), headers: { "User-Agent": "Mozilla/5.0" } })).status;
    } catch (e) {
      status = e.name === "TimeoutError" ? "no answer in 60 s" : "failed";
    }
    const note =
      status === 200 ? "works" : [400, 403, 405, 429, 999].includes(status) ? "site blocks automated checks; open it by hand" : "BROKEN";
    externalResults.push(`| ${url} | ${status} | ${note} |`);
  }

// ---------- report
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : "");
const before = JSON.parse(read("reports/lighthouse/before.json") || "{}");
const after = JSON.parse(read("reports/lighthouse/after.json") || "{}");
const cell = (s) => String(s).replace(/\|/g, "\\|");
const bullets = (items, none) => (items.length ? items.map((i) => `- ${i}`).join("\n") : none);
const score = (s) => (s ? `${s.performance} / ${s.accessibility} / ${s.bestPractices} / ${s.seo} | ${s.lcp} | ${s.cls} | ${s.tbt}` : "not run | | |");

fs.writeFileSync(
  "reports/seo-final-report.md",
  `# Aspireedge website: SEO report

Made by \`npm run check\` on ${new Date().toISOString().slice(0, 10)} from the built site in \`dist/\`, served locally with the same redirects and headers as Vercel.

**${rows.length - 1} pages checked. ${problems.length ? `${problems.length} problems found.` : "No problems found."}**

${bullets(problems, "")}

## 1. Every page

Pages marked "noindex" are deliberately hidden from search engines: the thank-you page, and the blog, videos, case studies and leadership team until they have content.

| Route | Status | Title (length) | Description (length) | Canonical | H1 | Words in HTML | Structured data |
|---|---|---|---|---|---|---|---|
${rows
  .map(
    (r) =>
      `| ${r.route}${r.noindex ? " (noindex)" : ""} | ${r.status} | ${cell(r.title)} (${r.title.length}) | ${cell(r.description)} (${r.description.length}) | ${r.canonical || "none"} | ${cell(r.h1)} | ${r.words} | ${r.types.join(", ") || "none"} |`,
  )
  .join("\n")}

The homepage title uses the wording you asked for. At ${rows.find((r) => r.route === "/").title.length} characters it is longer than the 60-character target, so Google may cut off the end.

## 2. Redirects and 404

| Test | Result |
|---|---|
| www.aspireedgegroup.com/courses | ${www.status} to ${www.headers.get("location")} |
| /about/ (extra slash) | ${slash.status} to ${slash.headers.get("location")} |
| Unknown URL | ${rows.at(-1).status} |
| Security headers | ${headerNames.filter((h) => home.headers.get(h)).join(", ")} |

${read("reports/live-redirects.md").trim()}

## 3. Lighthouse (mobile)

Scores are performance / accessibility / best practices / SEO. Both runs used the same computer and the same local server. Full reports are in \`reports/lighthouse/\`.

| Page | Run | Scores | Main content shown (LCP) | Layout shift (CLS) | Blocking time (TBT) |
|---|---|---|---|---|---|
${Object.keys(before).flatMap((p) => [`| ${p} | Before | ${score(before[p])} |`, `| ${p} | After | ${score(after[p])} |`]).join("\n")}

## 4. Structured data

Every block was checked against the official schema.org vocabulary (types and allowed properties) and the fields Google requires. FAQ and HowTo text was compared with the visible page text.

${bullets(problems.filter((p) => /schema|property|allowed on|missing|not visible/.test(p)), "All blocks passed.")}

Courses do not show a price yet, because fees are still missing. Google also needs the street address before it can use the LocalBusiness data fully.

## 5. Images and links

**Images without alt text:** ${missingAlt.length ? `\n${bullets(missingAlt)}` : "none"}

**Broken internal links:** ${brokenInternal.length ? `\n${bullets(brokenInternal)}` : "none"}

**Pages nothing links to:** ${orphans.length ? `\n${bullets(orphans)}` : "none"}

**Links to other websites:**

${externalResults.length ? `| Link | Response | Result |\n|---|---|---|\n${externalResults.join("\n")}` : "Not tested. Run `npm run check -- --external`."}

## 6. Still to fill in

${read("reports/todo.md").split("\n").slice(2).join("\n").trim()}

## 7. After deployment

- [ ] Google Search Console: verify the domain, submit \`${SITE}/sitemap.xml\` (the sitemap index), and request indexing for the homepage, /courses, /services, /bhubaneswar and the workshop page.
- [ ] Bing Webmaster Tools: import the site from Google Search Console, then run \`npm run indexnow\` once the new version is live.
- [ ] Google Business Profile: create or verify it, then copy its exact name, address and phone into \`src/data/site-facts.ts\`.
- [ ] Test the homepage, a course page and the workshop page in Google's Rich Results Test and PageSpeed Insights.
- [ ] Send a test enquiry through the contact form and check that it arrives.
- [ ] Search "Aspireedge" every week and record the result in \`marketing/offpage-plan.md\`.
`,
);
console.log(`${rows.length - 1} pages checked, ${problems.length} problems`);
problems.slice(0, 40).forEach((p) => console.log(` - ${p}`));
server.kill();
process.exit(problems.length ? 1 : 0);
