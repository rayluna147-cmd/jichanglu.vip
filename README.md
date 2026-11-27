# 机场录（JICHANGLU / JCL.）

- **正式域名**：https://jichanglu.vip/
- **视觉主题**：AFTERIMAGE — 残像空间
- **技术架构**：React Router v7 Framework Mode (`ssr: false` + 静态预渲染) + Vite + React 19 + TypeScript + CSS Modules + Pagefind
- **构建输出目录**：`build/client/`（114 个独立预渲染静态 HTML 页面）

## 快速命令

```bash
npm install
npm run dev        # 本地开发服务器
npm run build      # 静态预渲染 + Sitemap/Robots/RSS/404/IndexNow/Pagefind
npm run preview    # 本地预览 build/client (端口 4173)
npm run validate   # 校验全部 114 个页面、6 大品牌顺序/优惠码/链接及无旧域名残留
npm run seo:audit  # 校验 Title / Description / Canonical 完整性
npm run indexnow   # IndexNow 差异化提交（默认 dry-run，生产上线后加 --live）
```

Windows 用户可直接双击 `打开网站预览.bat` 一键启动本地静态预览并打开浏览器。
