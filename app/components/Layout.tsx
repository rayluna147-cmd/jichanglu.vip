import React from "react";
import { Link } from "react-router";
import { BubbleMenu } from "./reactbits/BubbleMenu";
import { SITE } from "~/data/site";
import { BRANDS } from "~/data/brands";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <BubbleMenu />
      <main id="main-content" style={{ flex: 1, paddingTop: 84 }}>
        {children}
      </main>
      <footer
        style={{
          background: "#191721",
          color: "#F4F1FA",
          borderTop: "4px solid #FF3981",
          padding: "4.5rem 0 2.5rem",
          marginTop: "4rem",
        }}
      >
        <div className="container">
          <div
            className="display-giant"
            style={{
              fontSize: "clamp(3.2rem, 11vw, 9.5rem)",
              color: "#F4F1FA",
              letterSpacing: "-0.05em",
              marginBottom: "2.2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "1rem",
            }}
          >
            <span>JCL✳</span>
            <span style={{ color: "#FF3981" }}>机场录</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "2rem",
              paddingBottom: "2.5rem",
              borderBottom: "1px solid rgba(244,241,250,0.18)",
            }}
          >
            <div>
              <div className="mono-tag" style={{ color: "#F7E651", marginBottom: 12 }}>
                核心专题
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8, fontSize: "0.92rem" }}>
                <li><Link to="/discover/">机场推荐（核心指南）</Link></li>
                <li><Link to="/discover/stable/">稳定机场选购</Link></li>
                <li><Link to="/discover/value/">性价比机场排行</Link></li>
                <li><Link to="/discover/budget/">便宜机场与低预算</Link></li>
                <li><Link to="/lab/">套餐研究中心</Link></li>
                <li><Link to="/compare/">品牌横向对比</Link></li>
              </ul>
            </div>

            <div>
              <div className="mono-tag" style={{ color: "#C4B5FF", marginBottom: 12 }}>
                精选品牌档案（共 {BRANDS.length} 家）
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8, fontSize: "0.92rem" }}>
                {BRANDS.map((b) => (
                  <li key={b.slug}>
                    <Link to={`/brands/${b.slug}/`}>
                      0{b.rank}. {b.name}（¥{b.priceMonthly}/{b.dataGB}GB）
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 12 }}>
                知识库与工具
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8, fontSize: "0.92rem" }}>
                <li><Link to="/stories/">品牌深度评测</Link></li>
                <li><Link to="/guide/">客户端使用指南</Link></li>
                <li><Link to="/wiki/">网络百科</Link></li>
                <li><Link to="/journal/">全部编辑文章</Link></li>
                <li><Link to="/search/">全站中文搜索</Link></li>
              </ul>
            </div>

            <div>
              <div className="mono-tag" style={{ color: "#F4F1FA", marginBottom: 12 }}>
                编辑部与合规
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8, fontSize: "0.92rem" }}>
                <li><Link to="/methodology/">推荐与评测方法</Link></li>
                <li><Link to="/disclosure/">商业合作披露</Link></li>
                <li><Link to="/about/">关于机场录</Link></li>
                <li><Link to="/privacy/">隐私政策</Link></li>
                <li><Link to="/terms/">使用条款</Link></li>
                <li><Link to="/contact/">联系与更正</Link></li>
              </ul>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "1rem",
              paddingTop: "1.5rem",
              fontSize: "0.84rem",
              color: "#BEB6D1",
            }}
          >
            <div>
              © 2026 {SITE.name}（{SITE.enName} / {SITE.domain}）· 视觉主题：{SITE.themeName}
            </div>
            <div>
              商业披露：本站包含合作推广链接（rel=&quot;sponsored&quot;），所有价格均为折前月付参考价，不虚构测速与折后价。
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
