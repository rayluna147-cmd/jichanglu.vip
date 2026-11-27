import React from "react";
import { Link, useParams } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { getBrandBySlug } from "~/data/brands";
import { SITE } from "~/data/site";
import { CouponCopyButton } from "~/components/CouponCopyButton";
import { Magnet } from "~/components/reactbits/Magnet";
import { JsonLd } from "~/components/JsonLd";

export function meta({ params }: { params: { slug?: string } }) {
  const brand = params.slug ? getBrandBySlug(params.slug) : undefined;
  if (!brand) return [{ title: `品牌未找到 | ${SITE.name}` }];
  return [
    { title: `${brand.name}（${brand.enName}）品牌档案：¥${brand.priceMonthly}/${brand.dataGB}GB 与优惠码 ${brand.couponCode} | 机场录` },
    { name: "description", content: brand.editorialReason },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/brands/${brand.slug}/` },
  ];
}

export default function BrandDetailPage() {
  const { slug } = useParams();
  const brand = slug ? getBrandBySlug(slug) : undefined;
  if (!brand) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>品牌档案未找到</h1>
        <Link to="/brands/" className="btn-primary">返回品牌探索中心</Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: brand.name,
    alternateName: brand.enName,
    description: brand.editorialReason,
    url: `${SITE.domain}/brands/${brand.slug}/`,
    offers: {
      "@type": "Offer",
      price: brand.priceMonthly,
      priceCurrency: "CNY",
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section style={{ background: "#191721", color: "#F4F1FA", padding: "3.5rem 0", borderBottom: `5px solid ${brand.accentColor}` }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "2rem", alignItems: "center" }}>
          <div>
            <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 10 }}>
              BRAND DOSSIER / 固定推荐第 {brand.rank} 位 · {brand.tierLabel}
            </div>
            <h1 className="display-giant" style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)", margin: "0 0 1rem" }}>
              {brand.name}
            </h1>
            <p style={{ color: "#BEB6D1", fontSize: "1.05rem", marginBottom: "1.5rem" }}>{brand.editorialReason}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <Magnet strength={0.2}>
                <a
                  href={brand.affiliateUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="btn-primary"
                >
                  访问 {brand.name} 官网 <ArrowUpRight size={16} />
                </a>
              </Magnet>
              <CouponCopyButton code={brand.couponCode} />
              <Link to={`/stories/${brand.slug}/`} className="btn-outline" style={{ borderColor: "#F4F1FA", color: "#F4F1FA" }}>
                阅读 2500 字深度评测
              </Link>
            </div>
          </div>

          <div style={{ border: "3px solid #F4F1FA", overflow: "hidden", maxWidth: 380, justifySelf: "center" }}>
            <img src={brand.artworkPath} alt={`${brand.name} 艺术档案封面`} />
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "3.5rem 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
          <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721" }}>
            <div className="mono-tag">折前月付价格</div>
            <div style={{ fontSize: "2rem", fontWeight: 900 }}>¥{brand.priceMonthly}/月</div>
          </div>
          <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721" }}>
            <div className="mono-tag">标称月流量</div>
            <div style={{ fontSize: "2rem", fontWeight: 900 }}>{brand.dataGB} GB</div>
          </div>
          <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721" }}>
            <div className="mono-tag">折前单位流量成本</div>
            <div style={{ fontSize: "2rem", fontWeight: 900, color: "#FF3981" }}>¥{brand.unitCostPerGB.toFixed(3)}/GB</div>
          </div>
          <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "2px solid #191721" }}>
            <div className="mono-tag">专属优惠码</div>
            <div style={{ marginTop: 8 }}><CouponCopyButton code={brand.couponCode} /></div>
          </div>
        </div>

        <div className="prose" style={{ maxWidth: "100%" }}>
          <h2>优势与局限</h2>
          <ul>
            {brand.pros.map((p, i) => <li key={`pro-${i}`}><strong>优势：</strong>{p}</li>)}
            {brand.cons.map((c, i) => <li key={`con-${i}`}><strong>注意：</strong>{c}</li>)}
          </ul>

          <h2>适合人群与不适合人群</h2>
          <ul>
            {brand.targetAudience.map((t, i) => <li key={`fit-${i}`}><strong>适合：</strong>{t}</li>)}
            {brand.notSuitableFor.map((n, i) => <li key={`nofit-${i}`}><strong>不适合：</strong>{n}</li>)}
          </ul>

          <h2>购买前检查清单</h2>
          <ol>
            {brand.checkBeforeBuy.map((item, i) => <li key={`chk-${i}`}>{item}</li>)}
          </ol>

          <blockquote>
            资料来源与更新时间：{brand.evidenceNote}（更新于 {brand.updatedAt}）
          </blockquote>
        </div>
      </section>
    </>
  );
}
