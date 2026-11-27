export type BrandTier = "PRIMARY" | "FEATURED" | "PARTNER";

export interface BrandProvider {
  slug: string;
  name: string;
  enName: string;
  rank: number;
  tier: BrandTier;
  tierLabel: string;
  priceMonthly: number; // 折前月付价格（人民币）
  currency: "CNY";
  dataGB: number; // 标称月流量（GB）
  unitCostPerGB: number; // 折前单价 = priceMonthly / dataGB
  couponCode: string;
  affiliateUrl: string;
  accentColor: string;
  artworkPath: string;
  shortTagline: string;
  editorialReason: string;
  targetAudience: string[];
  notSuitableFor: string[];
  checkBeforeBuy: string[];
  pros: string[];
  cons: string[];
  evidenceNote: string;
  updatedAt: string;
}

export const BRANDS: BrandProvider[] = [
  {
    slug: "guangnianti",
    name: "光年梯",
    enName: "GUANGNIANTI",
    rank: 1,
    tier: "PRIMARY",
    tierLabel: "核心主推 · PRIMARY",
    priceMonthly: 18,
    currency: "CNY",
    dataGB: 120,
    unitCostPerGB: Number((18 / 120).toFixed(3)), // 0.150
    couponCode: "GNT80",
    affiliateUrl: "https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY",
    accentColor: "#FF3981",
    artworkPath: "/art/brand-guangnianti.svg",
    shortTagline: "18元/月 · 120GB · 六档套餐中最高月流量与最低标称单位流量成本",
    editorialReason:
      "在当前收录的六档月付套餐中，光年梯以 18 元折前月付提供 120GB 标称月流量，折合每 GB 约 0.150 元，兼具最高月流量配额与最低标称单位流量成本，并作为机场录核心主推品牌位列固定推荐第一位。",
    targetAudience: [
      "每月需要 100GB 以上流量的日常高频用户与多设备用户",
      "预算控制在 20 元以内但希望获得最高标称流量配额的用户",
      "兼顾网页查阅、远程协作、AI 工具与日常高清视频浏览的用户",
    ],
    notSuitableFor: [
      "每月仅需 20–40GB 轻度流量且只想把预算压在 15 元的用户",
      "在未核实官网实时节点与协议支持前就直接购买长期年付的用户",
    ],
    checkBeforeBuy: [
      "在官网结账页实际输入优惠码 GNT80 核实折后应付金额与适用周期",
      "查看当前节点地区列表、协议类型及是否存在高倍率节点说明",
      "确认同时在线设备数限制、退款条款与月度流量重置规则",
    ],
    pros: [
      "标称月流量 120GB 为六个品牌最高",
      "折前单位流量成本约 0.150 元/GB，为六档套餐最低",
      "提供专属优惠码 GNT80，下单前可直接在结算页验证实际折扣",
    ],
    cons: [
      "折前月付 18 元高于 15 元入门档位（快狸、速界、可信云）",
      "公开资料未包含独立第三方长期测速数据，购买前仍需自行核实最新节点状态",
    ],
    evidenceNote: "参数依据机场录核验的品牌官方基础套餐资料（折前月付 18 元 / 120GB / 优惠码 GNT80），未基于优惠码推算折后价。",
    updatedAt: "2026-11-27",
  },
  {
    slug: "jilianyun",
    name: "极连云",
    enName: "JILIANYUN",
    rank: 2,
    tier: "FEATURED",
    tierLabel: "重点推广 · FEATURED",
    priceMonthly: 18,
    currency: "CNY",
    dataGB: 100,
    unitCostPerGB: Number((18 / 100).toFixed(3)), // 0.180
    couponCode: "JLY888",
    affiliateUrl: "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW",
    accentColor: "#F7E651",
    artworkPath: "/art/brand-jilianyun.svg",
    shortTagline: "18元/月 · 100GB · 面向百GB级月度流量需求的主力档位",
    editorialReason:
      "极连云定价 18 元/月提供 100GB 标称月流量，折前单位流量成本 0.180 元/GB，适合明确需要百 GB 级月度配额、希望将单月支出锁定在 18 元档的用户，列为重点推广第二位。",
    targetAudience: [
      "月均消耗在 70GB 至 100GB 之间的主力日常用户",
      "希望在 18 元档位中对比不同服务商线路与官网条款的用户",
      "需要备份线路或主备双机场组合中的百 GB 级主力方案",
    ],
    notSuitableFor: [
      "单纯追求 18 元档最高标称流量配额（同价位光年梯为 120GB）的用户",
      "月用量不足 50GB 的轻度用户",
    ],
    checkBeforeBuy: [
      "在结算页输入优惠码 JLY888 确认当前实际抵扣比例",
      "核对官网最新客户端订阅格式（Clash / sing-box / Shadowrocket）",
      "确认节点地区分布与流量结算倍率规则",
    ],
    pros: [
      "100GB 整数档位清晰直观，覆盖大多数中高频日常场景",
      "与 25 元/100GB 档相比，折前月付低 7 元",
      "提供专属优惠码 JLY888",
    ],
    cons: [
      "同为 18 元/月，标称月流量比光年梯（120GB）少 20GB",
      "需自行在官网核实实时节点可用性与售后响应渠道",
    ],
    evidenceNote: "参数依据品牌官方基础套餐资料（折前月付 18 元 / 100GB / 优惠码 JLY888）。",
    updatedAt: "2026-11-27",
  },
  {
    slug: "kuaili",
    name: "快狸",
    enName: "KUAILI",
    rank: 3,
    tier: "FEATURED",
    tierLabel: "重点推广 · FEATURED",
    priceMonthly: 15,
    currency: "CNY",
    dataGB: 50,
    unitCostPerGB: Number((15 / 50).toFixed(3)), // 0.300
    couponCode: "kl888",
    affiliateUrl: "https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY",
    accentColor: "#C4B5FF",
    artworkPath: "/art/brand-kuaili.svg",
    shortTagline: "15元/月 · 50GB · 低预算入门与轻度日常流量档位",
    editorialReason:
      "快狸以 15 元折前月付提供 50GB 标称月流量，将单月入门门槛降至 15 元档，适合预算敏感、以网页查阅、资料检索与轻度跨区访问为主的用户，列为重点推广第三位。",
    targetAudience: [
      "单月预算严格控制在 15 元以内的入门用户",
      "以文字检索、开发文档、邮件与轻度 AI 对话为主的用户",
      "需要低成本备用机场作为第二线路的用户",
    ],
    notSuitableFor: [
      "高频观看 4K 流媒体或大文件同步的重度流量用户",
      "只看标称单位流量成本的用户（同价位可信云标称 60GB，18 元档光年梯标称 120GB）",
    ],
    checkBeforeBuy: [
      "输入优惠码 kl888 核实折后价格（注意大小写）",
      "评估自身月均流量是否会超过 50GB",
      "核查官网是否支持流量重置包及具体设备数上限",
    ],
    pros: [
      "15 元/月入门门槛低，试错成本小",
      "适合作为主备方案中的轻量备用节点",
      "提供专属优惠码 kl888",
    ],
    cons: [
      "折前单位流量成本 0.300 元/GB，高于 18 元档及 15 元 60GB 档",
      "50GB 配额不适合高频视频或大体积下载",
    ],
    evidenceNote: "参数依据品牌官方基础套餐资料（折前月付 15 元 / 50GB / 优惠码 kl888）。",
    updatedAt: "2026-11-27",
  },
  {
    slug: "sujie",
    name: "速界",
    enName: "SUJIE",
    rank: 4,
    tier: "PARTNER",
    tierLabel: "合作推广 · PARTNER",
    priceMonthly: 15,
    currency: "CNY",
    dataGB: 50,
    unitCostPerGB: Number((15 / 50).toFixed(3)), // 0.300
    couponCode: "sujie888",
    affiliateUrl: "https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w",
    accentColor: "#FF6B4A",
    artworkPath: "/art/brand-sujie.svg",
    shortTagline: "15元/月 · 50GB · 与快狸同价同流量，排位差异不代表性能较差",
    editorialReason:
      "速界提供 15 元/月 50GB 套餐，与快狸在现有公开价格和标称流量参数上完全一致。机场录将其列于固定推荐第四位属于编辑推荐位次安排，不代表速界在实际网络性能上弱于排位靠前的品牌。",
    targetAudience: [
      "预算 15 元/月、月流量需求在 50GB 以内的轻度用户",
      "希望在 15 元档对比多家服务商面板体验与节点结构的读者",
      "寻找低成本备用线路的多机场组合用户",
    ],
    notSuitableFor: [
      "需要 100GB 以上月流量的重度用户",
      "仅以推荐排位高低代替个人实测的用户",
    ],
    checkBeforeBuy: [
      "在结账页验证优惠码 sujie888 的实际折扣与适用范围",
      "对比同为 15 元档的快狸（50GB）与可信云（60GB）的官网条款",
      "确认常用客户端（Clash Verge / Shadowrocket / sing-box）导入方式",
    ],
    pros: [
      "15 元/月低门槛，月付试错压力小",
      "参数清晰，无复杂隐性换算",
      "提供专属优惠码 sujie888",
    ],
    cons: [
      "50GB 月流量对中重度用户偏紧",
      "标称单位流量成本 0.300 元/GB，低于 18 元大流量档的性价比优势",
    ],
    evidenceNote: "参数依据品牌官方基础套餐资料（折前月付 15 元 / 50GB / 优惠码 sujie888）。",
    updatedAt: "2026-11-27",
  },
  {
    slug: "edgenova",
    name: "边缘节点",
    enName: "EDGENOVA",
    rank: 5,
    tier: "PARTNER",
    tierLabel: "合作推广 · PARTNER",
    priceMonthly: 25,
    currency: "CNY",
    dataGB: 100,
    unitCostPerGB: Number((25 / 100).toFixed(3)), // 0.250
    couponCode: "xk808",
    affiliateUrl: "https://wep.edgenovaaff.com/#/?code=4wmwcLDL",
    accentColor: "#2CE5B5",
    artworkPath: "/art/brand-edgenova.svg",
    shortTagline: "25元/月 · 100GB · 需重点核实溢价对应服务条件的百GB档位",
    editorialReason:
      "边缘节点折前月付 25 元提供 100GB 标称月流量，折前单位流量成本 0.250 元/GB。相比 18 元/100GB 档高出 7 元，机场录建议用户在下单前重点核实其节点质量、协议支持、设备上限与售后条款是否匹配该价格差异。",
    targetAudience: [
      "预算放宽至 25 元/月且愿意为特定节点或服务条件核实买单的用户",
      "正在寻找百 GB 级备选服务商进行横向实测对比的用户",
    ],
    notSuitableFor: [
      "单纯追求最低折前价格或最低单位流量成本的预算优先用户",
      "不愿在购买前核对官网节点说明与服务条款的用户",
    ],
    checkBeforeBuy: [
      "下单前测试优惠码 xk808 的实际折后价格，看折后与 18 元档的真实价差",
      "重点核实官网公布的线路类型、倍率规则、并发设备数与工单响应机制",
      "先月付验证实际网络表现，再决定是否长期续费",
    ],
    pros: [
      "100GB 月流量可满足中高频日常使用",
      "提供专属优惠码 xk808，实际折后价需以结账页为准",
    ],
    cons: [
      "折前 25 元/月为六个品牌中最高月付价格",
      "与同为 100GB 的极连云（18 元）相比存在 7 元折前价差，需核实附加价值",
    ],
    evidenceNote: "参数依据品牌官方基础套餐资料（折前月付 25 元 / 100GB / 优惠码 xk808）。",
    updatedAt: "2026-11-27",
  },
  {
    slug: "kexinyun",
    name: "可信云",
    enName: "KEXINYUN",
    rank: 6,
    tier: "PARTNER",
    tierLabel: "合作推广 · PARTNER",
    priceMonthly: 15,
    currency: "CNY",
    dataGB: 60,
    unitCostPerGB: Number((15 / 60).toFixed(3)), // 0.250
    couponCode: "kxy80",
    affiliateUrl: "https://everett7623.kosingaff.com//#/?code=4PQnpXx6",
    accentColor: "#6382FF",
    artworkPath: "/art/brand-kexinyun.svg",
    shortTagline: "15元/月 · 60GB · 同为15元档却比50GB多出10GB标称流量",
    editorialReason:
      "可信云折前月付 15 元提供 60GB 标称月流量，折前单位流量成本 0.250 元/GB。尽管在固定编辑推荐顺序中位列第六，但在 15 元同价位档中比快狸和速界多出 10GB 标称流量，这一真实套餐优势必须如实呈现。",
    targetAudience: [
      "预算锁定 15 元/月但希望拿到更多标称月流量的用户",
      "月均消耗在 45GB 至 60GB 之间、50GB 略显吃紧的用户",
      "注重参数透明、会横向比较同价位配额差异的理性买家",
    ],
    notSuitableFor: [
      "每月需要 100GB 以上大流量的重度用户",
      "未核实优惠码 kxy80 实际折后价就直接决策的用户",
    ],
    checkBeforeBuy: [
      "输入优惠码 kxy80 核实结算页实际折后金额",
      "确认 60GB 流量是否包含不同倍率节点以及每月重置日期",
      "检查官网公告、客户端兼容列表及售后工单入口",
    ],
    pros: [
      "15 元同价位中标称流量最高（60GB，比 50GB 档多 20%）",
      "折前单位流量成本 0.250 元/GB，与 25 元/100GB 档持平但门槛更低",
      "提供专属优惠码 kxy80",
    ],
    cons: [
      "相比 18 元档的光年梯（120GB）仅差 3 元却少了一半标称流量",
      "公开资料仅含基础套餐参数，实际线路体验需月付实测",
    ],
    evidenceNote: "参数依据品牌官方基础套餐资料（折前月付 15 元 / 60GB / 优惠码 kxy80）。推广链接保留官方原始双斜杠格式。",
    updatedAt: "2026-11-27",
  },
];

export const EDITORIAL_RANKING = BRANDS.map((b) => b.slug);

export function getBrandBySlug(slug: string): BrandProvider | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getBrandAffiliateWhitelist(): Record<string, string> {
  return Object.fromEntries(BRANDS.map((b) => [b.slug, b.affiliateUrl]));
}
