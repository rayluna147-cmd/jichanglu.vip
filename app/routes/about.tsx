import React from "react";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: `关于机场录（JICHANGLU） | ${SITE.name}` },
    { name: "description", content: "了解机场录的品牌理念、AFTERIMAGE 残像空间视觉主题与透明网络服务研究定位。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/about/` },
  ];
}

export default function AboutPage() {
  return (
    <article className="container" style={{ padding: "3.5rem 0" }}>
      <div className="reading-container prose">
        <div className="mono-tag" style={{ color: "#FF3981" }}>ABOUT JCL✳</div>
        <h1>关于机场录（JICHANGLU）</h1>
        <p>机场录是一个专注于机场推荐、品牌档案、月付套餐成本研究、客户端教程与网络百科的独立中文研究站。站点以「AFTERIMAGE — 残像空间」为视觉主题，结合交互式参数工具与克制透明的中文编辑判断，帮助读者在信息混杂的代理服务市场中做出理性选择。</p>
      </div>
    </article>
  );
}
