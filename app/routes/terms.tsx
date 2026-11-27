import React from "react";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: `使用条款 | ${SITE.name}` },
    { name: "description", content: "机场录（jichanglu.vip）内容参考边界与免责声明。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/terms/` },
  ];
}

export default function TermsPage() {
  return (
    <article className="container" style={{ padding: "3.5rem 0" }}>
      <div className="reading-container prose">
        <div className="mono-tag" style={{ color: "#FF3981" }}>TERMS OF USE</div>
        <h1>使用条款</h1>
        <p>本站所有套餐价格、月流量与优惠码均基于收录时的公开基础资料整理，仅供信息参考。第三方服务商可能随时调整定价、优惠活动与服务条款，请在付款前以目标品牌官网结账页与服务协议为准。</p>
      </div>
    </article>
  );
}
