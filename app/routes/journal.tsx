import React, { useState } from "react";
import { Link } from "react-router";
import { JOURNAL_ARTICLES, type JournalArticle } from "~/data/articles";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: "全部编辑文章：45篇机场选购、流量成本、客户端与网络排错长尾研究 | 机场录" },
    { name: "description", content: "浏览机场录全部原创长尾研究文章，涵盖 15元/18元档选购、50GB至120GB流量估算、客户端排错与风险防范。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/journal/` },
  ];
}

const CATEGORIES: ("全部" | JournalArticle["category"])[] = [
  "全部",
  "选购研究",
  "价格与流量",
  "客户端与排错",
  "网络百科",
  "风险与对比",
];

export default function JournalPage() {
  const [cat, setCat] = useState<"全部" | JournalArticle["category"]>("全部");
  const list = cat === "全部" ? JOURNAL_ARTICLES : JOURNAL_ARTICLES.filter((a) => a.category === cat);

  return (
    <section className="container" style={{ padding: "3.5rem 0" }}>
      <div className="mono-tag" style={{ color: "#FF3981" }}>JOURNAL / 共 {JOURNAL_ARTICLES.length} 篇原创长尾研究</div>
      <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", margin: "0.4rem 0 1.25rem" }}>
        全部编辑文章
      </h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "2rem" }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            style={{
              padding: "7px 14px",
              border: "2px solid #191721",
              background: cat === c ? "#191721" : "#FFFFFF",
              color: cat === c ? "#F7E651" : "#191721",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.15rem" }}>
        {list.map((article) => (
          <article
            key={article.slug}
            style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721", boxShadow: "4px 4px 0 #191721" }}
          >
            <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 6 }}>
              {article.category} · {article.keyword}
            </div>
            <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem", fontWeight: 900, lineHeight: 1.4 }}>
              <Link to={`/journal/${article.slug}/`}>{article.title}</Link>
            </h2>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-muted)" }}>{article.lead}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
