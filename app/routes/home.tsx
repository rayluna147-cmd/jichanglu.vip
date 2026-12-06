import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { BRANDS, type BrandProvider } from "~/data/brands";
import { BRAND_REVIEWS } from "~/data/reviews";
import { DISCOVER_TOPICS, GUIDE_TOPICS, WIKI_TOPICS } from "~/data/topics";
import { JOURNAL_ARTICLES } from "~/data/articles";
import { SITE } from "~/data/site";
import { OrbitImages, type OrbitImageItem, type OrbitShape } from "~/components/reactbits/OrbitImages";
import { DomeGallery } from "~/components/reactbits/DomeGallery";
import { PixelTransition } from "~/components/reactbits/PixelTransition";
import { ImageTrail } from "~/components/reactbits/ImageTrail";
import { ScrollVelocity } from "~/components/reactbits/ScrollVelocity";
import { Magnet } from "~/components/reactbits/Magnet";
import { PriceGameWorkbench } from "~/components/PriceGameWorkbench";
import { CouponCopyButton } from "~/components/CouponCopyButton";
import { JsonLd } from "~/components/JsonLd";

const HOME_TITLE = "机场推荐｜2026稳定机场、性价比机场与选择指南 - 机场录";
const HOME_DESCRIPTION =
  "2026机场推荐指南，整理机场品牌评测、折前月付套餐价格、单位流量成本、线路类型、流量规则与客户端兼容信息，涵盖Clash Verge、Shadowrocket小火箭、Windows、macOS、Android及iOS客户端，帮助用户了解稳定机场与性价比机场选择标准、比较不同品牌的特点与使用场景。";

