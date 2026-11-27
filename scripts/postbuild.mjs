import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const CLIENT_DIR = path.resolve("build/client");
const DOMAIN = "https://jichanglu.vip";
const INDEXNOW_KEY = "jcl2026afterimage8f4a9c1e3b7d5a20";
const UPDATED_AT = "2026-11-27";

function walkHtml(dir, base = "") {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.posix.join(base, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full, rel));
    } else if (entry.name === "index.html") {
      const routePath = base === "" ? "/" : `/${base}/`;
      results.push({ routePath, filePath: full });
    }
  }
  return results;
}

const pages = walkHtml(CLIENT_DIR).sort((a, b) => a.routePath.localeCompare(b.routePath));
const indexable = pages.filter((p) => !["/search/", "/404/"].includes(p.routePath));

// 1. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (p) => `  <url>
    <loc>${DOMAIN}${p.routePath}</loc>
    <lastmod>${UPDATED_AT}</lastmod>
    <changefreq>${p.routePath === "/" || p.routePath === "/discover/" ? "weekly" : "monthly"}</changefreq>
    <priority>${p.routePath === "/" ? "1.0" : p.routePath === "/discover/" ? "0.95" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(CLIENT_DIR, "sitemap.xml"), sitemapXml, "utf8");

// 2. robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /search/
Disallow: /go/

Sitemap: ${DOMAIN}/sitemap.xml
`;
fs.writeFileSync(path.join(CLIENT_DIR, "robots.txt"), robotsTxt, "utf8");

// 3. rss.xml
const rssItems = indexable
  .filter((p) => p.routePath.startsWith("/stories/") || p.routePath.startsWith("/journal/"))
  .slice(0, 30)
  .map((p) => {
    const html = fs.readFileSync(p.filePath, "utf8");
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1] : p.routePath;
    return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${DOMAIN}${p.routePath}</link>
      <guid>${DOMAIN}${p.routePath}</guid>
      <pubDate>Fri, 27 Nov 2026 00:00:00 GMT</pubDate>
    </item>`;
  })
  .join("\n");

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>机场录（JICHANGLU）</title>
    <link>${DOMAIN}/</link>
    <description>机场推荐、品牌档案、深度评测、套餐成本研究与客户端知识库</description>
    <language>zh-CN</language>
${rssItems}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(CLIENT_DIR, "rss.xml"), rssXml, "utf8");

// 4. IndexNow verification file
fs.writeFileSync(path.join(CLIENT_DIR, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, "utf8");

// 5. Real 404.html for Cloudflare Pages (unknown paths return HTTP 404, not 200)
const notFoundHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 页面未找到 | 机场录</title>
  <style>
    body { margin:0; font-family: system-ui, sans-serif; background:#191721; color:#F4F1FA; display:grid; place-items:center; min-height:100vh; padding:2rem; }
    .box { max-width:560px; border:3px solid #FF3981; padding:2.5rem; box-shadow:10px 10px 0 #F7E651; }
    a { display:inline-block; margin-top:1rem; padding:10px 18px; background:#FF3981; color:#F4F1FA; text-decoration:none; font-weight:800; }
  </style>
</head>
<body>
  <div class="box">
    <div style="font-family:monospace;color:#F7E651">HTTP 404 / JCL✳ AFTERIMAGE</div>
    <h1>页面未找到</h1>
    <p>你访问的页面不存在或已迁移。请返回机场录首页或进入机场推荐核心指南。</p>
    <a href="/">返回首页</a>
    <a href="/discover/" style="background:#F7E651;color:#191721;margin-left:8px">机场推荐</a>
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(CLIENT_DIR, "404.html"), notFoundHtml, "utf8");

// 6. Route manifest
fs.writeFileSync(
  path.join(CLIENT_DIR, "route-manifest.json"),
  JSON.stringify({ totalPages: pages.length, indexablePages: indexable.length, routes: pages.map((p) => p.routePath) }, null, 2),
  "utf8"
);

// 7. Pagefind full-text Chinese index
try {
  execSync("npx pagefind --site build/client --force-language zh", { stdio: "inherit" });
} catch (err) {
  console.warn("Pagefind indexing warning:", err?.message || err);
}

console.log(`Postbuild complete: ${pages.length} HTML pages, ${indexable.length} sitemap URLs, robots.txt, rss.xml, 404.html, IndexNow key.`);
