import React from "react";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: `商业合作披露 | ${SITE.name}` },
    { name: "description", content: "机场录（jichanglu.vip）关于推广链接（rel=sponsored）、合作关系与编辑独立性的透明披露声明。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/disclosure/` },
  ];
}

export default function DisclosurePage() {
  return (
    <article className="container" style={{ padding: "3.5rem 0" }}>
      <div className="reading-container prose">
        <div className="mono-tag" style={{ color: "#FF3981" }}>COMMERCIAL DISCLOSURE</div>
        <h1>商业合作披露</h1>
        <p>机场录站内指向光年梯、极连云、快狸、速界、边缘节点与可信云的官网按钮均包含合作推广链接（已标注 <code>rel=&quot;sponsored noopener noreferrer&quot;</code>）。当你通过本站链接访问并完成合规购买时，本站可能获得一定比例的推广佣金，但不会增加你的额外支出。</p>
        <p>商业合作不会改变我们对真实参数的透明呈现：所有价格均为折前月付参考价，不虚构任何未核实的折扣或测速数据。</p>
      </div>
    </article>
  );
}
