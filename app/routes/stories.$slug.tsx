import React from "react";
import { Link, useParams } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { getBrandBySlug } from "~/data/brands";
import { getReviewBySlug } from "~/data/reviews";
import { SITE } from "~/data/site";
import { CouponCopyButton } from "~/components/CouponCopyButton";
import { Magnet } from "~/components/reactbits/Magnet";
import { JsonLd } from "~/components/JsonLd";

export function meta({ params }: { params: { slug?: string } }) {
  const review = params.slug ? getReviewBySlug(params.slug) : undefined;
  if (!review) return [{ title: `评测未找到 | ${SITE.name}` }];
  return [
    { title: `${review.title} | ${SITE.name}` },
    { name: "description", content: review.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/stories/${review.slug}/` },
  ];
}

export default function StoryDetailPage() {
  const { slug } = useParams();
  const review = slug ? getReviewBySlug(slug) : undefined;
  const brand = review ? getBrandBySlug(review.brandSlug) : undefined;

  if (!review || !brand) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>评测文章未找到</h1>
        <Link to="/stories/" className="btn-primary">返回深度评测</Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: review.title,
        description: review.description,
        datePublished: review.updatedAt,
        dateModified: review.updatedAt,
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name },
      },
      {
        "@type": "FAQPage",
        mainEntity: review.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article>
        <header style={{ background: "#C4B5FF", color: "#191721", padding: "3.5rem 0", borderBottom: "4px solid #191721" }}>
          <div className="container">
            <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 12 }}>
              <Link to="/">首页</Link> / <Link to="/stories/">深度评测</Link> / {brand.name}
            </nav>
            <div className="mono-tag" style={{ color: "#191721", marginBottom: 8 }}>
              固定推荐第 {brand.rank} 位 · {brand.tierLabel} · 切入视角：{review.angle}
            </div>
            <h1 className="display-giant" style={{ fontSize: "clamp(1.9rem, 4.4vw, 3.3rem)", margin: "0 0 1rem", lineHeight: 1.15 }}>
              {review.title}
            </h1>
            <p style={{ fontSize: "1.1rem", fontWeight: 700, maxWidth: 780, margin: "0 0 1.5rem" }}>{review.subtitle}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <Magnet strength={0.2}>
                <a href={brand.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="btn-primary">
                  直达 {brand.name} 官网 <ArrowUpRight size={16} />
                </a>
              </Magnet>
              <CouponCopyButton code={brand.couponCode} />
              <Link to={`/brands/${brand.slug}/`} className="btn-dark">
                查看 {brand.name} 参数档案
              </Link>
            </div>
          </div>
        </header>

        <div className="container" style={{ padding: "3rem 0", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "2rem" }}>
          <div className="reading-container">
            <div style={{ padding: "1.35rem", background: "#191721", color: "#F4F1FA", borderLeft: "6px solid #FF3981", marginBottom: "2rem" }}>
              <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 6 }}>核心评测结论</div>
              <p style={{ margin: 0 }}>{review.summaryVerdict}</p>
            </div>

            <nav aria-label="文章目录" style={{ padding: "1rem 1.25rem", background: "#FFFFFF", border: "2px solid #191721", marginBottom: "2rem" }}>
              <div className="mono-tag" style={{ marginBottom: 8 }}>目录索引</div>
              <ol style={{ margin: 0, paddingLeft: "1.25rem", display: "grid", gap: 6 }}>
                {review.sections.map((s) => (
                  <li key={s.id}><a href={`#${s.id}`} style={{ textDecoration: "underline" }}>{s.heading}</a></li>
                ))}
              </ol>
            </nav>

            <div className="prose">
              {review.sections.map((section) => (
                <section key={section.id} id={section.id}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </section>
              ))}

              <h2>常见问题（FAQ）</h2>
              {review.faq.map((item, idx) => (
                <div key={idx} style={{ marginBottom: "1.25rem", padding: "1rem 1.2rem", background: "#FFFFFF", border: "2px solid #191721" }}>
                  <h3 style={{ margin: "0 0 0.45rem" }}>{item.q}</h3>
                  <p style={{ margin: 0 }}>{item.a}</p>
                </div>
              ))}

              <blockquote>
                资料来源与更新时间：{brand.evidenceNote} · 最后更新：{review.updatedAt}
              </blockquote>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
