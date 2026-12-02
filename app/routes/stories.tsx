import React from "react";
import { Link } from "react-router";
import { BRANDS } from "~/data/brands";
import { BRAND_REVIEWS } from "~/data/reviews";
import { SITE } from "~/data/site";
import { PixelTransition } from "~/components/reactbits/PixelTransition";

export function meta() {
  return [
    { title: `品牌深度评测（共 ${BRAND_REVIEWS.length} 篇）：透明参数与下单前核查清单 | 机场录` },
    { name: "description", content: "持续更新的独立原创深度品牌评测库，基于真实折前月付价格、标称流量与优惠码，拒绝模板化吹捧与虚构测速。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/stories/` },
  ];
}

export default function StoriesPage() {
  return (
    <>
      <section style={{ background: "#C4B5FF", color: "#191721", padding: "3.5rem 0", borderBottom: "4px solid #191721" }}>
        <div className="container">
          <div className="mono-tag">REVIEW GALLERY / 持续更新的独立深度评测（共 {BRAND_REVIEWS.length} 篇）</div>
          <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "0.4rem 0 0.8rem" }}>
            深度评测展览
          </h1>
          <p style={{ maxWidth: 680, margin: 0, fontWeight: 600 }}>
            每篇评测围绕不同叙事切入点展开，完整披露固定推荐位置、折前月付、单位流量成本、优缺点、适合与不适合人群及下单前核验清单。
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: "3.5rem 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {BRAND_REVIEWS.map((review) => {
            const brand = BRANDS.find((b) => b.slug === review.brandSlug)!;
            return (
              <article
                key={review.slug}
                style={{
                  background: "#FFFFFF",
                  border: "3px solid #191721",
                  boxShadow: "6px 6px 0 #191721",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <PixelTransition
                  pixelColor={brand.accentColor}
                  firstContent={<img src={brand.artworkPath} alt={`${brand.name} 评测封面`} style={{ width: "100%", height: 210, objectFit: "cover" }} />}
                  secondContent={
                    <div style={{ height: 210, padding: "1.25rem", background: "#191721", color: "#F4F1FA", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <span className="mono-tag" style={{ color: "#F7E651" }}>{review.angle}</span>
                      <p style={{ margin: 0, fontSize: "0.9rem" }}>{review.summaryVerdict}</p>
                    </div>
                  }
                />
                <div style={{ padding: "1.35rem", display: "grid", gap: "0.75rem", flex: 1 }}>
                  <div className="mono-tag" style={{ color: "#FF3981" }}>
                    0{brand.rank} · {brand.name} · ¥{brand.priceMonthly}/{brand.dataGB}GB · {review.readingMinutes} 分钟阅读
                  </div>
                  <h2 style={{ margin: 0, fontSize: "1.22rem", fontWeight: 900, lineHeight: 1.4 }}>
                    <Link to={`/stories/${review.slug}/`}>{review.title}</Link>
                  </h2>
                  <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted)" }}>{review.subtitle}</p>
                  <Link to={`/stories/${review.slug}/`} className="btn-dark" style={{ marginTop: "auto" }}>
                    阅读全文 →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
