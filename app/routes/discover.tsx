import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { BRANDS } from "~/data/brands";
import { DISCOVER_TOPICS } from "~/data/topics";
import { SITE } from "~/data/site";
import { PriceGameWorkbench } from "~/components/PriceGameWorkbench";
import { CouponCopyButton } from "~/components/CouponCopyButton";
import { JsonLd } from "~/components/JsonLd";

export function meta() {
  return [
    { title: "2026 机场推荐：精选品牌真实月付套餐、单位流量成本与选购总指南 | 机场录" },
    {
      name: "description",
      content:
        "机场录核心机场推荐专题：按推荐顺序与客观参数双维度持续收录并解析各品牌月付套餐、单位流量成本与优惠码，附客户端分流指南。",
    },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/discover/` },
  ];
}

export default function DiscoverPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首页", item: `${SITE.domain}/` },
          { "@type": "ListItem", position: 2, name: "机场推荐", item: `${SITE.domain}/discover/` },
        ],
      },
      {
        "@type": "Article",
        headline: "2026 机场推荐：六大品牌真实月付套餐与选购总指南",
        dateModified: SITE.updatedAt,
        author: { "@type": "Organization", name: SITE.name },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section style={{ background: "#191721", color: "#F4F1FA", padding: "3.5rem 0", borderBottom: "4px solid #FF3981" }}>
        <div className="container">
          <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 8 }}>
            PILLAR / 核心关键词：机场推荐 · 更新于 {SITE.updatedAt}
          </div>
          <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "0 0 1rem" }}>
            2026 机场推荐：透明参数与真实月付成本总指南
          </h1>
          <p style={{ maxWidth: 760, color: "#BEB6D1", fontSize: "1.05rem", margin: 0 }}>
            本页是机场录（jichanglu.vip）针对「机场推荐」核心搜索意图的旗舰专题。我们公开展示六个收录品牌的折前月付价格、标称月流量、单位流量成本与专属优惠码，不虚构测速打分，也不凭空推算折后价。
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: "3rem 0" }}>
        <div className="prose" style={{ maxWidth: "100%" }}>
          <h2>一、结论先行：当前收录 {BRANDS.length} 家品牌推荐顺序与参数总表</h2>
          <p>
            本表随机场录品牌库长期动态扩充。在当前收录的 {BRANDS.length} 档基础月付套餐中，<strong>光年梯</strong>以折前 18 元/月提供 120GB 标称月流量（约 0.150 元/GB），拥有最高月流量与最低标称单位流量成本，列为核心主推第一位；<strong>极连云</strong>（18 元/100GB）位列第二；15 元入门档包含<strong>快狸</strong>（50GB）、<strong>速界</strong>（50GB）与<strong>可信云</strong>（60GB，同价位多 10GB）；<strong>边缘节点</strong>（25 元/100GB）下单前建议重点核实溢价对应的服务条件。后续新收录品牌将自动同步至本表与交互工作台。
          </p>

          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>推荐序</th>
                  <th>品牌</th>
                  <th>折前月付</th>
                  <th>标称月流量</th>
                  <th>折前单价</th>
                  <th>优惠码</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {BRANDS.map((b) => (
                  <tr key={b.slug}>
                    <td><strong>#{b.rank}</strong></td>
                    <td>
                      <Link to={`/brands/${b.slug}/`} style={{ fontWeight: 900, textDecoration: "underline" }}>
                        {b.name}
                      </Link>
                    </td>
                    <td>¥{b.priceMonthly}/月</td>
                    <td>{b.dataGB} GB</td>
                    <td>¥{b.unitCostPerGB.toFixed(3)}/GB</td>
                    <td><CouponCopyButton code={b.couponCode} compact /></td>
                    <td>
                      <a
                        href={b.affiliateUrl}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        style={{ fontWeight: 800, color: "#FF3981", display: "inline-flex", alignItems: "center", gap: 4 }}
                      >
                        官网 <ArrowUpRight size={14} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>二、实时预算与流量交互筛选</h2>
          <p>如果你希望脱离固定推荐顺序，直接按自己的月预算上限、最低流量需求或单位流量成本重排，可使用下方交互工作台：</p>
        </div>

        <div style={{ margin: "1.5rem 0 3rem" }}>
          <PriceGameWorkbench />
        </div>

        <div className="prose" style={{ maxWidth: "100%" }}>
          <h2>三、按细分需求继续探索</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", marginTop: "1.25rem" }}>
            {DISCOVER_TOPICS.map((t) => (
              <Link
                key={t.slug}
                to={t.path}
                style={{
                  padding: "1.25rem",
                  background: "#FFFFFF",
                  border: "2px solid #191721",
                  boxShadow: "4px 4px 0 #191721",
                }}
              >
                <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 6 }}>{t.keyword}</div>
                <div style={{ fontWeight: 900, fontSize: "1.08rem", marginBottom: 6 }}>{t.h1}</div>
                <div style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{t.summary.slice(0, 72)}…</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