export function meta() {
  return [
    { title: HOME_TITLE },
    { name: "description", content: HOME_DESCRIPTION },
    { property: "og:title", content: HOME_TITLE },
    { property: "og:description", content: HOME_DESCRIPTION },
    { property: "og:url", content: `${SITE.domain}/` },
    { property: "og:type", content: "website" },
    { property: "og:image", content: `${SITE.domain}/og-cover.svg` },
    { name: "twitter:title", content: HOME_TITLE },
    { name: "twitter:description", content: HOME_DESCRIPTION },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/` },
  ];
}

export default function HomePage() {
  const [orbitShape, setOrbitShape] = useState<OrbitShape>("tilted");
  const [orbitSpeed, setOrbitSpeed] = useState<number>(1);
  const [orbitPaused, setOrbitPaused] = useState<boolean>(false);
  const [orbitDir, setOrbitDir] = useState<"cw" | "ccw">("cw");
  const [selectedBrand, setSelectedBrand] = useState<BrandProvider>(BRANDS[0]);

  const orbitItems: OrbitImageItem[] = useMemo(
    () => [
      ...BRANDS.map((b) => ({
        id: b.slug,
        src: b.artworkPath,
        alt: `${b.name} 品牌艺术封面`,
        label: `0${b.rank} ${b.name}`,
        brandSlug: b.slug,
      })),
      { id: "art-signal", src: "/art/orbit-signal.svg", alt: "SIGNAL 连接残像", label: "SIGNAL" },
      { id: "art-mesh", src: "/art/orbit-mesh.svg", alt: "MESH 路由网络", label: "MESH" },
      { id: "art-prism", src: "/art/orbit-prism.svg", alt: "PRISM 光谱折射", label: "PRISM" },
      { id: "art-pulse", src: "/art/orbit-pulse.svg", alt: "PULSE 脉冲节律", label: "PULSE" },
    ],
    []
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.domain}/#organization`,
        name: SITE.name,
        alternateName: SITE.enName,
        url: `${SITE.domain}/`,
        logo: `${SITE.domain}/favicon.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.domain}/#website`,
        name: SITE.name,
        url: `${SITE.domain}/`,
        inLanguage: "zh-CN",
        publisher: { "@id": `${SITE.domain}/#organization` },
      },
      {
        "@type": "ItemList",
        name: "机场录六大品牌固定推荐序列",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: BRANDS.map((b) => ({
          "@type": "ListItem",
          position: b.rank,
          name: b.name,
          url: `${SITE.domain}/brands/${b.slug}/`,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* SCENE A: AFTERIMAGE EXPERIENCE */}
      <section
        aria-label="AFTERIMAGE 残像空间首屏"
        style={{
          background: "var(--color-porcelain)",
          borderBottom: "4px solid var(--color-ink)",
          padding: "1.5rem 0 2.5rem",
        }}
      >
        <div className="container">
          <OrbitImages
            items={orbitItems}
            shape={orbitShape}
            speed={orbitSpeed}
            paused={orbitPaused}
            direction={orbitDir}
            activeId={selectedBrand.slug}
            onSelectItem={(item) => {
              const found = BRANDS.find((b) => b.slug === item.brandSlug);
              if (found) setSelectedBrand(found);
            }}
          >
            <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 8 }}>
              JCL✳ / AFTERIMAGE — 残像空间
            </div>
            <div
              className="display-giant"
              style={{
                fontSize: "clamp(2.2rem, 5.4vw, 4.1rem)",
                color: "#191721",
                marginBottom: 8,
              }}
            >
              RECONNECT.
            </div>
            <p style={{ margin: "0 0 10px", fontSize: "1.18rem", fontWeight: 800, color: "#191721" }}>
              重新发现你的连接
            </p>
            <h1
              style={{
                margin: "0 auto 1.25rem",
                fontSize: "clamp(1.25rem, 2.3vw, 1.6rem)",
                lineHeight: 1.45,
                fontWeight: 900,
                color: "#191721",
              }}
            >
              机场推荐：2026稳定机场、性价比机场与选择指南
            </h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
              <Magnet strength={0.2}>
                <Link to="/discover/" className="btn-primary">
                  进入机场推荐核心指南
                </Link>
              </Magnet>
              <Link to="/lab/" className="btn-dark">
                打开套餐成本工作台
              </Link>
            </div>
          </OrbitImages>

          {/* SCENE B: INTERACTIVE CONTROL */}
          <div
            aria-label="轨道装置交互控制器"
            style={{
              marginTop: "1.25rem",
              padding: "1.1rem 1.35rem",
              background: "#191721",
              color: "#F4F1FA",
              border: "3px solid #191721",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <div>
              <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 6 }}>
                ORBIT SHAPE / 轨道形态
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {(
                  [
                    ["tilted", "倾斜轨道"],
                    ["ellipse", "椭圆环绕"],
                    ["figure8", "∞ 交叉轨"],
                    ["asymmetric", "不规则轨"],
                  ] as [OrbitShape, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setOrbitShape(key)}
                    style={{
                      padding: "4px 9px",
                      border: "1px solid #F4F1FA",
                      background: orbitShape === key ? "#FF3981" : "transparent",
                      color: "#F4F1FA",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="orbit-speed" className="mono-tag" style={{ color: "#C4B5FF", display: "block", marginBottom: 6 }}>
                SPEED / 速度：{orbitSpeed.toFixed(1)}x
              </label>
              <input
                id="orbit-speed"
                type="range"
                min={0.3}
                max={2.4}
                step={0.1}
                value={orbitSpeed}
                onChange={(e) => setOrbitSpeed(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#F7E651" }}
              />
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setOrbitPaused((v) => !v)}
                className="btn-outline"
                style={{ padding: "6px 12px", fontSize: "0.8rem", borderColor: "#F7E651", color: "#F7E651" }}
              >
                {orbitPaused ? <Play size={14} /> : <Pause size={14} />}
                <span>{orbitPaused ? "继续轨道" : "暂停动态"}</span>
              </button>
              <button
                type="button"
                onClick={() => setOrbitDir((d) => (d === "cw" ? "ccw" : "cw"))}
                className="btn-outline"
                style={{ padding: "6px 12px", fontSize: "0.8rem", borderColor: "#C4B5FF", color: "#C4B5FF" }}
              >
                <RotateCcw size={14} />
                <span>{orbitDir === "cw" ? "正向" : "反向"}</span>
              </button>
            </div>

            <div style={{ borderLeft: "2px solid rgba(244,241,250,0.22)", paddingLeft: "1rem" }}>
              <div className="mono-tag" style={{ color: "#FF3981" }}>
                当前选中：#{selectedBrand.rank} {selectedBrand.name}
              </div>
              <div style={{ fontSize: "0.86rem", marginTop: 4 }}>
                ¥{selectedBrand.priceMonthly}/月 · {selectedBrand.dataGB}GB · 码{" "}
                <strong style={{ color: "#F7E651" }}>{selectedBrand.couponCode}</strong>{" "}
                <Link to={`/brands/${selectedBrand.slug}/`} style={{ textDecoration: "underline", marginLeft: 6 }}>
                  档案 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE C: FEATURED BRANDS (Acid Yellow + Ink Black) */}
      <section
        aria-label="精选品牌探索空间"
        style={{
          background: "var(--color-yellow)",
          color: "var(--color-ink)",
          borderBottom: "4px solid var(--color-ink)",
          padding: "4.5rem 0",
        }}
      >
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "2rem" }}>
            <div>
              <div className="mono-tag">SCENE C / FEATURED BRANDS — 持续更新的品牌档案库（当前 {BRANDS.length} 家）</div>
              <h2 className="display-giant" style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", margin: "0.4rem 0 0" }}>
                2026机场推荐与品牌选择指南
              </h2>
            </div>
            <Link to="/brands/" className="btn-dark">
              查看全部 {BRANDS.length} 家品牌档案
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center" }}>
            <DomeGallery selectedSlug={selectedBrand.slug} onSelect={setSelectedBrand} />

            <div
              className="cut-corner"
              style={{
                background: "#191721",
                color: "#F4F1FA",
                padding: "2rem",
                border: "3px solid #191721",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span className="mono-tag" style={{ color: "#FF3981" }}>
                  RANK 0{selectedBrand.rank} / {selectedBrand.tierLabel}
                </span>
                <span className="mono-tag" style={{ color: "#F7E651" }}>
                  ¥{selectedBrand.unitCostPerGB.toFixed(3)}/GB
                </span>
              </div>
              <h3 style={{ fontSize: "2rem", fontWeight: 900, margin: "0 0 0.5rem" }}>{selectedBrand.name}</h3>
              <p style={{ color: "#BEB6D1", margin: "0 0 1.25rem", fontSize: "0.95rem" }}>
                {selectedBrand.editorialReason}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 10,
                  marginBottom: "1.4rem",
                  padding: "12px",
                  background: "rgba(244,241,250,0.06)",
                }}
              >
                <div>
                  <div className="mono-tag" style={{ opacity: 0.7 }}>折前月付</div>
                  <div style={{ fontSize: "1.35rem", fontWeight: 900, color: "#F7E651" }}>¥{selectedBrand.priceMonthly}</div>
                </div>
                <div>
                  <div className="mono-tag" style={{ opacity: 0.7 }}>标称月流量</div>
                  <div style={{ fontSize: "1.35rem", fontWeight: 900 }}>{selectedBrand.dataGB}GB</div>
                </div>
                <div>
                  <div className="mono-tag" style={{ opacity: 0.7 }}>优惠码</div>
                  <div style={{ marginTop: 2 }}>
                    <CouponCopyButton code={selectedBrand.couponCode} compact />
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Magnet strength={0.2}>
                  <a
                    href={selectedBrand.affiliateUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="btn-primary"
                  >
                    访问 {selectedBrand.name} 官网 <ArrowUpRight size={16} />
                  </a>
                </Magnet>
                <Link
                  to={`/stories/${selectedBrand.slug}/`}
                  className="btn-outline"
                  style={{ borderColor: "#F4F1FA", color: "#F4F1FA" }}
                >
                  阅读深度评测
                </Link>
              </div>
            </div>
          </div>

          {/* Quick 6-brand selector strip */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "1.75rem" }}>
            {BRANDS.map((b) => (
              <button
                key={b.slug}
                type="button"
                onClick={() => setSelectedBrand(b)}
                style={{
                  padding: "8px 14px",
                  border: "2px solid #191721",
                  background: selectedBrand.slug === b.slug ? "#191721" : "#F4F1FA",
                  color: selectedBrand.slug === b.slug ? "#F7E651" : "#191721",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                0{b.rank}. {b.name} · ¥{b.priceMonthly}/{b.dataGB}GB
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE D: THE PRICE GAME */}
      <section aria-label="套餐价格交互比较" style={{ padding: "4.5rem 0", borderBottom: "4px solid var(--color-ink)" }}>
        <div className="container">
          <div style={{ marginBottom: "2rem" }}>
            <div className="mono-tag" style={{ color: "#FF3981" }}>SCENE D / THE PRICE GAME</div>
            <h2 className="display-giant" style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "0.4rem 0 0.6rem" }}>
              机场套餐价格与流量怎么比较？
            </h2>
            <p style={{ margin: 0, maxWidth: 680, color: "var(--text-muted)" }}>
              拖动预算滑块与月流量需求，实时重排当前收录的 {BRANDS.length} 个品牌真实折前月付参数。编辑推荐顺序与单位流量成本排序完全独立透明。
            </p>
          </div>
          <PriceGameWorkbench />
        </div>
      </section>

      {/* SCENE E: REVIEW GALLERY (Phantom Purple) */}
      <section
        aria-label="六篇深度评测展览"
        style={{
          background: "var(--color-purple)",
          color: "var(--color-ink)",
          borderBottom: "4px solid var(--color-ink)",
          padding: "4.5rem 0",
        }}
      >
        <ImageTrail images={BRANDS.map((b) => b.artworkPath)}>
          <div className="container">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "2rem" }}>
              <div>
                <div className="mono-tag">SCENE E / REVIEW GALLERY</div>
                <h2 className="display-giant" style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "0.4rem 0 0" }}>
                  独立品牌深度评测（{BRAND_REVIEWS.length} 篇）
                </h2>
              </div>
              <Link to="/stories/" className="btn-dark">进入评测总览</Link>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {BRAND_REVIEWS.map((review) => {
                const brand = BRANDS.find((b) => b.slug === review.brandSlug)!;
                return (
                  <article
                    key={review.slug}
                    style={{
                      background: "#F4F1FA",
                      border: "3px solid #191721",
                      boxShadow: "6px 6px 0 #191721",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <PixelTransition
                      pixelColor={brand.accentColor}
                      firstContent={
                        <img
                          src={brand.artworkPath}
                          alt={`${brand.name} 评测封面`}
                          style={{ width: "100%", height: 200, objectFit: "cover" }}
                        />
                      }
                      secondContent={
                        <div
                          style={{
                            height: 200,
                            padding: "1.25rem",
                            background: "#191721",
                            color: "#F4F1FA",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                        >
                          <span className="mono-tag" style={{ color: "#F7E651" }}>{review.angle}</span>
                          <p style={{ margin: 0, fontSize: "0.9rem" }}>{review.summaryVerdict.slice(0, 88)}…</p>
                          <span className="mono-tag" style={{ color: "#FF3981" }}>点击下方进入全文 →</span>
                        </div>
                      }
                    />
                    <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.85rem" }}>
                      <div>
                        <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 6 }}>
                          0{brand.rank} · {brand.name} · ¥{brand.priceMonthly}/{brand.dataGB}GB
                        </div>
                        <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.15rem", fontWeight: 900, lineHeight: 1.4 }}>
                          <Link to={`/stories/${review.slug}/`}>{review.title}</Link>
                        </h3>
                      </div>
                      <Link to={`/stories/${review.slug}/`} className="btn-dark" style={{ width: "100%", padding: "0.65rem" }}>
                        阅读完整评测 →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </ImageTrail>
      </section>

      {/* SCENE F: KNOWLEDGE SPACE */}
      <section aria-label="知识库与专题索引" style={{ padding: "4.5rem 0", borderBottom: "4px solid var(--color-ink)" }}>
        <div className="container">
          <div className="mono-tag" style={{ color: "#FF3981" }}>SCENE F / KNOWLEDGE SPACE</div>
          <h2 className="display-giant" style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "0.4rem 0 2rem" }}>
            Clash、小火箭与各平台客户端指南及线路知识
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
            <div style={{ borderTop: "4px solid #FF3981", paddingTop: "1rem" }}>
              <h3 style={{ margin: "0 0 1rem", fontWeight: 900 }}>核心选购专题</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                <li><Link to="/discover/" style={{ fontWeight: 800 }}>→ 机场推荐：2026 完整选购总指南</Link></li>
                {DISCOVER_TOPICS.map((t) => (
                  <li key={t.slug}><Link to={t.path}>→ {t.h1}</Link></li>
                ))}
              </ul>
            </div>

            <div style={{ borderTop: "4px solid #191721", paddingTop: "1rem" }}>
              <h3 style={{ margin: "0 0 1rem", fontWeight: 900 }}>客户端与网络百科</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                {GUIDE_TOPICS.slice(0, 4).map((t) => (
                  <li key={t.slug}><Link to={t.path}>→ {t.h1}</Link></li>
                ))}
                {WIKI_TOPICS.slice(0, 3).map((t) => (
                  <li key={t.slug}><Link to={t.path}>→ {t.h1}</Link></li>
                ))}
              </ul>
            </div>

            <div style={{ borderTop: "4px solid #C4B5FF", paddingTop: "1rem" }}>
              <h3 style={{ margin: "0 0 1rem", fontWeight: 900 }}>最新编辑文章（共 {JOURNAL_ARTICLES.length} 篇）</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                {JOURNAL_ARTICLES.slice(0, 7).map((a) => (
                  <li key={a.slug}><Link to={`/journal/${a.slug}/`}>→ {a.title}</Link></li>
                ))}
              </ul>
              <Link to="/journal/" className="btn-outline" style={{ marginTop: "1rem" }}>
                浏览全部 {JOURNAL_ARTICLES.length} 篇文章
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE G: FINAL EXPERIENCE */}
      <section aria-label="残像动态收尾" style={{ padding: "3.5rem 0 1rem", background: "#F4F1FA" }}>
        <ScrollVelocity
          texts={[
            `JCL✳ 机场录 · ${BRANDS.map((b) => `${b.name} ¥${b.priceMonthly}/${b.dataGB}GB`).join(" · ")}`,
            "AFTERIMAGE 残像空间 · 持续更新品牌档案 · 独立评测 · 真实单位流量成本 · 月付起步 · RECONNECT.",
          ]}
          baseVelocity={36}
          className="display-giant"
        />
      </section>
    </>
  );
}
