export interface TopicPage {
  slug: string;
  section: "discover" | "lab" | "guide" | "wiki";
  path: string;
  title: string;
  h1: string;
  description: string;
  keyword: string;
  summary: string;
  updatedAt: string;
  blocks: { heading: string; body: string[] }[];
  relatedSlugs?: string[];
}

export const DISCOVER_TOPICS: TopicPage[] = [
  {
    slug: "stable",
    section: "discover",
    path: "/discover/stable/",
    title: "稳定机场怎么选：不靠宣传口号，用月付与主备策略判断稳定性 | 机场录",
    h1: "稳定机场选购指南：如何科学验证长期可用性",
    description: "解析判断稳定机场的真实方法：月付试错、晚高峰丢包观察、多协议兼容性与主备双机场策略，附六个品牌基础参数对照。",
    keyword: "稳定机场",
    summary: "稳定性无法从宣传页读出来，它取决于你的本地运营商、晚高峰负载以及服务商的运维响应。优先月付验证 + 规则分流 + 主备容灾，是获得长期稳定体验最可靠的方法。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "为什么没有“对所有人绝对稳定”的单一机场",
        body: [
          "国内电信、联通、移动三大宽带在不同省市的国际出口与中转路由差异极大。同一个节点，在北方联通可能延迟 40ms 且全天稳定，在南方移动晚高峰却可能出现波动。",
          "因此，机场录从不虚构“100% 永不掉线”或“全网最稳”的榜单承诺，而是建议用户先看清基础套餐参数，再通过月付周期在自己的真实网络环境中完成 7 天以上的晚高峰验证。"
        ]
      },
      {
        heading: "构建稳定体验的三步实操法",
        body: [
          "第一步，选择支持主流多协议客户端（Clash Verge、Mihomo、Shadowrocket、sing-box）的服务商，避免绑定封闭私有客户端；第二步，主力套餐预留 30% 以上流量余量（如 18 元 120GB 的光年梯或 18 元 100GB 的极连云）；第三步，对工作强依赖用户，额外配置一条 15 元档（如快狸、速界、可信云）作为独立备用线路。"
        ]
      }
    ]
  },
  {
    slug: "value",
    section: "discover",
    path: "/discover/value/",
    title: "性价比机场排行与单位流量成本测算（2026） | 机场录",
    h1: "性价比机场怎么算：折前单位流量成本与真实取舍",
    description: "用折前月付除以标称月流量，透明拆解光年梯、极连云、可信云、快狸、速界与边缘节点的单位流量成本差异。",
    keyword: "性价比机场",
    summary: "按折前月付除以标称月流量计算，光年梯（18元/120GB，0.150元/GB）与极连云（18元/100GB，0.180元/GB）在单位流量成本上领先；15元档中可信云（60GB，0.250元/GB）账面空间最大。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "单位流量成本公式与使用边界",
        body: [
          "标称单位流量成本 = 折前月付价格 ÷ 标称月流量（GB）。这个指标能迅速过滤掉虚高定价，但它不等于实际网络质量，也不包含各品牌优惠码折后差额与节点倍率因素。",
          "在六档收录套餐中：光年梯 0.150 元/GB、极连云 0.180 元/GB、可信云与边缘节点同为 0.250 元/GB、快狸与速界为 0.300 元/GB。理性买法是先确定自己每月大概用多少 GB，再在对应流量段里选单价更优的方案。"
        ]
      }
    ]
  },
  {
    slug: "budget",
    section: "discover",
    path: "/discover/budget/",
    title: "便宜机场推荐：15元与18元低预算月付套餐横向对比 | 机场录",
    h1: "便宜机场与低预算月付方案：15元档和18元档怎么选",
    description: "聚焦15元/月（快狸、速界、可信云）与18元/月（光年梯、极连云）五个低预算月付方案，透明对比流量配额与避坑要点。",
    keyword: "便宜机场",
    summary: "单月预算在 15–18 元区间，已经能覆盖从 50GB 到 120GB 的完整选择。严格控预算在 15 元可对比可信云（60GB）、快狸（50GB）、速界（50GB）；愿意多花 3 元则可直接升级到光年梯（120GB）或极连云（100GB）。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "低预算选机场的避坑底线",
        body: [
          "低预算不等于盲目追求免费或超低价年付。许多打着“永久免费”或“9.9元包年”旗号的服务，往往伴随严重超售、隐私风险或短期跑路。坚持 15–18 元合理月付区间，既把单次试错成本压到最低，又能维持基础运维逻辑。"
        ]
      }
    ]
  },
  {
    slug: "beginner",
    section: "discover",
    path: "/discover/beginner/",
    title: "新手机场入门指南：从选购套餐到客户端导入的完整流程 | 机场录",
    h1: "新手机场入门：第一次购买与配置代理服务全流程",
    description: "零基础新手也能看懂的机场选购与配置流程：月付起步、优惠码核验、Clash Verge / Shadowrocket 导入与规则分流设置。",
    keyword: "新手机场",
    summary: "新手第一次购买只需记住四条铁律：先月付不买年付、核实优惠码折后价、安装开源通用客户端、开启规则模式而非全局模式。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "新手三步走：选档位 → 装客户端 → 开分流",
        body: [
          "第一步，不确定用量的新手建议先选 18 元 120GB（光年梯）或 15 元 50–60GB（快狸、速界、可信云）月付；第二步，在 Windows/macOS 安装 Clash Verge Rev，在 iOS 使用 Shadowrocket，在 Android 使用 Clash Meta / sing-box；第三步，复制官网订阅链接导入并选择 Rule（规则）模式，确保国内网站直连不浪费流量。"
        ]
      }
    ]
  },
  {
    slug: "long-term",
    section: "discover",
    path: "/discover/long-term/",
    title: "长期选择策略：如何降低单一机场停服或波动风险 | 机场录",
    h1: "长期使用网络服务：多品牌分散与周期管理策略",
    description: "面向需要长期稳定跨区办公、开发与学习的读者，拆解月付滚动、季付过渡与主备双机场组合的长期策略。",
    keyword: "长期机场",
    summary: "长期稳定的秘诀不是赌某一家永远不波动，而是通过“主力月付 + 轻量备用”与定期检查订阅健康度，把外部不确定性降到最低。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "主备双机场的典型配比",
        body: [
          "高频用户常见组合为：18 元 120GB（光年梯）或 18 元 100GB（极连云）作为日常主力，再搭配一条 15 元 50–60GB（快狸、速界或可信云）作为应急备用，总月支出约 33 元，却能显著提升关键会议与工作日的抗风险能力。"
        ]
      }
    ]
  }
];

