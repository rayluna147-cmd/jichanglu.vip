import React from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, Link } from "react-router";
import type { Route } from "./+types/root";
import { Layout as SiteShell } from "./components/Layout";
import { SITE } from "./data/site";
import "./styles/global.css";

export function meta() {
  return [
    { title: `${SITE.name}（${SITE.enName}）— 机场推荐、品牌档案、套餐比较与客户端知识库` },
    { name: "description", content: SITE.description },
    { property: "og:site_name", content: SITE.name },
    { property: "og:type", content: "website" },
    { property: "og:image", content: `${SITE.domain}/og-cover.svg` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  return (
    <section className="container" style={{ padding: "5rem 0", textAlign: "center" }}>
      <div className="mono-tag" style={{ color: "#FF3981", marginBottom: 12 }}>
        HTTP {status} / AFTERIMAGE
      </div>
      <h1 className="display-giant" style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)", margin: "0 0 1rem" }}>
        页面未找到
      </h1>
      <p style={{ maxWidth: 520, margin: "0 auto 2rem", color: "var(--text-muted)" }}>
        你访问的地址可能已移动或不存在。请返回机场录首页或使用全站中文搜索查找相关专题。
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <Link to="/" className="btn-primary">返回首页</Link>
        <Link to="/discover/" className="btn-dark">查看机场推荐</Link>
        <Link to="/search/" className="btn-outline">全站搜索</Link>
      </div>
    </section>
  );
}
