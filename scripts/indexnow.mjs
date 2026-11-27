import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const CLIENT_DIR = path.resolve("build/client");
const STATE_FILE = path.resolve(".indexnow-state.json");
const DOMAIN = "https://jichanglu.vip";
const KEY = "jcl2026afterimage8f4a9c1e3b7d5a20";
const LIVE = process.argv.includes("--live");

const manifest = JSON.parse(fs.readFileSync(path.join(CLIENT_DIR, "route-manifest.json"), "utf8"));
const prevState = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) : { hashes: {} };
const nextHashes = {};
const changedUrls = [];

for (const route of manifest.routes) {
  if (route === "/search/") continue;
  const htmlPath = route === "/" ? path.join(CLIENT_DIR, "index.html") : path.join(CLIENT_DIR, route.slice(1), "index.html");
  const hash = crypto.createHash("sha256").update(fs.readFileSync(htmlPath)).digest("hex");
  nextHashes[route] = hash;
  if (prevState.hashes[route] !== hash) {
    changedUrls.push(`${DOMAIN}${route}`);
  }
}

console.log(`IndexNow mode: ${LIVE ? "LIVE" : "DRY-RUN"}`);
console.log(`Total indexable URLs: ${Object.keys(nextHashes).length}, Changed/New URLs: ${changedUrls.length}`);

if (!LIVE) {
  console.log("Dry-run complete. No HTTP request sent. Pass --live after production Cloudflare Pages deployment.");
  process.exit(0);
}

if (changedUrls.length === 0) {
  console.log("No URL changes detected. Skipping submission.");
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: "jichanglu.vip",
    key: KEY,
    keyLocation: `${DOMAIN}/${KEY}.txt`,
    urlList: changedUrls,
  }),
});

console.log("IndexNow HTTP Status:", res.status);
if (res.ok) {
  fs.writeFileSync(STATE_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), hashes: nextHashes }, null, 2));
}