export const LAB_TOPICS: TopicPage[] = [
  {
    slug: "monthly",
    section: "lab",
    path: "/lab/monthly/",
    title: "月付机场套餐研究：为什么月付是最稳妥的起步周期 | 机场录",
    h1: "月付套餐研究：六大品牌折前月付价格与风险控制",
    description: "系统分析月付周期在机场选购中的风险隔离作用，汇总六个品牌15元、18元、25元三档月付参数。",
    keyword: "月付机场",
    summary: "月付将单次试错成本锁定在 15–25 元内，是验证本地宽带路由、节点可用性与工单响应的唯一理性起点。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "三档月付结构一览",
        body: [
          "当前收录的六档月付套餐分为三个清晰价格台阶：15 元档（快狸 50GB、速界 50GB、可信云 60GB）、18 元档（光年梯 120GB、极连云 100GB）、25 元档（边缘节点 100GB）。"
        ]
      }
    ]
  },
  {
    slug: "yearly",
    section: "lab",
    path: "/lab/yearly/",
    title: "年付套餐知识：什么时候适合考虑年付，有哪些风险 | 机场录",
    h1: "年付套餐知识与风险评估指南",
    description: "客观拆解年付折扣诱惑背后的沉没成本与停服风险，明确适合考虑长期续费的前提条件。",
    keyword: "年付机场",
    summary: "任何服务商都可能面临线路调整或运营变动。未经过至少 1–2 个月真实月付验证，不建议直接购买年付套餐。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "年付前必须确认的三个前提",
        body: [
          "第一，你已经通过月付连续使用 30 天以上并认可晚高峰表现；第二，你清楚该笔年付支出即使发生意外也在可承受损失范围内；第三，你仍保留了至少一条独立备用线路。"
        ]
      }
    ]
  },
  {
    slug: "data-cost",
    section: "lab",
    path: "/lab/data-cost/",
    title: "机场流量成本计算：每GB单价、倍率影响与真实耗流估算 | 机场录",
    h1: "机场流量成本研究：标称单价与实际消耗拆解",
    description: "详解单位流量成本计算公式、不同应用场景（网页/AI/1080P/4K）的月均耗流以及高倍率节点对真实成本的影响。",
    keyword: "机场流量成本",
    summary: "标称单价最低的是光年梯（0.150元/GB），其次是极连云（0.180元/GB）。计算真实成本时还需结合节点倍率与客户端分流设置。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "常见场景月均流量参考",
        body: [
          "纯网页与文本 AI 对话：约 15–35GB/月；叠加开发文档、镜像拉取与少量 1080P 视频：约 50–90GB/月；高频高清视频与多设备云同步：通常需要 100GB 以上。"
        ]
      }
    ]
  },
  {
    slug: "no-expiry",
    section: "lab",
    path: "/lab/no-expiry/",
    title: "不限时套餐知识：按量付费流量包的适用人群与注意事项 | 机场录",
    h1: "不限时机场与按量流量包科普",
    description: "解释不限时流量包的计费逻辑、适用场景（极低频/应急备用）以及选购前需要核实的过期条款。",
    keyword: "不限时机场",
    summary: "不限时流量包适合每月只用 5–15GB 的极低频用户或纯应急备用；若每月稳定消耗超过 40GB，常规月付套餐（如 15–18 元档）通常更划算。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "购买不限时套餐前的核查重点",
        body: [
          "需确认是否存在“长期不登录回收”条款、节点倍率是否高于月付套餐，以及服务商本身的持续运营能力。目前机场录收录的六档标准资料均为月付套餐，不限时档位需以各品牌官网实时在售列表为准。"
        ]
      }
    ]
  }
];

