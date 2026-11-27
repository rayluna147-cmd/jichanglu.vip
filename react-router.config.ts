import type { Config } from "@react-router/dev/config";
import { BRANDS } from "./app/data/brands";
import { COMPARISONS } from "./app/data/comparisons";
import { DISCOVER_TOPICS, GUIDE_TOPICS, LAB_TOPICS, WIKI_TOPICS } from "./app/data/topics";
import { JOURNAL_ARTICLES } from "./app/data/articles";

export default {
  ssr: false,
  async prerender() {
    const staticPaths = [
      "/",
      "/discover",
      "/brands",
      "/stories",
      "/lab",
      "/compare",
      "/guide",
      "/wiki",
      "/journal",
      "/search",
      "/methodology",
      "/about",
      "/disclosure",
      "/privacy",
      "/terms",
      "/contact",
    ];

    const dynamicPaths = [
      ...DISCOVER_TOPICS.map((t) => `/discover/${t.slug}`),
      ...BRANDS.map((b) => `/brands/${b.slug}`),
      ...BRANDS.map((b) => `/stories/${b.slug}`),
      ...LAB_TOPICS.map((t) => `/lab/${t.slug}`),
      ...COMPARISONS.map((c) => `/compare/${c.slug}`),
      ...GUIDE_TOPICS.map((t) => `/guide/${t.slug}`),
      ...WIKI_TOPICS.map((t) => `/wiki/${t.slug}`),
      ...JOURNAL_ARTICLES.map((a) => `/journal/${a.slug}`),
    ];

    return [...staticPaths, ...dynamicPaths];
  },
} satisfies Config;
