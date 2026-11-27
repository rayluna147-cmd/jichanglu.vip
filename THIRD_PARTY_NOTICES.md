# THIRD_PARTY_NOTICES

本项目参考并适配了以下开源项目与组件架构，严格遵守各自授权协议：

## React Bits (https://www.reactbits.dev / https://github.com/DavidHDev/react-bits)
- **许可协议**：MIT + Commons Clause（仅用于本项目自有网站，不单独打包或转售组件库/模板）
- **使用组件与位置**：
  - `OrbitImages` (`app/components/reactbits/OrbitImages.tsx`) — 首页 Scene A 残像轨道主舞台（二次扩展：4 种轨迹切换、速度滑块、暂停/继续、正反向、品牌联动与中心安全区保护）
  - `DomeGallery` (`app/components/reactbits/DomeGallery.tsx`) — 首页 Scene C 与 `/brands/` 六大品牌可拖动交互展台
  - `PixelTransition` (`app/components/reactbits/PixelTransition.tsx`) — 首页 Scene E 与 `/stories/` 评测封面揭幕
  - `ImageTrail` (`app/components/reactbits/ImageTrail.tsx`) — 首页 Scene E 限定区域鼠标影像残像
  - `ScrollVelocity` (`app/components/reactbits/ScrollVelocity.tsx`) — 首页 Scene G 滚动速度联动巨型文字
  - `BubbleMenu` (`app/components/reactbits/BubbleMenu.tsx`) — 全站悬浮导航岛与全屏探索菜单
  - `Magnet` (`app/components/reactbits/Magnet.tsx`) — 核心商业按钮磁吸交互

## 其他核心开源依赖
- React / React DOM (MIT)
- React Router v7 (MIT)
- Vite (MIT)
- Lucide React (ISC)
- Pagefind (MIT)
