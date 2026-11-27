import React from "react";
import { Link } from "react-router";
import { WIKI_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: "网络百科：IPLC/IEPL、流量倍率、代理协议、分流规则与风险科普 | 机场录" },
    { name: "description", content: "系统科普网络代理核心概念，涵盖 IPLC/IEPL、延迟抖动、流量倍率、VLESS/Trojan/Hysteria2 协议与 AI/流媒体网络需求。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/wiki/` },
  ];
}

export default function WikiPage() {
  return (
    <section className="container" style={{ padding: "3.5rem 0" }}>
      <div className="mono-tag" style={{ color: "#FF3981" }}>NETWORK WIKI / 网络知识百科</div>
      <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", margin: "0.4rem 0 1.5rem" }}>
        网络代理与协议百科
      </h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.2rem" }}>
        {WIKI_TOPICS.map((t, i) => (
          <Link
            key={t.slug}
            to={t.path}
            style={{ padding: "1.35rem", background: "#FFFFFF", border: "2px solid #191721", boxShadow: "5px 5px 0 #191721" }}
          >
            <div className="mono-tag" style={{ color: "#191721", background: "#F7E651", display: "inline-block", padding: "2px 7px", marginBottom: 8 }}>
              WIKI {String(i + 1).padStart(2, "0")} · {t.keyword}
            </div>
            <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.18rem", fontWeight: 900 }}>{t.h1}</h2>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted)" }}>{t.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
