import React from "react";
import { Link, useParams } from "react-router";
import { DISCOVER_TOPICS } from "~/data/topics";
import { BRANDS } from "~/data/brands";
import { SITE } from "~/data/site";
import { PriceGameWorkbench } from "~/components/PriceGameWorkbench";

export function meta({ params }: { params: { slug?: string } }) {
  const topic = DISCOVER_TOPICS.find((t) => t.slug === params.slug);
  if (!topic) return [{ title: `专题未找到 | ${SITE.name}` }];
  return [
    { title: topic.title },
    { name: "description", content: topic.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}${topic.path}` },
  ];
}

export default function DiscoverDetailPage() {
  const { slug } = useParams();
  const topic = DISCOVER_TOPICS.find((t) => t.slug === slug);
  if (!topic) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>专题未找到</h1>
        <Link to="/discover/" className="btn-primary">返回机场推荐</Link>
      </div>
    );
  }

  return (
    <article className="container" style={{ padding: "3rem 0" }}>
      <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 14, color: "var(--text-muted)" }}>
        <Link to="/">首页</Link> / <Link to="/discover/">机场推荐</Link> / {topic.keyword}
      </nav>
      <h1 className="display-giant" style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", margin: "0 0 1rem" }}>
        {topic.h1}
      </h1>
      <p style={{ fontSize: "1.1rem", fontWeight: 700, padding: "1.2rem", background: "#F7E651", border: "2px solid #191721" }}>
        核心结论：{topic.summary}
      </p>

      <div className="prose" style={{ maxWidth: "100%", marginTop: "2rem" }}>
        {topic.blocks.map((b, i) => (
          <section key={i}>
            <h2>{b.heading}</h2>
            {b.body.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </section>
        ))}
      </div>

      <div style={{ marginTop: "3rem" }}>
        <h2 style={{ fontWeight: 900, marginBottom: "1rem" }}>实时套餐对照（{BRANDS.length} 个收录品牌）</h2>
        <PriceGameWorkbench />
      </div>
    </article>
  );
}
