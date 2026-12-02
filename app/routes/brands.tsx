import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { BRANDS, type BrandProvider } from "~/data/brands";
import { SITE } from "~/data/site";
import { DomeGallery } from "~/components/reactbits/DomeGallery";
import { CouponCopyButton } from "~/components/CouponCopyButton";

export function meta() {
  return [
    { title: `品牌探索中心（当前收录 ${BRANDS.length} 家）：独立档案、套餐参数与优惠码 | 机场录` },
    { name: "description", content: "持续更新的机场品牌档案库，收录各品牌折前月付价格、标称月流量、优惠码与官方推广入口。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/brands/` },
  ];
}

export default function BrandsPage() {
  const [active, setActive] = useState<BrandProvider>(BRANDS[0]);

  return (
    <>
      <section style={{ background: "#F7E651", color: "#191721", padding: "3.5rem 0", borderBottom: "4px solid #191721" }}>
        <div className="container">
          <div className="mono-tag">BRAND ARCHIVE / 持续扩充的品牌档案库（当前 {BRANDS.length} 家）</div>
          <h1 className="display-giant" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "0.4rem 0 1rem" }}>
            品牌探索中心
          </h1>
          <DomeGallery selectedSlug={active.slug} onSelect={setActive} />
        </div>
      </section>

      <section className="container" style={{ padding: "3.5rem 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {BRANDS.map((brand) => (
            <article
              key={brand.slug}
              style={{
                background: "#FFFFFF",
                border: brand.rank === 1 ? "3px solid #FF3981" : "2px solid #191721",
                boxShadow: "6px 6px 0 #191721",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img src={brand.artworkPath} alt={`${brand.name} 品牌封面`} style={{ width: "100%", height: 220, objectFit: "cover" }} />
              <div style={{ padding: "1.4rem", display: "grid", gap: "0.85rem", flex: 1 }}>
                <div className="mono-tag" style={{ color: "#FF3981" }}>
                  0{brand.rank} · {brand.tierLabel}
                </div>
                <h2 style={{ margin: 0, fontSize: "1.55rem", fontWeight: 900 }}>
                  <Link to={`/brands/${brand.slug}/`}>{brand.name}</Link>
                </h2>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-muted)" }}>{brand.editorialReason}</p>
                <div style={{ display: "flex", gap: 14, fontFamily: "var(--font-mono)", fontWeight: 800 }}>
                  <span>¥{brand.priceMonthly}/月</span>
                  <span>{brand.dataGB}GB</span>
                  <span style={{ color: "#FF3981" }}>¥{brand.unitCostPerGB.toFixed(3)}/GB</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                  <CouponCopyButton code={brand.couponCode} compact />
                  <Link to={`/brands/${brand.slug}/`} className="btn-outline" style={{ padding: "6px 12px", fontSize: "0.82rem" }}>
                    档案
                  </Link>
                  <Link to={`/stories/${brand.slug}/`} className="btn-dark" style={{ padding: "6px 12px", fontSize: "0.82rem" }}>
                    评测
                  </Link>
                  <a
                    href={brand.affiliateUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: "6px 12px", fontSize: "0.82rem" }}
                  >
                    官网 <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
