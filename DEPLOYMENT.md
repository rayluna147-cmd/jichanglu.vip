# 机场录（jichanglu.vip）交接与架构总览

- **架构**：React Router v7 Framework Mode (`react-router.config.ts` 中 `ssr: false` + `prerender()`)，纯静态输出至 `build/client/`，零运行时服务器依赖。
- **Cloudflare Pages 配置**：
  - 项目名：`jichanglu-vip`
  - 框架预设：`None`
  - 生产分支：`main`
  - 构建命令：`npm run build`
  - 输出目录：`build/client`
  - Node.js 版本：`>= 20`（推荐 22/24）
- **可选商业跳转**：`functions/go/[slug].ts` 采用严格 6 品牌白名单 + 302 跳转，杜绝开放重定向。
- **固定推荐顺序**（统一维护于 `app/data/brands.ts`）：
  1. 光年梯（`guangnianti` · PRIMARY · ¥18/120GB · `GNT80`）
  2. 极连云（`jilianyun` · FEATURED · ¥18/100GB · `JLY888`）
  3. 快狸（`kuaili` · FEATURED · ¥15/50GB · `kl888`）
  4. 速界（`sujie` · PARTNER · ¥15/50GB · `sujie888`）
  5. 边缘节点（`edgenova` · PARTNER · ¥25/100GB · `xk808`）
  6. 可信云（`kexinyun` · PARTNER · ¥15/60GB · `kxy80`）
