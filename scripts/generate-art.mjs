import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("public/art");
fs.mkdirSync(outDir, { recursive: true });

const brandArts = [
  {
    file: "brand-guangnianti.svg",
    bg: "#191721",
    primary: "#FF3981",
    secondary: "#F7E651",
    code: "01 / PRIMARY",
    title: "光年梯",
    en: "GUANGNIANTI",
    stat: "¥18 · 120GB",
    motif: `<ellipse cx="260" cy="260" rx="185" ry="70" transform="rotate(-24 260 260)" fill="none" stroke="#FF3981" stroke-width="8"/>
            <ellipse cx="260" cy="260" rx="145" ry="52" transform="rotate(28 260 260)" fill="none" stroke="#F7E651" stroke-width="4"/>
            <path d="M260 120 L282 238 L400 260 L282 282 L260 400 L238 282 L120 260 L238 238 Z" fill="#F4F1FA"/>`,
  },
  {
    file: "brand-jilianyun.svg",
    bg: "#191721",
    primary: "#F7E651",
    secondary: "#C4B5FF",
    code: "02 / FEATURED",
    title: "极连云",
    en: "JILIANYUN",
    stat: "¥18 · 100GB",
    motif: `<rect x="115" y="135" width="290" height="250" fill="none" stroke="#F7E651" stroke-width="6" transform="rotate(-8 260 260)"/>
            <circle cx="210" cy="255" r="76" fill="#F7E651" opacity="0.9"/>
            <circle cx="315" cy="255" r="76" fill="none" stroke="#C4B5FF" stroke-width="8"/>`,
  },
  {
    file: "brand-kuaili.svg",
    bg: "#191721",
    primary: "#C4B5FF",
    secondary: "#FF3981",
    code: "03 / FEATURED",
    title: "快狸",
    en: "KUAILI",
    stat: "¥15 · 50GB",
    motif: `<polygon points="260,115 395,355 125,355" fill="none" stroke="#C4B5FF" stroke-width="8"/>
            <polygon points="260,165 350,330 170,330" fill="#FF3981" opacity="0.88"/>
            <line x1="90" y1="260" x2="430" y2="260" stroke="#F4F1FA" stroke-width="3" stroke-dasharray="10 8"/>`,
  },
  {
    file: "brand-sujie.svg",
    bg: "#191721",
    primary: "#FF6B4A",
    secondary: "#F7E651",
    code: "04 / PARTNER",
    title: "速界",
    en: "SUJIE",
    stat: "¥15 · 50GB",
    motif: `<path d="M95 330 L220 150 L290 245 L425 140" fill="none" stroke="#FF6B4A" stroke-width="14" stroke-linecap="square"/>
            <path d="M95 365 L220 185 L290 280 L425 175" fill="none" stroke="#F7E651" stroke-width="4"/>
            <circle cx="220" cy="150" r="14" fill="#F4F1FA"/>`,
  },
  {
    file: "brand-edgenova.svg",
    bg: "#191721",
    primary: "#2CE5B5",
    secondary: "#C4B5FF",
    code: "05 / PARTNER",
    title: "边缘节点",
    en: "EDGENOVA",
    stat: "¥25 · 100GB",
    motif: `<polygon points="260,110 390,185 390,335 260,410 130,335 130,185" fill="none" stroke="#2CE5B5" stroke-width="7"/>
            <polygon points="260,155 350,208 350,312 260,365 170,312 170,208" fill="#2CE5B5" opacity="0.22"/>
            <circle cx="260" cy="260" r="36" fill="#F4F1FA"/>`,
  },
  {
    file: "brand-kexinyun.svg",
    bg: "#191721",
    primary: "#6382FF",
    secondary: "#F7E651",
    code: "06 / PARTNER",
    title: "可信云",
    en: "KEXINYUN",
    stat: "¥15 · 60GB",
    motif: `<rect x="130" y="130" width="260" height="260" rx="48" fill="none" stroke="#6382FF" stroke-width="8"/>
            <path d="M185 265 L235 315 L345 195" fill="none" stroke="#F7E651" stroke-width="14" stroke-linecap="square"/>`,
  },
];

for (const item of brandArts) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520">
  <rect width="520" height="520" fill="${item.bg}"/>
  <g opacity="0.16">
    <line x1="0" y1="130" x2="520" y2="130" stroke="#F4F1FA" stroke-width="1"/>
    <line x1="0" y1="260" x2="520" y2="260" stroke="#F4F1FA" stroke-width="1"/>
    <line x1="0" y1="390" x2="520" y2="390" stroke="#F4F1FA" stroke-width="1"/>
    <line x1="130" y1="0" x2="130" y2="520" stroke="#F4F1FA" stroke-width="1"/>
    <line x1="260" y1="0" x2="260" y2="520" stroke="#F4F1FA" stroke-width="1"/>
    <line x1="390" y1="0" x2="390" y2="520" stroke="#F4F1FA" stroke-width="1"/>
  </g>
  ${item.motif}
  <text x="34" y="54" fill="${item.secondary}" font-family="monospace" font-size="18" letter-spacing="3">${item.code}</text>
  <text x="34" y="454" fill="#F4F1FA" font-family="sans-serif" font-weight="900" font-size="44">${item.title}</text>
  <text x="34" y="488" fill="${item.primary}" font-family="monospace" font-size="18" letter-spacing="2">${item.en} · ${item.stat}</text>
</svg>`;
  fs.writeFileSync(path.join(outDir, item.file), svg, "utf8");
}

const abstractArts = [
  { file: "orbit-signal.svg", bg: "#FF3981", fg: "#191721", label: "SIGNAL / 01" },
  { file: "orbit-mesh.svg", bg: "#F7E651", fg: "#191721", label: "MESH / 02" },
  { file: "orbit-prism.svg", bg: "#C4B5FF", fg: "#191721", label: "PRISM / 03" },
  { file: "orbit-pulse.svg", bg: "#F4F1FA", fg: "#191721", label: "PULSE / 04" },
];

for (const art of abstractArts) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="${art.bg}"/>
  <circle cx="200" cy="200" r="120" fill="none" stroke="${art.fg}" stroke-width="6"/>
  <ellipse cx="200" cy="200" rx="150" ry="54" transform="rotate(-30 200 200)" fill="none" stroke="${art.fg}" stroke-width="4"/>
  <rect x="172" y="172" width="56" height="56" transform="rotate(45 200 200)" fill="${art.fg}"/>
  <text x="24" y="372" fill="${art.fg}" font-family="monospace" font-weight="700" font-size="18" letter-spacing="3">${art.label}</text>
</svg>`;
  fs.writeFileSync(path.join(outDir, art.file), svg, "utf8");
}

console.log("Generated", brandArts.length + abstractArts.length, "SVG artworks in public/art");
