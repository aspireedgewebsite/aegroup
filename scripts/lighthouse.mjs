// Runs Lighthouse (mobile) on the key pages and saves the reports.
// Usage: node scripts/lighthouse.mjs <label> <baseUrl>   e.g. after http://localhost:4173
import { execSync } from "node:child_process";
import fs from "node:fs";

const [label, base] = process.argv.slice(2);
const out = "reports/lighthouse";
fs.mkdirSync(out, { recursive: true });
const summary = {};
for (const route of ["/", "/courses", "/services", "/contact"]) {
  const file = `${out}/${label}-${route === "/" ? "home" : route.slice(1)}`;
  try {
    execSync(
      `npx --yes lighthouse@13 ${base}${route} --quiet --chrome-flags="--headless=new" --output=json --output=html --output-path=${file}`,
      { stdio: "pipe" },
    );
  } catch (e) {
    // On Windows, Lighthouse can fail to delete its temp profile after the report is already written
    if (!fs.existsSync(`${file}.report.json`)) throw e;
  }
  const r = JSON.parse(fs.readFileSync(`${file}.report.json`, "utf-8"));
  const score = (k) => Math.round(r.categories[k].score * 100);
  summary[route] = {
    performance: score("performance"), accessibility: score("accessibility"),
    bestPractices: score("best-practices"), seo: score("seo"),
    lcp: r.audits["largest-contentful-paint"].displayValue, cls: r.audits["cumulative-layout-shift"].displayValue,
    tbt: r.audits["total-blocking-time"].displayValue,
  };
  fs.rmSync(`${file}.report.json`);
}
fs.writeFileSync(`${out}/${label}.json`, JSON.stringify(summary, null, 2) + "\n");
console.table(summary);
