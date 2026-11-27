import React from "react";
import { Link, useParams } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { getBrandBySlug } from "~/data/brands";
import { getComparisonBySlug } from "~/data/comparisons";
import { SITE } from "~/data/site";
import { CouponCopyButton } from "~/components/CouponCopyButton";

export function meta({ params }: { params: { slug?: string } }) {
  const cmp = params.slug ? getComparisonBySlug(params.slug) : undefined;
  if (!cmp) return [{ title: `对比未找到 | ${SITE.name}` }];
  return [
    { title: `${cmp.title} | ${SITE.name}` },
    { name: "description", content: cmp.description },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/compare/${cmp.slug}/` },
  ];
}

export default function CompareDetailPage() {
  const { slug } = useParams();
  const cmp = slug ? getComparisonBySlug(slug) : undefined;
  const left = cmp ? getBrandBySlug(cmp.leftSlug) : undefined;
  const right = cmp ? getBrandBySlug(cmp.rightSlug) : undefined;

  if (!cmp || !left || !right) {
    return (
      <div className="container" style={{ padding: "4rem 0" }}>
        <h1>对比专题未找到</h1>
        <Link to="/compare/" className="btn-primary">返回品牌比较中心</Link>
      </div>
    );
  }

  return (
    <article className="container" style={{ padding: "3rem 0" }}>
      <nav aria-label="面包屑" className="mono-tag" style={{ marginBottom: 14, color: "var(--text-muted)" }}>
        <Link to="/">首页</Link> / <Link to="/compare/">品牌比较</Link> / {left.name} vs {right.name}
      </nav>
      <h1 className="display-giant" style={{ fontSize: "clamp(1.9rem, 4.3vw, 3.2rem)", margin: "0 0 1rem" }}>
        {cmp.title}
      </h1>
      <p style={{ fontSize: "1.06rem", fontWeight: 700, padding: "1.2rem", background: "#F7E651", border: "2px solid #191721" }}>
        对比结论：{cmp.verdict}
      </p>

      <div className="prose" style={{ maxWidth: "100%", marginTop: "2rem" }}>
        <table>
          <thead>
            <tr>
              <th>对比维度</th>
              <th>{left.name}（#{left.rank}）</th>
              <th>{right.name}（#{right.rank}）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>折前月付价格</td>
              <td>¥{left.priceMonthly}/月</td>
              <td>¥{right.priceMonthly}/月</td>
            </tr>
            <tr>
              <td>标称月流量</td>
              <td>{left.dataGB} GB</td>
              <td>{right.dataGB} GB</td>
            </tr>
            <tr>
              <td>折前单位成本</td>
              <td>¥{left.unitCostPerGB.toFixed(3)}/GB</td>
              <td>¥{right.unitCostPerGB.toFixed(3)}/GB</td>
            </tr>
            <tr>
              <td>官方优惠码</td>
              <td><CouponCopyButton code={left.couponCode} compact /></td>
              <td><CouponCopyButton code={right.couponCode} compact /></td>
            </tr>
            <tr>
              <td>官方入口</td>
              <td>
                <a href={left.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" style={{ color: "#FF3981", fontWeight: 800 }}>
                  访问 {left.name} <ArrowUpRight size={14} style={{ display: "inline" }} />
                </a>
              </td>
              <td>
                <a href={right.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" style={{ color: "#FF3981", fontWeight: 800 }}>
                  访问 {right.name} <ArrowUpRight size={14} style={{ display: "inline" }} />
                </a>
              </td>
            </tr>
          </tbody>
        </table>

        <h2>核心差异要点</h2>
        <ul>
          {cmp.keyDifferences.map((d, i) => <li key={i}>{d}</li>)}
        </ul>

        <h2>什么情况选 {left.name}？</h2>
        <ul>
          {cmp.chooseLeftIf.map((d, i) => <li key={i}>{d}</li>)}
        </ul>

        <h2>什么情况选 {right.name}？</h2>
        <ul>
          {cmp.chooseRightIf.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
      </div>
    </article>
  );
}
