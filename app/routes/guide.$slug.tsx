import React from "react";
import { Link, useParams } from "react-router";
import { GUIDE_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";

export function meta({ params }: { params: { slug?: string } }) {
  const topic = GUIDE_TOPICS.find((t) => t.slug === params.slug);
  if (!topic) return [{ title: `教程未找到 | ${SITE.name}` }];
  return [
    { title: topic.title },
    { name: "description", content: topic.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}${topic.path}` },
  ];
}

export default function GuideDetailPage() {
  const { slug } = useParams();
  const topic = GUIDE_TOPICS.find((t) => t.slug === slug);
  if (!topic) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>教程未找到</h1>
        <Link to="/guide/" className="btn-primary">返回客户端指南</Link>
      </div>
    );
  }
  return (
    <article className="container" style={{ padding: "3rem 0" }}>
      <div className="reading-container">
        <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 14, color: "var(--text-muted)" }}>
          <Link to="/">首页</Link> / <Link to="/guide/">客户端指南</Link> / {topic.keyword}
        </nav>
        <h1 className="display-giant" style={{ fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)", margin: "0 0 1rem" }}>
          {topic.h1}
        </h1>
        <p style={{ fontSize: "1.06rem", fontWeight: 700, padding: "1.15rem", background: "#C4B5FF", border: "2px solid #191721" }}>
          要点速览：{topic.summary}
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
          <Link to="/discover/" className="btn-primary">查看机场推荐</Link>
          <Link to="/guide/" className="btn-outline">返回全部教程</Link>
        </div>
      </div>
    </article>
  );
}
