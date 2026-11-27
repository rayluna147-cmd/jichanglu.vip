import React from "react";
import { Link } from "react-router";
import { GUIDE_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: "代理客户端使用指南：Clash Verge、Shadowrocket、sing-box 与多平台教程 | 机场录" },
    { name: "description", content: "完整覆盖 Windows、macOS、Android、iOS 代理客户端配置、DNS 分流、TUN 模式与常见连接排错教程。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/guide/` },
  ];
}

export default function GuidePage() {
  return (
    <section className="container" style={{ padding: "3.5rem 0" }}>
      <div className="mono-tag" style={{ color: "#FF3981" }}>CLIENT GUIDE / 客户端使用指南</div>
      <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", margin: "0.4rem 0 1.5rem" }}>
        全平台客户端与排错教程
      </h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.2rem" }}>
        {GUIDE_TOPICS.map((t, i) => (
          <Link
            key={t.slug}
            to={t.path}
            style={{ padding: "1.35rem", background: "#FFFFFF", border: "2px solid #191721", boxShadow: "5px 5px 0 #191721" }}
          >
            <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 6 }}>
              {String(i + 1).padStart(2, "0")} / {t.keyword}
            </div>
            <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.18rem", fontWeight: 900 }}>{t.h1}</h2>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted)" }}>{t.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
