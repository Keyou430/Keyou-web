export type ProjectCategory =
  | '全栈与跨端'
  | 'AI 自动化'
  | '数据与量化'
  | '嵌入式开发'
  | '硬件工程';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  techStack: string[];
  status: 'completed' | 'in-progress' | 'planned';
  highlights: string[];
  period?: string;
  role?: string;
  platform?: string;
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
  images?: string[];
}

export const projects: Project[] = [
  {
    id: 'fire-service',
    title: '消防安全专区独立服务',
    description: '面向政企与数管接入场景的消防安全专区独立全栈服务。包含 Vue 3 管理后台、FastAPI 后端与异步 Worker、微信小程序分包及自动化部署模板，覆盖宣导发布、天气预警、图纸管理与消息通知闭环。',
    longDescription: '面向消防安全业务边界独立抽离的全栈服务体系，包含管理前端、后端 API、后台 Worker、数据库迁移脚本、Nginx/systemd 部署模板以及微信小程序消防分包接入包。\n\n核心业务能力包括：文章草稿与资讯/固定宣导的立即/预约发布与撤回、楼层图纸历史管理、基于单位与权限过滤的操作审计日志、天气凭据配置与预警生成资讯草稿并关联宣导，以及对接“邑邑”通知渠道的自动同步、人工核对与文字/单附件图文及视频排版发送机制。\n\n技术架构上，前端管理后台基于 Vue 3 + TypeScript 构建并配备组件测试，后端采用 Python 3.12 + FastAPI + SQLAlchemy/Alembic 驱动并拆分独立 Worker，配合安全门禁与上游数管可信身份/权威权限集成，同时提供小程序隔离回归测试与自动化交付打包工具链。',
    category: '全栈与跨端',
    techStack: ['Python', 'FastAPI', 'Vue 3', 'TypeScript', 'SQLAlchemy', '微信小程序'],
    status: 'completed',
    highlights: ['全栈独立服务架构：Vue 3 管理端 + FastAPI 后端 + 异步 Worker + 微信小程序分包', '完整的宣导内容发布流：支持草稿、预约发布、撤回、楼层图纸历史与按权限过滤的操作审计', '集成天气监测与预警转草稿能力，联动上游“邑邑”通知通道实现自动同步与人工核对发送', '内置安全门禁与可信身份/权威权限接入契约，配套 Alembic 数据迁移与 Nginx/systemd 部署模板', '配备后端 pytest、前端组件测试及小程序隔离回归测试，支持一键生成带 SHA-256 清单的交付包'],
    period: '2026.12',
    role: '独立全栈开发',
    platform: 'Web / 后端 / 微信小程序',
    featured: true,
    githubUrl: 'https://github.com/Keyou430/fire-service',
  },
  {
    id: 'chaindesk',
    title: 'Chaindesk（OmniProxy 全能双核代理客户端）',
    description: '跨平台全能双核融合链式代理客户端（Desktop & Android / Android TV）。融合 Mihomo 规则路由与 Xray-core 抗审查传输，基于 Go 统一核心、Tauri 2 + Rust + React 19 桌面端及 Kotlin + Jetpack Compose 安卓端构建。',
    longDescription: 'Chaindesk（OmniProxy）是一款面向 Desktop、Android 手机与 Android TV 的全平台双核融合链式代理工程，深度融合 Mihomo 的规则路由与策略组生态、Xray-core 的抗 DPI 传输能力以及代数隔离会话、预检放行与防泄漏状态机。\n\n项目采用清晰的三端分层架构：\n• Go 统一核心层（core/）：实现全格式订阅解析、15+ 协议 URI 导入导出、纯 Go 离线二维码编解码、Xray 抗审查出站构建、单跳/多跳（1..N 跳）及 Xray+Mihomo 自动双核级联编译、无入站真连接测速、流媒体/AI 解锁预检，以及基于 Argon2id + AES-256-GCM 的 WebDAV 加密跨端同步。\n• 桌面端（desktop/）：基于 Tauri 2 + Rust + React 19 构建 Simple/Pro 双模界面，具备 Windows JobObject 防孤儿进程控制、sing-tun + wintun.dll 哈希校验、Merge/JS 脚本增强管线、独立沙盒预检以及跨平台凭据安全存储。\n• 安卓端（android/）：基于 Kotlin + Jetpack Compose + C-JNI 实现独立核心守护进程、sing-tun/hev-socks5-tunnel 双 TUN 栈切换、分应用代理、Root TProxy 及 Android TV 横屏 D-Pad 适配与局域网配对同步。\n\n工程体系完备，包含跨五平台交叉编译、SHA-256 运行时资产校验、PE 静态审计、16KiB ELF 对齐校验及 Ed25519/Minisign 发布清单签名等自动化构建与验证脚本。',
    category: '全栈与跨端',
    techStack: ['Rust', 'Go', 'Tauri 2', 'TypeScript', 'React 19', 'Kotlin', 'Jetpack Compose'],
    status: 'completed',
    highlights: ['双核融合与多跳链式代理：Go 统一核心自动编排单跳、1..N 跳及 Xray + Mihomo 混合级联', '跨全平台原生体验：Tauri 2 + Rust + React 19 桌面端与 Kotlin + Jetpack Compose 安卓/TV 端', '高可靠性会话与安全设计：独立沙盒解锁预检、防泄漏状态机、Windows JobObject 防孤儿进程及系统凭据保护', '内置 Argon2id + AES-256-GCM 跨端加密 WebDAV 同步、纯 Go 离线二维码与流媒体/AI 解锁检测', '完整工程化交付管线：五平台交叉编译、SHA-256 资产校验、Ed25519 发布签名与自动化测试矩阵'],
    period: '2026.11 — 2026.12',
    role: '独立架构与全端开发',
    platform: 'Windows / macOS / Linux / Android / TV',
    featured: true,
    githubUrl: 'https://github.com/Keyou430/Chaindesk',
  },
  {
    id: 'video-remix-ai-assistant',
    title: '视频二创 AI 助手',
    description: '面向新媒体团队的 Windows 桌面端 AI 创作助手。基于 Electron + React + TypeScript 构建，集成热点榜单聚合、视频文案提取、企业知识库、分镜脚本二创、小红书图文策划与多模型生图及远程账号授权管理。',
    longDescription: '面向企业新媒体团队打造的 Windows 桌面端 AI 内容创作工具（v2.0.10），覆盖从热点发现、视频/图文拆解到二创脚本与配图导出的全流程工作流。\n\n核心功能模块包括：视频内容提取与结合行业标签/企业知识库的分镜脚本二创；小红书图文原帖解析、行业关联分析、分页策划与连续生图及逐图精修；整合抖音、微博、知乎、小红书、今日头条等平台的行业热点聚合与推荐；本地历史记录与企业知识库管理（支持 PDF/Word 解析）；以及独立部署的远程授权与多账号管理服务。\n\n技术实现上，采用 Electron + React 18 + Vite + TypeScript + Tailwind CSS + Zustand 构建跨进程桌面应用，本地采用 SQLite（sql.js / better-sqlite3）存储业务数据，API 密钥通过主进程系统安全存储加密保护不落盘前端。支持对接 OpenAI 兼容文字模型及多种内容提取与异步生图接口，并配备 NSIS 安装包构建与打包冒烟回归测试。',
    category: 'AI 自动化',
    techStack: ['Electron', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'OpenAI API', 'SQLite'],
    status: 'completed',
    highlights: ['全流程新媒体 AI 工作台：视频提取与脚本二创、小红书图文策划与多模型连续生图', '内置行业热点聚合与智能推荐，支持 20 分钟缓存策略与平台筛选并一键转入二创', '支持企业知识库（PDF/Word 解析）与本地历史沉淀，结合业务背景生成贴合行业的内容', '主进程系统级安全加密存储 API 密钥，配套远程授权服务与管理员多账号管控体系', '支持 Windows NSIS 安装包自动打包与隔离数据的桌面端/安装器冒烟回归验证'],
    period: '2026.10 — 2026.12',
    role: '独立全栈与桌面端开发',
    platform: 'Windows 桌面端',
    featured: true,
    githubUrl: 'https://github.com/Keyou430/-AI-',
  },
  {
    id: 'personal-knowledge-base',
    title: '个人知识库系统',
    description: '基于 RAG（检索增强生成）的本地知识库系统通用模板。支持多格式文档导入（PDF/Word/PPT/Markdown/TXT/图片），通过向量检索与大语言模型实现智能问答，所有数据本地存储，保护隐私。',
    longDescription: '一个基于 RAG（Retrieval-Augmented Generation）架构的本地个人知识库系统通用模板，开箱即用，用户可快速搭建自己的知识库。\n\n系统核心流程：文档加载 → 文本分块 → 向量嵌入 → 向量存储 → 语义检索 → LLM 生成回答。支持 PDF、Word、PPT、Markdown、TXT、图片等多种文档格式的导入与解析，扫描件 PDF 自动走 OCR 识别。\n\n技术实现上，采用 Python + Streamlit 构建 Web 界面，使用 LangChain 框架编排 RAG 流程，ChromaDB 进行高效向量检索，支持对接小米 MiMo、硅基流动等多种 LLM 后端。前端提供文档上传、多领域管理、智能问答、文档浏览等完整功能。\n\n项目采用模块化设计，文档加载器、分块策略、嵌入模型、检索器、生成器各组件可独立替换和扩展，便于根据需求灵活配置。提供 .env.example 配置模板，用户只需填入自己的 API Key 即可使用。',
    category: 'AI 自动化',
    techStack: ['Python', 'Streamlit', 'LangChain', 'ChromaDB', 'RAG', '小米 MiMo API', '向量检索'],
    status: 'completed',
    highlights: ['通用模板，开箱即用，快速搭建个人知识库', 'RAG 架构，基于文档内容的精准问答', '支持 PDF / Word / PPT / Markdown / TXT / 图片多格式导入', 'ChromaDB 向量检索，毫秒级语义匹配', '多领域管理，分类组织知识库', '模块化设计，各组件可独立替换扩展', '本地数据存储，隐私安全可控'],
    period: '2026.06 — 2026.09',
    role: '独立开发',
    platform: 'Python Web (Streamlit)',
    githubUrl: 'https://github.com/Keyou430/Personal-knowledge-base-system',
  },
  {
    id: 'feishu-maintenance-system',
    title: '飞书设备维修管理系统',
    description: '基于飞书开放平台的设备维修工单管理系统。员工通过 Web 页面或飞书审批流提交报修，系统自动创建工单并发送群消息卡片通知，维修人员通过卡片按钮一键接单、标记完成，全流程在飞书内闭环。',
    longDescription: '一个面向企业内部的设备维修工单管理系统，深度集成飞书开放平台，实现从报修到维修完成的全流程自动化。\n\n核心功能包括：Web 表单报修与飞书审批流双入口、自动生成工单编号（WX-YYYYMMDD-001）、飞书消息卡片实时通知（支持按优先级显示不同颜色）、维修人员一键接单与标记完成、多维表格数据存储、30 秒轮询自动发现新工单。\n\n技术实现上，使用 Express 构建 RESTful API，通过飞书官方 Node SDK 操作多维表格和发送消息卡片，利用飞书 Webhook 实现审批流回调和卡片按钮交互回调，采用防重复提交机制和先响应后处理策略优化用户体验。\n\n项目采用 Vibe Coding 方式开发，从需求分析到部署上线全程借助 AI 辅助完成。',
    category: '全栈与跨端',
    techStack: ['Node.js', 'Express', '飞书 SDK', '多维表格 API', 'Webhook', 'Vibe Coding'],
    status: 'completed',
    highlights: ['Web 报修 + 飞书审批流双入口，全流程飞书内闭环', '飞书消息卡片通知，按优先级（紧急/高/中/低）显示不同颜色', '维修人员通过卡片按钮一键接单、标记完成', '自动轮询多维表格发现新工单，防重复通知机制', 'Webhook 审批回调 + 卡片交互回调，先响应后处理优化体验'],
    period: '2026.06',
    role: '独立开发',
    platform: 'Web / 飞书开放平台',
  },
  {
    id: 'keyou-web',
    title: 'Keyou Web',
    description: '个人技术作品集网站，基于 Next.js 14 (App Router) + TypeScript + Tailwind CSS 构建静态导出站点。通过配置文件驱动项目清单与同步脚本自动化管理，并由 GitHub Actions 自动构建部署至 GitHub Pages。',
    longDescription: '一个现代化的个人技术作品集网站，用于系统展示项目经历与全栈、嵌入式工程能力。基于 Next.js 14 App Router 静态导出架构（output: \'export\'），结合 TypeScript 与 Tailwind CSS 实现响应式暗色毛玻璃界面。\n\n在内容管理与工程工作流上，采用 projects-config.json 统一维护项目清单，并通过 Node.js 同步脚本（sync-projects.js）扫描本地源码目录自动提取技术栈并生成 TypeScript 数据模块。配合 GitHub Actions CI/CD 流程，每次推送至 main 分支自动完成构建与 GitHub Pages 发布，零服务器运维成本。\n\n交互体验上，融合鼠标跟随光晕、Hero 聚光灯字符阵、Framer Motion 滚动入场动画与分分类/分阶段展示体系，同时遵循 prefers-reduced-motion 无障碍降级策略。',
    category: '全栈与跨端',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GitHub Actions', 'Vibe Coding'],
    status: 'completed',
    highlights: ['基于 Next.js 14 App Router 静态导出（output: \'export\'），零后端服务器成本', 'projects-config.json 配置驱动 + Node.js 自动化同步脚本维护项目数据', 'GitHub Actions 自动化 CI/CD，推送 main 分支自动构建部署至 GitHub Pages', '暗色毛玻璃视觉系统 + Hero 聚光灯交互与 Framer Motion 滚动动画', '通过 Vibe Coding 方式持续迭代优化'],
    period: '2026.05 — 至今',
    role: '独立设计与开发',
    platform: 'Next.js 静态站点',
    githubUrl: 'https://github.com/Keyou430/Keyou-web',
    demoUrl: 'https://web.keyou.ccwu.cc',
  },
  {
    id: 'ai-social-aggregator',
    title: 'AI 社交媒体聚合与播客生成器',
    description: '自动抓取多平台社交媒体内容，通过 LLM 进行语义聚合与摘要，将热点话题转化为可播报的播客脚本并自动合成音频。实现从数据采集到内容分发的全链路自动化。',
    longDescription: '一个端到端的 AI 自动化内容生产系统，解决社交媒体信息过载问题。系统通过 Telethon 等工具自动抓取多个社交平台的内容，利用大语言模型进行语义分析、主题聚合和内容摘要。\n\n核心创新在于将聚合后的内容自动转化为播客脚本：LLM 根据热点话题的关联性和重要性进行排序，生成自然流畅的播报文案，再通过 TTS 引擎合成为音频文件，实现从原始社交数据到可分发音频内容的全自动流水线。\n\n整个系统采用模块化设计，数据采集、内容分析、脚本生成、音频合成各环节可独立扩展和替换。',
    category: 'AI 自动化',
    techStack: ['Python', 'Telethon', 'LLM API', 'TTS', '自动化脚本'],
    status: 'completed',
    highlights: ['多平台社交媒体内容自动抓取与解析', 'LLM 驱动的语义聚合与热点话题提取', '自动将聚合内容转化为播客脚本', 'TTS 引擎自动合成音频', '全链路自动化，从数据采集到内容分发'],
    period: '2026.05',
    role: '独立开发',
    platform: 'Python 自动化流水线',
  },
  {
    id: 'worldquant-alpha-optimization',
    title: 'WorldQuant BRAIN Alpha 因子优化研究',
    description: '基于 WorldQuant BRAIN 平台的量化因子挖掘与优化系统。通过多因子组合分析、夏普比率最大化算法和回测框架，筛选并优化高信噪比的 Alpha 信号。',
    longDescription: '基于 WorldQuant BRAIN 量化研究平台的 Alpha 因子挖掘与优化项目。目标是系统性地发现、评估和优化具有预测能力的量化因子（Alpha Signals）。\n\n项目构建了一套完整的因子研究框架：从原始数据的特征工程出发，通过多因子组合分析探索因子间的交互效应；引入夏普比率最大化作为核心优化目标，在收益与风险之间寻找最优平衡；最终通过严格的回测验证因子的稳健性和衰减特性。\n\n研究过程中特别关注因子的信噪比和过拟合风险，采用样本外验证、滚动回测等方法确保因子在真实市场环境中的可用性。',
    category: '数据与量化',
    techStack: ['Python', 'Pandas', 'NumPy', '因子挖掘', '回测框架'],
    status: 'completed',
    highlights: ['系统性的 Alpha 因子挖掘方法论', '多因子组合分析与交互效应研究', '夏普比率最大化优化算法', '严格的样本外回测验证', '因子信噪比评估与过拟合防控'],
    period: '2026.05',
    role: '独立研究',
    platform: '量化因子研究框架',
  },
  {
    id: 'digital-freq-meter',
    title: '数字频率计设计与实现',
    description: '课程设计项目，完成电路搭建、硬件焊接、仪器操作与故障排查，顺利通过验收。掌握硬件实操与调试技能。',
    longDescription: '数字频率计是电子技术课程设计的核心项目，目标是设计并制作一个能够测量信号频率的数字电路系统。\n\n项目过程中完成了完整的硬件实操流程：电路搭建、元器件焊接、仪器操作（示波器、万用表）以及故障排查与调试。通过反复测试和调整，最终顺利通过课程验收。\n\n该项目重点锻炼了硬件动手能力，包括焊接技术、电路故障定位与排除、测试仪器的熟练使用等，是硬件工程师必备的基础技能训练。',
    category: '硬件工程',
    techStack: ['数字电路', '硬件焊接', '示波器', '万用表', '故障排查'],
    status: 'completed',
    highlights: ['完成电路搭建与元器件焊接', '熟练使用示波器、万用表等测试仪器', '掌握硬件故障排查与调试方法', '顺利通过课程验收'],
    period: '课程设计',
    role: '独立实操',
    platform: '数字电路硬件',
  },
  {
    id: 'smart-desk-lamp',
    title: '智能台灯系统',
    description: '基于 STM32 的智能台灯系统，实现光敏自动控制 + 按键手动调光 + OLED 显示阈值调节。担任硬件电路负责人，完成原理图设计与元器件选型采购。',
    longDescription: '一个基于 STM32 的智能台灯系统，融合了传感器采集、嵌入式控制和人机交互。系统通过光敏传感器实时检测环境光照强度，当光线低于设定阈值时自动开启 LED 灯；用户也可通过按键手动调节亮度，OLED 显示屏实时显示当前光照值和阈值，支持按键调节阈值。\n\n在项目中担任硬件电路负责人，主要工作包括：\n• 根据系统功能需求，设计主控电路、电源管理电路、传感器接口电路及 LED 驱动电路\n• 使用 EDA 软件绘制系统原理图（Schematic）\n• 负责元器件清单（BOM）的整理，进行元件选型与购买，确保元件参数符合设计要求\n\n项目锻炼了从需求分析到硬件落地的全流程能力，特别是在电路设计、元器件选型和团队协作方面积累了实践经验。',
    category: '嵌入式开发',
    techStack: ['STM32', 'C 语言', '光敏传感器', 'OLED', 'EDA 原理图设计', 'BOM 管理'],
    status: 'completed',
    highlights: ['基于 STM32 主控，光敏传感器自动检测环境光', 'OLED 实时显示光照值与阈值，支持按键调节', '担任硬件电路负责人，完成原理图设计与 BOM 管理', '设计主控电路、电源管理、传感器接口及 LED 驱动电路', '从需求分析到硬件落地的全流程实践'],
    period: '团队项目',
    role: '硬件电路负责人',
    platform: 'STM32 嵌入式硬件',
  },
  {
    id: 'led-flow-light',
    title: 'LED 流水灯控制系统',
    description: '基于 51 单片机的 LED 流水灯控制系统，使用 C 语言和 Keil MDK 完成编程、烧录与调试，实现多种点灯与流水模式。',
    longDescription: '一个基于 51 单片机的 LED 流水灯控制系统，是嵌入式开发的入门实践项目。通过 C 语言编写控制程序，使用 Keil MDK 进行编译和仿真，最终烧录到单片机中运行。\n\n项目实现了多种 LED 显示模式，包括流水灯、呼吸灯、闪烁等效果，通过按键可在不同模式间切换。过程中掌握了单片机 GPIO 控制、定时器中断、按键消抖等基础知识，建立了对嵌入式开发流程的完整认知。\n\n该项目为独立完成（复刻学习），通过动手实践加深了对硬件编程的理解。',
    category: '嵌入式开发',
    techStack: ['51 单片机', 'C 语言', 'Keil MDK', 'GPIO', '定时器中断'],
    status: 'completed',
    highlights: ['基于 51 单片机，C 语言编程实现', '多种 LED 显示模式（流水、呼吸、闪烁等）', '掌握 GPIO 控制、定时器中断、按键消抖', '独立完成从编程到烧录调试的完整流程'],
    period: '入门实践',
    role: '独立完成',
    platform: '51 单片机硬件',
  }
];
