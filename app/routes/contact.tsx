import React from "react";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: `联系与内容更正 | ${SITE.name}` },
    { name: "description", content: "向机场录编辑部反馈套餐参数变动、链接失效或内容更正建议。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/contact/` },
  ];
}

export default function ContactPage() {
  return (
    <article className="container" style={{ padding: "3.5rem 0" }}>
      <div className="reading-container prose">
        <div className="mono-tag" style={{ color: "#FF3981" }}>CONTACT & CORRECTIONS</div>
        <h1>联系与内容更正</h1>
        <p>如发现任何品牌的套餐价格、月流量配额、优惠码或客户端教程信息已发生变化，欢迎通过编辑部邮箱联系更正：</p>
        <p><strong>{SITE.contactEmail}</strong></p>
      </div>
    </article>
  );
}