export const GUIDE_TOPICS: TopicPage[] = [
  {
    slug: "clash-verge",
    section: "guide",
    path: "/guide/clash-verge/",
    title: "Clash Verge Rev 使用教程：订阅导入、分流规则与TUN模式 | 机场录",
    h1: "Clash Verge Rev 完整配置指南",
    description: "基于 Mihomo 内核的跨平台桌面客户端 Clash Verge Rev 详细配置步骤，覆盖 Windows、macOS 与 Linux。",
    keyword: "Clash Verge",
    summary: "Clash Verge Rev 是目前桌面端最主流的开源代理客户端之一，支持 Mihomo 内核、规则分流与系统代理/TUN 切换。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "快速上手三步骤",
        body: [
          "1. 从 GitHub 官方发布页下载对应系统安装包；2. 在订阅（Profiles）页面粘贴机场官网提供的订阅链接并点击导入；3. 在设置中开启系统代理（System Proxy），在代理页选择“规则（Rule）”模式即可正常分流。"
        ]
      }
    ]
  },
  {
    slug: "clash-meta",
    section: "guide",
    path: "/guide/clash-meta/",
    title: "Clash Meta (Mihomo) 内核说明与常见协议支持 | 机场录",
    h1: "Clash Meta / Mihomo 内核知识与配置要点",
    description: "了解 Mihomo 内核对 VLESS、Hysteria2、TUIC、Trojan 等现代协议的支持，以及常见订阅兼容问题排查。",
    keyword: "Clash Meta",
    summary: "Mihomo（原 Clash Meta）是当前桌面端与 Android 端广泛采用的开源代理内核，原生兼容多种现代传输协议。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "为什么老版 Clash 经常无法导入新订阅",
        body: [
          "许多机场已升级至 VLESS Reality、Hysteria2 等协议，早期已停止维护的旧版客户端无法解析这些字段。升级到基于 Mihomo 内核的 Clash Verge Rev 或 Clash Meta for Android 即可解决。"
        ]
      }
    ]
  },
  {
    slug: "shadowrocket",
    section: "guide",
    path: "/guide/shadowrocket/",
    title: "Shadowrocket (小火箭) iOS 配置指南：订阅导入与分流模式 | 机场录",
    h1: "Shadowrocket iOS 客户端使用教程",
    description: "详解 iPhone/iPad 上 Shadowrocket 添加订阅、更新节点、配置全局路由为“配置”模式及延迟测试方法。",
    keyword: "Shadowrocket",
    summary: "Shadowrocket 是 iOS 平台最常见的轻量代理工具，核心要点是将“全局路由”设为“配置”以实现国内外自动分流。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "iOS 端导入与防流量浪费设置",
        body: [
          "点击右上角“+”选择类型 Subscribe，粘贴机场订阅 URL 并保存；进入首页将全局路由设置为“配置”，避免国内应用流量全部绕道代理节点。"
        ]
      }
    ]
  },
  {
    slug: "sing-box",
    section: "guide",
    path: "/guide/sing-box/",
    title: "sing-box 客户端架构与跨平台使用入门 | 机场录",
    h1: "sing-box 通用代理平台入门指南",
    description: "介绍 sing-box 的统一配置架构、多平台客户端形态以及与机场订阅转换的衔接方式。",
    keyword: "sing-box",
    summary: "sing-box 是新一代高性能通用代理平台，覆盖 Windows、macOS、Linux、Android 与 iOS，适合追求统一内核的进阶用户。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "sing-box 的优势与上手提示",
        body: [
          "sing-box 内存占用低、协议覆盖全，且支持规则集（Rule-Set）二进制加速。使用前请确认机场面板是否直接提供 sing-box 订阅链接。"
        ]
      }
    ]
  },
  {
    slug: "windows",
    section: "guide",
    path: "/guide/windows/",
    title: "Windows 代理客户端选择与配置教程 | 机场录",
    h1: "Windows 平台代理配置与常见问题处理",
    description: "Windows 10/11 下推荐的代理客户端清单、系统代理端口冲突排查与 TUN 虚拟网卡开启方法。",
    keyword: "Windows 代理",
    summary: "Windows 用户首选 Clash Verge Rev 或 v2rayN，命令行与游戏等不走系统代理的程序可按需开启 TUN 模式。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "系统代理与 TUN 模式的区别",
        body: [
          "浏览器通常遵循 Windows 系统代理；但终端工具（git、npm、curl）或部分桌面应用不会自动读取系统代理，此时开启 TUN 模式或配置 HTTP_PROXY 环境变量即可。"
        ]
      }
    ]
  },
  {
    slug: "macos",
    section: "guide",
    path: "/guide/macos/",
    title: "macOS 代理客户端配置指南（Apple Silicon / Intel） | 机场录",
    h1: "macOS 代理客户端安装与权限配置",
    description: "macOS 上 Clash Verge Rev、sing-box 与 Surge 等客户端的订阅导入、系统代理授权与终端代理设置。",
    keyword: "macOS 代理",
    summary: "macOS 推荐安装对应架构（arm64 / x64）的 Clash Verge Rev，并在首次启用 TUN 时完成系统服务授权。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "终端命令行加速提示",
        body: [
          "在 Clash Verge Rev 菜单栏中可直接复制终端代理环境变量命令，粘贴到 Terminal/iTerm2 即可让 brew、git、curl 走代理。"
        ]
      }
    ]
  },
  {
    slug: "android",
    section: "guide",
    path: "/guide/android/",
    title: "Android 安卓手机代理客户端配置教程 | 机场录",
    h1: "Android 手机代理配置与后台保活指南",
    description: "Android 手机上 Clash Meta for Android、v2rayNG 与 sing-box 的订阅导入、分应用代理与省电白名单设置。",
    keyword: "Android 代理",
    summary: "Android 端优先使用 Clash Meta for Android 或 sing-box，并通过分应用代理（Access Control）精确控制哪些 App 走代理。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "避免国产 ROM 杀后台断连",
        body: [
          "在系统电池管理中将代理客户端设为“无限制/允许后台运行”，并在最近任务中锁定卡片，可大幅减少锁屏后断流。"
        ]
      }
    ]
  },
  {
    slug: "ios",
    section: "guide",
    path: "/guide/ios/",
    title: "iOS iPhone / iPad 代理客户端使用指南 | 机场录",
    h1: "iOS 代理客户端选择与配置要点",
    description: "梳理 iOS 平台常见代理工具（Shadowrocket、Stash、Quantumult X、sing-box）的特点与订阅导入流程。",
    keyword: "iOS 代理",
    summary: "iOS 代理工具基于系统 NEPacketTunnelProvider 网络扩展运行，推荐 Shadowrocket 或 Stash 配合规则分流使用。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "iOS 端常见断连原因",
        body: [
          "iOS 对网络扩展有严格内存上限（通常约 15–50MB），规则集过于庞大时可能导致扩展被系统回收，建议精简不必要的超大规则集。"
        ]
      }
    ]
  },
  {
    slug: "dns",
    section: "guide",
    path: "/guide/dns/",
    title: "代理环境下的 DNS 解析与防泄漏基础教程 | 机场录",
    h1: "DNS 配置与域名解析原理解析",
    description: "通俗解释 DoH/DoT、国内外 DNS 分流与 Fake-IP 如何减少解析延迟并避免 DNS 污染。",
    keyword: "代理 DNS",
    summary: "合理的 DNS 分流让国内域名走国内 DNS 拿到就近 CDN，海外域名交由远程节点解析，兼顾速度与隐私。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "普通用户需要手动改 DNS 吗？",
        body: [
          "大多数正规机场提供的 Clash/Mihomo 订阅已内置合理的 DNS 模板，除非出现特定网站打不开或国内网站变慢，否则无需随意覆盖默认配置。"
        ]
      }
    ]
  },
  {
    slug: "tun",
    section: "guide",
    path: "/guide/tun/",
    title: "TUN 虚拟网卡模式详解：何时开启、何时关闭 | 机场录",
    h1: "TUN 模式原理与桌面端使用建议",
    description: "解释 TUN 模式在系统网络层接管流量的机制，对比系统代理模式的优缺点与排查建议。",
    keyword: "TUN 模式",
    summary: "TUN 模式通过虚拟网卡接管几乎所有 TCP/UDP 流量，适合终端、游戏与不尊重系统代理的桌面软件；日常仅用浏览器时系统代理即可。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "开启 TUN 后的注意事项",
        body: [
          "开启 TUN 需要管理员/Service 权限，且可能与公司内网 VPN 或部分网银安全控件产生路由冲突，遇冲突时临时关闭 TUN 切回系统代理即可。"
        ]
      }
    ]
  },
  {
    slug: "subscription-import",
    section: "guide",
    path: "/guide/subscription-import/",
    title: "机场订阅链接导入失败怎么办？常见原因与排查清单 | 机场录",
    h1: "订阅链接导入失败排查指南",
    description: "汇总订阅链接拉取超时、格式不兼容、系统时间偏差与客户端版本过旧等常见问题的快速解决方法。",
    keyword: "订阅导入失败",
    summary: "90% 的订阅导入失败源于客户端内核过旧、本地网络阻断订阅域名或复制链接时带入了多余空格。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "四步快速定位",
        body: [
          "1. 检查机场官网是否提供了备用订阅域名；2. 确认客户端已升级到支持 Mihomo/sing-box 的新版本；3. 检查电脑或手机系统时间是否自动同步；4. 尝试在浏览器直接访问订阅地址确认能否返回文本。"
        ]
      }
    ]
  },
  {
    slug: "troubleshooting",
    section: "guide",
    path: "/guide/troubleshooting/",
    title: "常见连接问题排查：能连上但打不开网页怎么办 | 机场录",
    h1: "代理连接故障排查手册",
    description: "系统梳理节点超时、浏览器代理冲突、系统时间偏移、套餐到期与流量耗尽等常见连接故障排查流程。",
    keyword: "常见连接问题",
    summary: "遇到连上代理却无法上网，按“查余额与到期时间 → 查系统时间 → 查浏览器扩展冲突 → 切换节点与更新订阅”四步排查最快。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "高频隐蔽元凶：浏览器代理扩展冲突",
        body: [
          "如果你同时安装了 SwitchyOmega 或其他 VPN 浏览器插件，它们可能会接管 Chrome/Edge 的代理设置，导致系统代理失效。排查时先暂时禁用同类扩展。"
        ]
      }
    ]
  }
];

