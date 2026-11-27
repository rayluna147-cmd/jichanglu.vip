import fs from "node:fs";
import path from "node:path";

const CLIENT_DIR = path.resolve("build/client");
const manifest = JSON.parse(fs.readFileSync(path.join(CLIENT_DIR, "route-manifest.json"), "utf8"));

let missingTitle = 0;
let missingDesc = 0;
let missingCanonical = 0;
const titles = new Map();

for (const route of manifest.routes) {
  const htmlPath = route === "/" ? path.join(CLIENT_DIR, "index.html") : path.join(CLIENT_DIR, route.slice(1), "index.html");
  const html = fs.readFileSync(htmlPath, "utf8");
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) missingTitle++;
  else titles.set(route, titleMatch[1]);
  if (!/name="description"/i.test(html)) missingDesc++;
  if (route !== "/search/" && !/rel="canonical"/i.test(html)) missingCanonical++;
}

console.log("=== SEO AUDIT REPORT ===");
console.log("Total prerendered pages:", manifest.totalPages);
console.log("Indexable sitemap URLs:", manifest.indexablePages);
console.log("Missing <title>:", missingTitle);
console.log("Missing meta description:", missingDesc);
console.log("Missing canonical (excl. /search/):", missingCanonical);
console.log("Unique titles:", new Set(titles.values()).size, "/", titles.size);

if (missingTitle > 0 || missingDesc > 0 || missingCanonical > 0) {
  process.exit(1);
}
console.log("SEO AUDIT PASSED.");
