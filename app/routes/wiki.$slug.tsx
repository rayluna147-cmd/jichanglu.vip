import React from "react";
import { Link, useParams } from "react-router";
import { WIKI_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";

export function meta({ params }: { params: { slug?: string } }) {
  const topic = WIKI_TOPICS.find((t) => t.slug === params.slug);
  if (!topic) return [{ title: `词条未找到 | ${SITE.name}` }];
  return [
    { title: topic.title },
    { name: "description", content: topic.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}${topic.path}` },
  ];
}

export default function WikiDetailPage() {
  const { slug } = useParams();
  const topic = WIKI_TOPICS.find((t) => t.slug === slug);
  if (!topic) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>百科词条未找到</h1>
        <Link to="/wiki/" className="btn-primary">返回网络百科</Link>
      </div>
    );
  }
  return (
    <article className="container" style={{ padding: "3rem 0" }}>
      <div className="reading-container">
        <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 14, color: "var(--text-muted)" }}>
          <Link to="/">首页</Link> / <Link to="/wiki/">网络百科</Link> / {topic.keyword}
        </nav>
        <h1 className="display-giant" style={{ fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)", margin: "0 0 1rem" }}>
          {topic.h1}
        </h1>
        <p style={{ fontSize: "1.06rem", fontWeight: 700, padding: "1.15rem", background: "#F7E651", border: "2px solid #191721" }}>
          词条摘要：{topic.summary}
        </p>
        <div className="prose" style={{ marginTop: "2rem" }}>
          {topic.blocks.map((b, i) => (
            <section key={i}>
              <h2>{b.heading}</h2>
              {b.body.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
        </div>
        <div style={{ marginTop: "2.5rem", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link to="/lab/" className="btn-primary">进入套餐研究中心</Link>
          <Link to="/wiki/" className="btn-outline">返回网络百科</Link>
        </div>
      </div>
    </article>
  );
}
