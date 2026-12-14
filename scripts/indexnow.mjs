// Tells Bing, Yandex and other IndexNow search engines that pages changed.
// Run it AFTER a deployment is live: npm run indexnow
// (Or set INDEXNOW_PING=1 to also run it at the end of every build.)
const host = "aspireedgegroup.com";
const key = "9d146f264af908bdd9195e6736580ad9";

const index = await (await fetch(`https://${host}/sitemap-pages.xml`)).text();
const urlList = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) {
  console.warn("IndexNow: no pages found in the live sitemap, so nothing was sent.");
} else {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  });
  console.log(`IndexNow: sent ${urlList.length} pages, response ${res.status}`);
}
