export interface BrandComparison {
  slug: string;
  leftSlug: string;
  rightSlug: string;
  title: string;
  description: string;
  verdict: string;
  keyDifferences: string[];
  chooseLeftIf: string[];
  chooseRightIf: string[];
  updatedAt: string;
}

export const COMPARISONS: BrandComparison[] = [
  {
    slug: "guangnianti-vs-jilianyun",
    leftSlug: "guangnianti",
    rightSlug: "jilianyun",
    title: "光年梯 vs 极连云：同为18元/月，120GB与100GB怎么选？",
    description: "深度对比光年梯（18元/120GB，GNT80）与极连云（18元/100GB，JLY888）的单位流量成本、适用场景与购买前核验要点。",
    verdict: "两者折前月付均为 18 元，光年梯标称月流量多出 20GB（0.150 vs 0.180 元/GB），在账面配额上占优；极连云同样覆盖百 GB 主力需求，适合作为 18 元档横向实测或主备互补选择。",
    keyDifferences: [
      "折前价格完全一致，均为 18 元人民币/月",
      "光年梯标称 120GB/月，极连云标称 100GB/月，相差 20GB",
      "折前单位流量成本：光年梯 0.150 元/GB，极连云 0.180 元/GB",
      "优惠码分别为 GNT80 与 JLY888，实际折后价以各自结账页为准"
    ],
    chooseLeftIf: [
      "希望在 18 元档位获得最高标称月流量（120GB）与最低折前单价",
      "月均消耗在 90GB 至 120GB 之间，需要更大余量应对高倍率节点"
    ],
    chooseRightIf: [
      "月流量需求稳定在 100GB 以内，且希望对比不同品牌的本地线路表现",
      "已经使用光年梯，想在 18 元档再配一条独立备用线路"
    ],
    updatedAt: "2026-11-27"
  },
  {
    slug: "guangnianti-vs-kuaili",
    leftSlug: "guangnianti",
    rightSlug: "kuaili",
    title: "光年梯 vs 快狸：18元120GB对比15元50GB，多花3元值不值？",
    description: "对比光年梯（18元/120GB）与快狸（15元/50GB）的预算差、流量倍率缓冲与轻重度场景适用边界。",
    verdict: "两者折前月付相差 3 元，但标称流量相差 70GB（120GB vs 50GB）。月流量超过 50GB 选光年梯更划算；月流量长期低于 40GB 且预算严控 15 元可选快狸。",
    keyDifferences: [
      "折前月付差价 3 元（18 元 vs 15 元）",
      "标称流量相差 2.4 倍（120GB vs 50GB）",
      "折前单位成本：光年梯 0.150 元/GB，快狸 0.300 元/GB"
    ],
    chooseLeftIf: [
      "每月需要 60GB 至 120GB 流量，兼顾视频、开发与多设备",
      "看重长期更低的单位流量成本"
    ],
    chooseRightIf: [
      "单月预算严格锁定 15 元，且每月流量不超过 45GB",
      "只需要一条轻量应急备用线路"
    ],
    updatedAt: "2026-11-27"
  },
  {
    slug: "guangnianti-vs-sujie",
    leftSlug: "guangnianti",
    rightSlug: "sujie",
    title: "光年梯 vs 速界：主力大流量档与15元轻度档的真实取舍",
    description: "从18元120GB与15元50GB的参数差异出发，对比光年梯与速界在不同流量需求下的实际购买策略。",
    verdict: "光年梯面向高频主力（18元/120GB），速界面向轻度入门或备用（15元/50GB）。两者定位错位，按自身月均流量是否超过 50GB 即可快速决策。",
    keyDifferences: [
      "光年梯折前 18 元/120GB（优惠码 GNT80），速界折前 15 元/50GB（优惠码 sujie888）",
      "标称单价相差一倍（0.150 vs 0.300 元/GB）"
    ],
    chooseLeftIf: ["需要主力大流量配额，不希望月底为流量焦虑"],
    chooseRightIf: ["仅需 50GB 以内轻度网页检索或低成本备用节点"],
    updatedAt: "2026-11-27"
  },
  {
    slug: "guangnianti-vs-edgenova",
    leftSlug: "guangnianti",
    rightSlug: "edgenova",
    title: "光年梯 vs 边缘节点：18元120GB对比25元100GB，7元价差怎么看？",
    description: "客观对比光年梯（18元/120GB）与边缘节点（25元/100GB）的价格、流量与下单前服务条款核查重点。",
    verdict: "在公开基础月付参数上，光年梯价格低 7 元且标称流量多 20GB。若选择边缘节点，建议先在官网核实优惠码 xk808 折后价及具体节点/倍率优势。",
    keyDifferences: [
      "折前月付相差 7 元（光年梯 18 元 vs 边缘节点 25 元）",
      "标称月流量光年梯多 20GB（120GB vs 100GB）",
      "折前单位成本：0.150 元/GB vs 0.250 元/GB"
    ],
    chooseLeftIf: ["优先追求更高标称流量与更低月付支出"],
    chooseRightIf: ["经官网核实后确认边缘节点在特定地区节点、倍率或折后价上符合个人需求"],
    updatedAt: "2026-11-27"
  },
  {
    slug: "guangnianti-vs-kexinyun",
    leftSlug: "guangnianti",
    rightSlug: "kexinyun",
    title: "光年梯 vs 可信云：18元120GB与15元60GB的精准分水岭",
    description: "对比光年梯（18元/120GB）与可信云（15元/60GB），分析3元预算差带来的流量翻倍效应。",
    verdict: "可信云在 15 元档提供 60GB，是 15 元价位里标称流量最高的一档；光年梯多 3 元即可翻倍至 120GB。60GB 以下看可信云，60GB 以上看光年梯。",
    keyDifferences: [
      "折前价格相差 3 元（18 元 vs 15 元）",
      "标称流量正好翻倍（120GB vs 60GB）",
      "折前单位成本：0.150 元/GB vs 0.250 元/GB"
    ],
    chooseLeftIf: ["月消耗可能超过 60GB，希望多花 3 元换取双倍流量"],
    chooseRightIf: ["月消耗稳定在 60GB 以内，且预算坚持控制在 15 元档"],
    updatedAt: "2026-11-27"
  },
  {
    slug: "kuaili-vs-sujie",
    leftSlug: "kuaili",
    rightSlug: "sujie",
    title: "快狸 vs 速界：同为15元/月50GB，该如何做出选择？",
    description: "透明解析快狸（kl888）与速界（sujie888）同为15元50GB的参数关系，说明排位差异与实测核查方法。",
    verdict: "两者在公开基础月付参数上完全一致（15元/50GB，0.300元/GB）。排位第三与第四属于编辑推荐顺序，不代表性能优劣，建议对比官网实时折后价与条款后月付试用。",
    keyDifferences: [
      "折前月付均为 15 元，标称月流量均为 50GB",
      "快狸优惠码为 kl888，速界优惠码为 sujie888",
      "固定推荐顺序快狸第 3、速界第 4，不代表实际网络质量差距"
    ],
    chooseLeftIf: ["偏好本站重点推荐序列且官网核实 kl888 折后价满意"],
    chooseRightIf: ["经官网核实 sujie888 折后价、节点列表或客户端说明更合心意"],
    updatedAt: "2026-11-27"
  },
  {
    slug: "kuaili-vs-kexinyun",
    leftSlug: "kuaili",
    rightSlug: "kexinyun",
    title: "快狸 vs 可信云：同样15元/月，50GB与60GB的真实差异",
    description: "对比同为15元月付的快狸（50GB）与可信云（60GB），如实呈现可信云多10GB标称流量的参数优势。",
    verdict: "同为 15 元折前月付，可信云标称 60GB 比快狸（50GB）多出 10GB（+20%），单价更低。若只看 15 元档账面流量，可信云占优；若结合优惠码折后价与本地线路实测，建议两家均核实官网。",
    keyDifferences: [
      "折前月付同为 15 元",
      "可信云标称 60GB（0.250 元/GB），快狸标称 50GB（0.300 元/GB）",
      "优惠码分别为 kxy80 与 kl888"
    ],
    chooseLeftIf: ["官网核实 kl888 折后价或节点覆盖更适合自己"],
    chooseRightIf: ["希望在 15 元同价位中直接拿到多出 10GB 的标称月流量"],
    updatedAt: "2026-11-27"
  },
  {
    slug: "jilianyun-vs-edgenova",
    leftSlug: "jilianyun",
    rightSlug: "edgenova",
    title: "极连云 vs 边缘节点：同为100GB月流量，18元与25元怎么选？",
    description: "对比同为100GB月流量的极连云（18元，JLY888）与边缘节点（25元，xk808），拆解7元价差背后的核查维度。",
    verdict: "同样是 100GB 标称月流量，极连云折前月付比边缘节点低 7 元（18 元 vs 25 元）。除非边缘节点在折后价、倍率或特定服务条款上具备明确优势，否则极连云的价格门槛更低。",
    keyDifferences: [
      "标称月流量同为 100GB",
      "折前月付：极连云 18 元（0.180 元/GB），边缘节点 25 元（0.250 元/GB）",
      "优惠码分别为 JLY888 与 xk808"
    ],
    chooseLeftIf: ["希望以 18 元折前门槛拿到 100GB 月流量"],
    chooseRightIf: ["核实边缘节点官网条款与 xk808 折后价后认可其附加条件"],
    updatedAt: "2026-11-27"
  }
];

export function getComparisonBySlug(slug: string): BrandComparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
