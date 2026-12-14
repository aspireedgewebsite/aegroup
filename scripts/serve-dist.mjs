// Serves a build folder the way Vercel does: gzip, vercel.json headers and redirects, real 404s.
// Usage: node scripts/serve-dist.mjs [folder=dist] [port=4173]
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";

const root = path.resolve(process.argv[2] ?? "dist");
const port = Number(process.argv[3] ?? 4173);
const config = JSON.parse(fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf-8"));
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2",
};
const toRegExp = (source) => new RegExp(`^${source.replace(/\/:path\*/g, "(?:/(.*))?")}$`);
const cache = new Map();

http
  .createServer((req, res) => {
    const { pathname, search } = new URL(req.url, "http://localhost");
    const host = (req.headers["x-test-host"] ?? req.headers.host ?? "").split(":")[0];
    for (const r of config.redirects ?? []) {
      const match = pathname.match(toRegExp(r.source));
      if (match && (r.has ?? []).every((h) => h.type === "host" && h.value === host)) {
        res.writeHead(r.statusCode ?? 308, { Location: r.destination.replace(":path*", match[1] ?? "") + search });
        return res.end();
      }
    }
    if (pathname !== "/" && pathname.endsWith("/")) {
      res.writeHead(308, { Location: pathname.replace(/\/+$/, "") + search });
      return res.end();
    }
    let status = 200;
    let file = path.join(root, decodeURIComponent(pathname));
    if (!file.startsWith(root)) file = root;
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) {
      status = 404;
      file = path.join(root, "404.html");
    }
    for (const h of config.headers ?? []) {
      if (new RegExp(`^${h.source}$`).test(pathname)) for (const { key, value } of h.headers) res.setHeader(key, value);
    }
    const ext = path.extname(file);
    res.setHeader("Content-Type", types[ext] ?? "application/octet-stream");
    const key = `${file}:${fs.statSync(file, { throwIfNoEntry: false })?.mtimeMs}`; // a new build is picked up without a restart
    if (!cache.has(key)) {
      const raw = fs.existsSync(file) ? fs.readFileSync(file) : Buffer.from("Not found");
      const zip = /html|javascript|css|json|xml|plain|svg/.test(types[ext] ?? "");
      cache.set(key, { zip, body: zip ? zlib.gzipSync(raw) : raw });
    }
    const { zip, body } = cache.get(key);
    if (zip) res.setHeader("Content-Encoding", "gzip");
    res.writeHead(status);
    res.end(body);
  })
  .listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
