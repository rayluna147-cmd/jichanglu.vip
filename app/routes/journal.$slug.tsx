import React from "react";
import { Link, useParams } from "react-router";
import { getArticleBySlug } from "~/data/articles";
import { BRANDS } from "~/data/brands";
import { SITE } from "~/data/site";

export function meta({ params }: { params: { slug?: string } }) {
  const article = params.slug ? getArticleBySlug(params.slug) : undefined;
  if (!article) return [{ title: `文章未找到 | ${SITE.name}` }];
  return [
    { title: `${article.title} | ${SITE.name}` },
    { name: "description", content: article.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/journal/${article.slug}/` },
  ];
}

export default function JournalDetailPage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;
  if (!article) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>文章未找到</h1>
        <Link to="/journal/" className="btn-primary">返回文章列表</Link>
      </div>
    );
  }

  const related = BRANDS.filter((b) => article.relatedBrands.includes(b.slug));

  return (
    <article className="container" style={{ padding: "3rem 0" }}>
      <div className="reading-container">
        <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 14, color: "var(--text-muted)" }}>
          <Link to="/">首页</Link> / <Link to="/journal/">最新文章</Link> / {article.category}
        </nav>
        <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 8 }}>
          {article.category} · 关键词：{article.keyword} · 更新于 {article.updatedAt}
        </div>
        <h1 className="display-giant" style={{ fontSize: "clamp(1.85rem, 4vw, 3rem)", margin: "0 0 1.25rem", lineHeight: 1.2 }}>
          {article.title}
        </h1>
        <div className="prose">
          {article.sections.map((s, idx) => (
            <section key={idx}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: "2.5rem", padding: "1.4rem", background: "#191721", color: "#F4F1FA" }}>
            <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 10 }}>本文关联品牌</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {related.map((b) => (
                <Link
                  key={b.slug}
                  to={`/brands/${b.slug}/`}
                  style={{ padding: "8px 14px", background: "#F4F1FA", color: "#191721", fontWeight: 800 }}
                >
                  #{b.rank} {b.name}（¥{b.priceMonthly}/{b.dataGB}GB）
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
