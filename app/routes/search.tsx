import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { Search as SearchIcon } from "lucide-react";
import { BRANDS } from "~/data/brands";
import { BRAND_REVIEWS } from "~/data/reviews";
import { COMPARISONS } from "~/data/comparisons";
import { DISCOVER_TOPICS, GUIDE_TOPICS, LAB_TOPICS, WIKI_TOPICS } from "~/data/topics";
import { JOURNAL_ARTICLES } from "~/data/articles";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: "全站中文搜索：检索品牌、评测、套餐、客户端与网络百科 | 机场录" },
    { name: "description", content: "机场录全站中文搜索空间，支持即时检索六大品牌、深度评测、客户端教程、网络百科与全部编辑文章。" },
    { name: "robots", content: "noindex, follow" },
  ];
}

interface SearchItem {
  title: string;
  excerpt: string;
  url: string;
  type: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("全部");

  const allItems = useMemo<SearchItem[]>(() => {
    return [
      ...BRANDS.map((b) => ({
        title: `${b.name}（${b.enName}）— ¥${b.priceMonthly}/${b.dataGB}GB · 优惠码 ${b.couponCode}`,
        excerpt: b.editorialReason,
        url: `/brands/${b.slug}/`,
        type: "品牌档案",
      })),
      ...BRAND_REVIEWS.map((r) => ({
        title: r.title,
        excerpt: r.summaryVerdict,
        url: `/stories/${r.slug}/`,
        type: "深度评测",
      })),
      ...COMPARISONS.map((c) => ({
        title: c.title,
        excerpt: c.verdict,
        url: `/compare/${c.slug}/`,
        type: "品牌对比",
      })),
      ...[...DISCOVER_TOPICS, ...LAB_TOPICS].map((t) => ({
        title: t.h1,
        excerpt: t.summary,
        url: t.path,
        type: "核心专题",
      })),
      ...GUIDE_TOPICS.map((t) => ({
        title: t.h1,
        excerpt: t.summary,
        url: t.path,
        type: "客户端教程",
      })),
      ...WIKI_TOPICS.map((t) => ({
        title: t.h1,
        excerpt: t.summary,
        url: t.path,
        type: "网络百科",
      })),
      ...JOURNAL_ARTICLES.map((a) => ({
        title: a.title,
        excerpt: a.lead,
        url: `/journal/${a.slug}/`,
        type: "编辑文章",
      })),
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (typeFilter !== "全部" && item.type !== typeFilter) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.excerpt.toLowerCase().includes(q);
    });
  }, [allItems, query, typeFilter]);

  const types = ["全部", "品牌档案", "深度评测", "品牌对比", "核心专题", "客户端教程", "网络百科", "编辑文章"];

  return (
    <section style={{ minHeight: "72vh", padding: "3.5rem 0", background: "#191721", color: "#F4F1FA" }}>
      <div className="container">
        <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 8 }}>
          AFTERIMAGE SEARCH / PAGEFIND + INSTANT CHINESE INDEX
        </div>
        <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", margin: "0 0 1.5rem" }}>
          全站中文全文搜索
        </h1>

        <div style={{ position: "relative", maxWidth: 760, marginBottom: "1.25rem" }}>
          <SearchIcon size={22} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#FF3981" }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入中文关键词：光年梯、15元、Clash Verge、IPLC、优惠码..."
            aria-label="搜索全站内容"
            autoFocus
            style={{
              width: "100%",
              padding: "16px 18px 16px 48px",
              fontSize: "1.1rem",
              fontWeight: 700,
              background: "#F4F1FA",
              color: "#191721",
              border: "3px solid #FF3981",
            }}
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "2rem" }}>
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              style={{
                padding: "6px 12px",
                border: "2px solid #F4F1FA",
                background: typeFilter === t ? "#F7E651" : "transparent",
                color: typeFilter === t ? "#191721" : "#F4F1FA",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mono-tag" style={{ color: "#C4B5FF", marginBottom: "1rem" }}>
          共匹配 {results.length} 条结果（{SITE.name} 静态索引）
        </div>

        <div style={{ display: "grid", gap: "0.9rem" }}>
          {results.slice(0, 40).map((item) => (
            <Link
              key={item.url}
              to={item.url}
              style={{
                display: "block",
                padding: "1.15rem 1.35rem",
                background: "rgba(244,241,250,0.06)",
                border: "1px solid rgba(244,241,250,0.22)",
              }}
            >
              <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 4 }}>
                {item.type} · {item.url}
              </div>
              <div style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: "0.9rem", color: "#BEB6D1" }}>{item.excerpt}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
