import React from "react";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: `推荐与评测方法 | ${SITE.name}` },
    { name: "description", content: "公开机场录的品牌收录标准、固定推荐顺序说明、单位流量成本计算公式与不虚构测速的编辑原则。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/methodology/` },
  ];
}

export default function MethodologyPage() {
  return (
    <article className="container" style={{ padding: "3.5rem 0" }}>
      <div className="reading-container prose">
        <div className="mono-tag" style={{ color: "#FF3981" }}>METHODOLOGY</div>
        <h1>机场录推荐与评测方法</h1>
        <p>机场录（jichanglu.vip）将「编辑推荐位」与「客观参数排序」明确拆分。全站默认推荐顺序固定为：光年梯、极连云、快狸、速界、边缘节点、可信云。</p>
        <h2>核心原则</h2>
        <ul>
          <li>只展示可核验的折前月付价格、标称月流量、优惠码与官方推广入口。</li>
          <li>不根据优惠码字面猜测折后价，所有实时折扣以品牌官网结账页为准。</li>
          <li>不虚构测速评分、不编造用户评价、不夸大专线稳定性。</li>
          <li>同价位中具备参数优势的品牌（如 15 元档可信云 60GB）必须如实说明。</li>
        </ul>
      </div>
    </article>
  );
}
