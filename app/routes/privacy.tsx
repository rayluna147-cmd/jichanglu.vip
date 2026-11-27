import React from "react";
import { SITE } from "~/data/site";

export function meta() {
  return [
    { title: `隐私政策 | ${SITE.name}` },
    { name: "description", content: "机场录（jichanglu.vip）隐私保护与静态站点无多余追踪说明。" },
    { tagName: "link", rel: "canonical", href: `${SITE.domain}/privacy/` },
  ];
}

export default function PrivacyPage() {
  return (
    <article className="container" style={{ padding: "3.5rem 0" }}>
      <div className="reading-container prose">
        <div className="mono-tag" style={{ color: "#FF3981" }}>PRIVACY POLICY</div>
        <h1>隐私政策</h1>
        <p>机场录为静态预渲染网站，不要求用户注册账号，也不收集个人敏感身份信息。当你点击站内外部推广链接跳转至第三方品牌官网时，相关隐私条款由目标网站独立负责。</p>
      </div>
    </article>
  );
}
