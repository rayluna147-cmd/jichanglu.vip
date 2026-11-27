import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { BRANDS } from "~/data/brands";
import { COMPARISONS } from "~/data/comparisons";
import { SITE } from "~/data/site";
import { CouponCopyButton } from "~/components/CouponCopyButton";

export function meta() {
  return [
    { title: "品牌横向对比中心：任意两家机场参数对照与8篇深度横评 | 机场录" },
    { name: "description", content: "交互式双品牌对比工具与8篇重点机场横向对比，覆盖光年梯、极连云、快狸、速界、边缘节点与可信云。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/compare/` },
  ];
}

export default function ComparePage() {
  const [leftSlug, setLeftSlug] = useState(BRANDS[0].slug);
  const [rightSlug, setRightSlug] = useState(BRANDS[1].slug);

  const left = BRANDS.find((b) => b.slug === leftSlug) || BRANDS[0];
  const right = BRANDS.find((b) => b.slug === rightSlug) || BRANDS[1];

  return (
    <>
      <section style={{ background: "#191721", color: "#F4F1FA", padding: "3.5rem 0", borderBottom: "4px solid #C4B5FF" }}>
        <div className="container">
          <div className="mono-tag" style={{ color: "#C4B5FF" }}>BRAND COMPARE / 交互式横向对比</div>
          <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "0.4rem 0 0.8rem" }}>
            品牌比较中心
          </h1>
          <p style={{ maxWidth: 680, color: "#BEB6D1", margin: 0 }}>
            自由选择任意两个收录品牌，直观对比折前月付价格、标称月流量、单位流量成本与优惠码，不预设胜负结论。
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: "3rem 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", marginBottom: "2rem" }}>
          <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "3px solid #FF3981" }}>
            <label htmlFor="cmp-left" className="mono-tag" style={{ display: "block", marginBottom: 8 }}>左侧对比品牌</label>
            <select
              id="cmp-left"
              value={leftSlug}
              onChange={(e) => setLeftSlug(e.target.value)}
              style={{ width: "100%", padding: "10px", fontWeight: 800, border: "2px solid #191721" }}
            >
              {BRANDS.map((b) => (
                <option key={b.slug} value={b.slug}>#{b.rank} {b.name} (¥{b.priceMonthly}/{b.dataGB}GB)</option>
              ))}
            </select>
            <div style={{ marginTop: 14, display: "grid", gap: 6 }}>
              <div>折前月付：<strong>¥{left.priceMonthly}/月</strong></div>
              <div>标称流量：<strong>{left.dataGB} GB</strong></div>
              <div>折前单价：<strong style={{ color: "#FF3981" }}>¥{left.unitCostPerGB.toFixed(3)}/GB</strong></div>
              <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                <CouponCopyButton code={left.couponCode} compact />
                <a href={left.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="btn-primary" style={{ padding: "5px 10px", fontSize: "0.8rem" }}>
                  官网 <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "3px solid #191721" }}>
            <label htmlFor="cmp-right" className="mono-tag" style={{ display: "block", marginBottom: 8 }}>右侧对比品牌</label>
            <select
              id="cmp-right"
              value={rightSlug}
              onChange={(e) => setRightSlug(e.target.value)}
              style={{ width: "100%", padding: "10px", fontWeight: 800, border: "2px solid #191721" }}
            >
              {BRANDS.map((b) => (
                <option key={b.slug} value={b.slug}>#{b.rank} {b.name} (¥{b.priceMonthly}/{b.dataGB}GB)</option>
              ))}
            </select>
            <div style={{ marginTop: 14, display: "grid", gap: 6 }}>
              <div>折前月付：<strong>¥{right.priceMonthly}/月</strong></div>
              <div>标称流量：<strong>{right.dataGB} GB</strong></div>
              <div>折前单价：<strong style={{ color: "#FF3981" }}>¥{right.unitCostPerGB.toFixed(3)}/GB</strong></div>
              <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                <CouponCopyButton code={right.couponCode} compact />
                <a href={right.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="btn-dark" style={{ padding: "5px 10px", fontSize: "0.8rem" }}>
                  官网 <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <h2 style={{ fontWeight: 900, marginBottom: "1.25rem" }}>重点横向对比专题（{COMPARISONS.length} 篇）</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1rem" }}>
          {COMPARISONS.map((c) => (
            <Link
              key={c.slug}
              to={`/compare/${c.slug}/`}
              style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721", boxShadow: "4px 4px 0 #191721" }}
            >
              <div style={{ fontWeight: 900, fontSize: "1.06rem", marginBottom: 8 }}>{c.title}</div>
              <div style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{c.verdict}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
