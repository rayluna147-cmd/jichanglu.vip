# AGENTS.md — 机场录（jichanglu.vip）项目规则

## 自动构建、校验与推送规则
以后每次修改 `jichanglu.vip` 仓库中的代码、文章、品牌资料或配置后，必须按顺序自动执行：

1. 运行构建与预渲染：`npm run build`
2. 运行全站校验：`npm run validate`
3. 提交更改：`git add . && git commit -m "<清晰的提交说明>"`
4. 使用本地仓库凭据自动推送到 GitHub `main`（触发 Cloudflare Pages 自动部署上线）：
   ```powershell
   $env:GIT_TERMINAL_PROMPT="0"
   git -c credential.helper= -c credential.helper="store --file=.git/jcl-credentials" push origin main
   ```

## 核心约束
- 本站为长期持续更新的品牌与文章平台，`app/data/brands.ts` 支持随时新增更多品牌（全站文案、滑块范围、预渲染路由、展台与对比工具均自动适配 `BRANDS.length`），不得写死只有 6 个品牌。
- 禁止修改已有六个基础品牌的固定推荐顺序（光年梯、极连云、快狸、速界、边缘节点、可信云）、折前月付价格、标称月流量、优惠码及完整推广链接（保留可信云双斜杠）。
- 以后每次新增或定时推送的关键字文章，正文有效字数必须达到 **5000 字左右**（4500–5500 中文字符），结构完整、不虚构测速与折后价。
- 禁止推送到其他仓库，禁止强制推送，禁止提交 `.git/jcl-credentials` 或任何敏感凭据。
