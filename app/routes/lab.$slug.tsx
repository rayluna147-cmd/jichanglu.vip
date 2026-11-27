import React from "react";
import { Link, useParams } from "react-router";
import { LAB_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";
import { PriceGameWorkbench } from "~/components/PriceGameWorkbench";

export function meta({ params }: { params: { slug?: string } }) {
  const topic = LAB_TOPICS.find((t) => t.slug === params.slug);
  if (!topic) return [{ title: `研究专题未找到 | ${SITE.name}` }];
  return [
    { title: topic.title },
    { name: "description", content: topic.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}${topic.path}` },
  ];
}

export default function LabDetailPage() {
  const { slug } = useParams();
  const topic = LAB_TOPICS.find((t) => t.slug === slug);
  if (!topic) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>研究专题未找到</h1>
        <Link to="/lab/" className="btn-primary">返回套餐研究中心</Link>
      </div>
    );
  }

  return (
    <article className="container" style={{ padding: "3rem 0" }}>
      <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 14, color: "var(--text-muted)" }}>
        <Link to="/">首页</Link> / <Link to="/lab/">套餐研究</Link> / {topic.keyword}
      </nav>
      <h1 className="display-giant" style={{ fontSize: "clamp(2rem, 4.5vw, 3.3rem)", margin: "0 0 1rem" }}>
        {topic.h1}
      </h1>
      <p style={{ fontSize: "1.08rem", fontWeight: 700, padding: "1.2rem", background: "#F7E651", border: "2px solid #191721" }}>
        核心结论：{topic.summary}
      </p>
      <div className="prose" style={{ maxWidth: "100%", marginTop: "2rem" }}>
        {topic.blocks.map((b, i) => (
          <section key={i}>
            <h2>{b.heading}</h2>
            {b.body.map((p, j) => <p key={j}>{p}</p>)}
          </section>
        ))}
      </div>
      <div style={{ marginTop: "2.5rem" }}>
        <PriceGameWorkbench />
      </div>
    </article>
  );
}
