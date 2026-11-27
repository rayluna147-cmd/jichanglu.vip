import React from "react";
import { Link } from "react-router";
import { LAB_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";
import { PriceGameWorkbench } from "~/components/PriceGameWorkbench";

export function meta() {
  return [
    { title: "套餐研究中心：实时预算筛选、月付/年付与单位流量成本测算 | 机场录" },
    { name: "description", content: "交互式机场套餐价格与流量成本工作台，支持按预算、流量需求与每GB单价实时重排六个收录品牌。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/lab/` },
  ];
}

export default function LabPage() {
  return (
    <>
      <section style={{ background: "#191721", color: "#F4F1FA", padding: "3.5rem 0", borderBottom: "4px solid #F7E651" }}>
        <div className="container">
          <div className="mono-tag" style={{ color: "#F7E651" }}>PLAN LAB / 动态数据工作台</div>
          <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "0.4rem 0 0.8rem" }}>
            套餐研究中心
          </h1>
          <p style={{ maxWidth: 700, color: "#BEB6D1", margin: 0 }}>
            通过真实折前月付价格与标称月流量实时测算每 GB 成本，帮助你快速定位 15 元、18 元与 25 元档位的合理区间。
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: "3rem 0" }}>
        <PriceGameWorkbench />

        <div style={{ marginTop: "3.5rem" }}>
          <h2 style={{ fontWeight: 900, marginBottom: "1.25rem" }}>套餐专题研究</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
            {LAB_TOPICS.map((t) => (
              <Link
                key={t.slug}
                to={t.path}
                style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721", boxShadow: "4px 4px 0 #191721" }}
              >
                <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 6 }}>{t.keyword}</div>
                <div style={{ fontWeight: 900, marginBottom: 6 }}>{t.h1}</div>
                <div style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{t.summary}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