export const WIKI_TOPICS: TopicPage[] = [
  {
    slug: "iplc-iepl",
    section: "wiki",
    path: "/wiki/iplc-iepl/",
    title: "IPLC 与 IEPL 是什么？专线概念科普与选购理性认知 | 机场录",
    h1: "IPLC 与 IEPL 专线概念解析",
    description: "客观科普 IPLC 国际私用出租线路与 IEPL 国际以太网专线的基本概念、延迟特点及避免盲信宣传标签的方法。",
    keyword: "IPLC IEPL",
    summary: "IPLC 与 IEPL 本质上是点对点跨境数据专线技术，通常具备较低延迟和更稳定路由，但实际体验仍受入口带宽与超售比例影响。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "不要只看名称标签",
        body: [
          "部分低价服务商可能借用专线名词做营销。无论线路名称如何标注，最终都要回到月付实测晚高峰延迟与丢包表现。"
        ]
      }
    ]
  },
  {
    slug: "latency-jitter",
    section: "wiki",
    path: "/wiki/latency-jitter/",
    title: "网络延迟（Ping）与抖动（Jitter）对真实体验的影响 | 机场录",
    h1: "网络延迟与抖动：为什么低 Ping 不一定流畅",
    description: "解释 RTT 延迟、丢包率与抖动（Jitter）的区别，说明网页浏览、AI 对话与实时会议分别对哪项指标最敏感。",
    keyword: "网络延迟",
    summary: "延迟决定首包响应快慢，抖动和丢包则直接决定视频卡顿与 SSH 断连。稳定的 90ms 往往比剧烈波动的 40ms 体验好得多。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "不同场景的指标优先级",
        body: [
          "网页与 AI 对话看重首包延迟与连接成功率；视频流媒体看重持续吞吐与低丢包；语音/视频会议最怕高抖动。"
        ]
      }
    ]
  },
  {
    slug: "traffic-multiplier",
    section: "wiki",
    path: "/wiki/traffic-multiplier/",
    title: "机场流量倍率是什么？0.5x、1x、2x 怎么算消耗 | 机场录",
    h1: "流量倍率机制详解",
    description: "通俗解释机场节点标注的 0.5x、1x、2x 倍率计费规则，教你核算真实可用流量配额。",
    keyword: "流量倍率",
    summary: "流量倍率指每传输 1GB 实际数据在账户中扣除的额度。2x 节点下 100GB 套餐实际相当于 50GB 可用传输量，下单前务必核实倍率说明。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "如何避免被高倍率快速扣光流量",
        body: [
          "日常浏览与大文件下载优先选择 1x 倍率节点；仅在需要特定地区或低延迟场景时按需切换到高倍率节点。"
        ]
      }
    ]
  },
  {
    slug: "proxy-protocols",
    section: "wiki",
    path: "/wiki/proxy-protocols/",
    title: "常见代理协议全景：Shadowsocks、Trojan、VLESS 与 Hysteria2 | 机场录",
    h1: "主流代理协议特点与演进概览",
    description: "横向梳理 Shadowsocks、VMess、Trojan、VLESS Reality、Hysteria2 与 TUIC 的技术特点与客户端支持情况。",
    keyword: "代理协议",
    summary: "现代代理协议正从早期简单加密向 TLS 伪装与 QUIC/UDP 拥塞控制演进，选择支持多协议的 Mihomo 或 sing-box 客户端最省心。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "普通用户如何看待协议差异",
        body: [
          "对终端用户而言，协议只是传输载体，不必盲目迷信某一种协议名称，重点在于服务商是否维护及时、客户端是否原生兼容。"
        ]
      }
    ]
  },
  {
    slug: "trojan-vless-ss",
    section: "wiki",
    path: "/wiki/trojan-vless-ss/",
    title: "Trojan、VLESS 与 Shadowsocks 有什么区别？ | 机场录",
    h1: "Trojan vs VLESS vs Shadowsocks 对比",
    description: "从加密开销、TLS 伪装特征与兼容性三个角度通俗对比三大常见 TCP 代理协议。",
    keyword: "Trojan VLESS",
    summary: "Shadowsocks 轻量高效，Trojan 借助标准 TLS 流量特征，VLESS 架构更灵活且可结合 Reality 减少证书配置负担。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "兼容性提醒",
        body: [
          "几乎所有现代客户端都同时支持这三种协议，只要保持客户端更新即可无缝切换。"
        ]
      }
    ]
  },
  {
    slug: "hysteria2-tuic",
    section: "wiki",
    path: "/wiki/hysteria2-tuic/",
    title: "Hysteria2 与 TUIC：基于 QUIC/UDP 的高速代理协议科普 | 机场录",
    h1: "Hysteria2 与 TUIC 协议原理解析",
    description: "了解基于 UDP/QUIC 的 Hysteria2 与 TUIC 在高丢包弱网环境下的提速机制及运营商 QoS 限制。",
    keyword: "Hysteria2 TUIC",
    summary: "Hysteria2 和 TUIC 在高丢包线路上表现亮眼，但部分运营商或校园网会对 UDP 进行限速（QoS），因此仍需与 TCP 协议节点搭配使用。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "什么时候优先试 UDP 协议",
        body: [
          "当你所处网络环境 UDP 未被限速且直连丢包较高时，Hysteria2 往往能带来更快的吞吐恢复速度。"
        ]
      }
    ]
  },
  {
    slug: "routing-rules",
    section: "wiki",
    path: "/wiki/routing-rules/",
    title: "代理分流规则（Rule / Global / Direct）完全解释 | 机场录",
    h1: "分流规则模式详解：为什么日常必须用 Rule 模式",
    description: "解释规则模式、全局模式与直连模式的工作方式，说明分流如何同时提升国内访问速度并节省机场流量。",
    keyword: "分流规则",
    summary: "Rule（规则）模式让国内流量直连、海外流量走代理，既避免国内 App 变慢，也能把 50GB–120GB 月流量用在刀刃上。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "何时临时切到 Global 全局模式",
        body: [
          "仅当某个小众海外网站未被规则集收录、导致走直连打不开时，可临时切换全局测试，确认后再补充单条分流规则。"
        ]
      }
    ]
  },
  {
    slug: "fake-ip",
    section: "wiki",
    path: "/wiki/fake-ip/",
    title: "Fake-IP 与 Redir-Host 是什么？客户端 DNS 模式科普 | 机场录",
    h1: "Fake-IP 工作原理与适用场景",
    description: "通俗讲解代理客户端中 Fake-IP 模式如何减少一次本地 DNS 查询，加速网页首屏打开。",
    keyword: "Fake-IP",
    summary: "Fake-IP 通过立即返回保留段虚拟 IP 来省去本地等待真实解析的时间，显著降低连接建立延迟。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "可能遇到的副作用",
        body: [
          "部分局域网设备访问或特定网络诊断命令（如 ping 看真实 IP）会受 Fake-IP 影响，可通过 fake-ip-filter 放行特定域名。"
        ]
      }
    ]
  },
  {
    slug: "airport-risk",
    section: "wiki",
    path: "/wiki/airport-risk/",
    title: "机场购买风险与防跑路常识：如何保护预算与隐私 | 机场录",
    h1: "网络代理服务购买风险与安全底线",
    description: "总结机场选购中的常见风险：年付跑路、超低价陷阱、明文传输误区与密码复用隐患，提供可执行的防护清单。",
    keyword: "机场风险",
    summary: "保护自己的四个基本动作：坚持月付起步、独立邮箱与独立密码注册、不安装来历不明的闭源魔改客户端、敏感账号全程依赖 HTTPS 端到端加密。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "账号安全隔离",
        body: [
          "注册任何网络服务时，切勿使用与银行、主力邮箱或社交账号相同的密码，避免因第三方站点撞库引发连锁风险。"
        ]
      }
    ]
  },
  {
    slug: "old-airport-check",
    section: "wiki",
    path: "/wiki/old-airport-check/",
    title: "老牌机场怎么判断？理性识别运营历史与宣传话术 | 机场录",
    h1: "如何理性判断所谓“老牌机场”",
    description: "拆解判断服务商持续运维能力的客观线索，提醒读者警惕仅靠口号自称老牌的营销话术。",
    keyword: "老牌机场判断",
    summary: "运营时长只能作为参考之一，更关键的是看当前公告透明度、客户端协议跟进速度、工单响应与月付条款是否清晰。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "不迷信资历，坚持周期验证",
        body: [
          "即便运营多年的服务商也可能更换上游线路或调整套餐策略，保持月付灵活性与主备意识，比盲信“老牌”标签更可靠。"
        ]
      }
    ]
  },
  {
    slug: "ai-network-needs",
    section: "wiki",
    path: "/wiki/ai-network-needs/",
    title: "AI 工具网络需求分析：ChatGPT、Claude 与开发接口的节点要点 | 机场录",
    h1: "AI 工具使用者的网络与套餐选择指南",
    description: "针对日常使用 AI 对话、代码补全与 API 调试的读者，分析地区支持、IP 纯净度与月流量消耗特征。",
    keyword: "AI 网络需求",
    summary: "纯文本 AI 对话本身耗流不大，但对节点地区可用性与连接稳定性敏感。建议月付测试日、美、新、欧节点并预留 50GB–120GB 配额。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "为什么 AI 用户常需要多地区节点",
        body: [
          "不同 AI 平台对接入地区的政策不同，香港节点常受限，因此需要服务商提供日本、新加坡、美国或欧洲等地区的稳定节点并在客户端做好规则分流。"
        ]
      }
    ]
  },
  {
    slug: "streaming-unlock",
    section: "wiki",
    path: "/wiki/streaming-unlock/",
    title: "流媒体网络需求科普：清晰度耗流测算与地区节点说明 | 机场录",
    h1: "流媒体观看的流量消耗与套餐配额估算",
    description: "按 720P、1080P、4K 分辨率测算每小时耗流，帮助流媒体用户在 50GB、60GB、100GB 与 120GB 套餐间合理选档。",
    keyword: "流媒体网络需求",
    summary: "1080P 视频约每小时消耗 1.5–3GB，4K 可达 7GB/小时以上。高频视频用户建议直接从 100GB（极连云）或 120GB（光年梯）档位起步。",
    updatedAt: "2026-11-27",
    blocks: [
      {
        heading: "避免 50GB 套餐半月见底",
        body: [
          "如果每天观看 1 小时以上 1080P 海外视频，单月仅视频就会消耗 45–90GB，此时 18 元 120GB 的光年梯比 15 元 50GB 档更省心。"
        ]
      }
    ]
  }
];
