import fs from "node:fs";
import path from "node:path";

const CLIENT_DIR = path.resolve("build/client");
const DOMAIN = "https://jichanglu.vip";
const manifest = JSON.parse(fs.readFileSync(path.join(CLIENT_DIR, "route-manifest.json"), "utf8"));

let missingTitle = 0;
let missingDesc = 0;
let missingCanonical = 0;
let multiH1 = 0;
const titles = new Map();
const csvRows = [
  ["URL", "HTML Title", "H1", "Meta Description", "Canonical", "Primary Keyword", "Status"],
];

function csvEscape(v) {
  const s = String(v ?? "").replace(/\r?\n/g, " ");
  return `"${s.replace(/"/g, '""')}"`;
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

for (const route of manifest.routes) {
  const htmlPath = route === "/" ? path.join(CLIENT_DIR, "index.html") : path.join(CLIENT_DIR, route.slice(1), "index.html");
  const html = fs.readFileSync(htmlPath, "utf8");

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  if (!title) missingTitle++;
  else titles.set(route, title);

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || html.match(/<meta\s+content="([^"]*)"\s+name="description"/i);
  const desc = descMatch ? descMatch[1].trim() : "";
  if (!desc) missingDesc++;

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || html.match(/<link\s+href="([^"]*)"\s+rel="canonical"/i);
  const canonical = canonMatch ? canonMatch[1].trim() : "";
  if (route !== "/search/" && !canonical) missingCanonical++;

  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1 = h1Matches.length > 0 ? stripTags(h1Matches[0][1]) : "";
  if (h1Matches.length !== 1) multiH1++;

  const primaryKeyword =
    route === "/"
      ? "机场推荐"
      : route === "/discover/"
        ? "机场推荐指南"
        : route.startsWith("/brands/")
          ? "机场品牌档案"
          : route.startsWith("/stories/")
            ? "机场评测"
            : route.startsWith("/compare/")
              ? "机场对比"
              : route.startsWith("/guide/")
                ? "代理客户端"
                : route.startsWith("/wiki/")
                  ? "网络百科"
                  : "机场长尾研究";

  const ok = Boolean(title && desc && h1 && h1Matches.length === 1 && (route === "/search/" || canonical));
  csvRows.push([
    `${DOMAIN}${route}`,
    title,
    h1,
    desc,
    canonical || (route === "/search/" ? "noindex" : ""),
    primaryKeyword,
    ok ? "PASS" : "FAIL",
  ]);
}

const outDir = path.resolve("docs/seo");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "title-audit.csv"),
  "\uFEFF" + csvRows.map((r) => r.map(csvEscape).join(",")).join("\n") + "\n",
  "utf8"
);

console.log("=== SEO AUDIT REPORT ===");
console.log("Total prerendered pages:", manifest.totalPages);
console.log("Indexable sitemap URLs:", manifest.indexablePages);
console.log("Missing <title>:", missingTitle);
console.log("Missing meta description:", missingDesc);
console.log("Missing canonical (excl. /search/):", missingCanonical);
console.log("Pages without single <h1>:", multiH1);
console.log("Unique titles:", new Set(titles.values()).size, "/", titles.size);
console.log("CSV exported: docs/seo/title-audit.csv");

if (missingTitle > 0 || missingDesc > 0 || missingCanonical > 0 || multiH1 > 0) {
  process.exit(1);
}
console.log("SEO AUDIT PASSED.");
