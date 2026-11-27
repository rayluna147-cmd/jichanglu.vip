import fs from "node:fs";
import path from "node:path";

const CLIENT_DIR = path.resolve("build/client");
const errors = [];

// 1. Check build/client exists
if (!fs.existsSync(CLIENT_DIR)) {
  console.error("FAIL: build/client does not exist. Run npm run build first.");
  process.exit(1);
}

// 2. Check required SEO & static files
for (const file of ["index.html", "sitemap.xml", "robots.txt", "rss.xml", "404.html", "jcl2026afterimage8f4a9c1e3b7d5a20.txt"]) {
  if (!fs.existsSync(path.join(CLIENT_DIR, file))) {
    errors.push(`Missing required output file: ${file}`);
  }
}

// 3. Check all 6 brands, exact coupons, exact affiliate URLs, and fixed order in source
const brandsSrc = fs.readFileSync(path.resolve("app/data/brands.ts"), "utf8");
const expectedBrands = [
  ["guangnianti", "光年梯", "GNT80", "https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY"],
  ["jilianyun", "极连云", "JLY888", "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW"],
  ["kuaili", "快狸", "kl888", "https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY"],
  ["sujie", "速界", "sujie888", "https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w"],
  ["edgenova", "边缘节点", "xk808", "https://wep.edgenovaaff.com/#/?code=4wmwcLDL"],
  ["kexinyun", "可信云", "kxy80", "https://everett7623.kosingaff.com//#/?code=4PQnpXx6"],
];

let lastIdx = -1;
for (const [slug, name, coupon, url] of expectedBrands) {
  const idx = brandsSrc.indexOf(`slug: "${slug}"`);
  if (idx === -1) errors.push(`Missing brand slug: ${slug}`);
  if (idx <= lastIdx) errors.push(`Brand order mismatch at: ${slug}`);
  lastIdx = idx;
  if (!brandsSrc.includes(name)) errors.push(`Missing brand name: ${name}`);
  if (!brandsSrc.includes(coupon)) errors.push(`Missing coupon: ${coupon}`);
  if (!brandsSrc.includes(url)) errors.push(`Missing exact affiliate URL for ${slug}: ${url}`);
}

// 4. Check no old domain leaks
const forbidden = ["airportcha.com", "youxuanjichang.cc", "chatizi.net"];
const manifest = JSON.parse(fs.readFileSync(path.join(CLIENT_DIR, "route-manifest.json"), "utf8"));
if (manifest.totalPages < 80) {
  errors.push(`Expected >= 80 prerendered pages, found ${manifest.totalPages}`);
}

for (const route of manifest.routes) {
  const htmlPath = route === "/" ? path.join(CLIENT_DIR, "index.html") : path.join(CLIENT_DIR, route.slice(1), "index.html");
  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing prerendered HTML for route: ${route}`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  for (const oldDomain of forbidden) {
    if (html.includes(oldDomain)) errors.push(`Old domain leak (${oldDomain}) in ${route}`);
  }
  if (!html.includes("<h1")) errors.push(`Missing <h1> in ${route}`);
}

if (errors.length > 0) {
  console.error("VALIDATION FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}

console.log(`VALIDATION PASSED: ${manifest.totalPages} prerendered HTML pages, 6 brands verified in exact order, 0 old domain leaks.`);
