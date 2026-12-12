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
    description: '编辑在后台撰写消防资讯，实时核对小程序里的排版，再安排发布或撤回。我独立开发了管理端、后端服务和小程序分包。',
    longDescription: '编辑发布一篇资讯后，可能还开着另一个旧的编辑窗口。如果旧窗口能直接保存，读者看到的内容就可能与审核时不同。\n\n我把正文修订号和发布版本分开记录。保存时，后台同时核对这两个值。已发布的内容需要先撤回，再修改并重新发布。多了一步操作，换来的是编辑和对外发布之间清晰的边界。\n\n后台只轮询正在查看的预约稿。切换文章后，旧请求即使晚到也不能改写当前编辑区。这样既能跟上定时发布的状态变化，又能保护正在输入的草稿。\n\n回归用例覆盖了三个容易出错的场景。草稿和已撤回的资讯在读者端都应返回 404，直接修改已发布内容应返回 409，重复提交旧版本也应返回 409。编辑需要重新读取最新版本再继续。',
    category: '全栈与跨端',
    techStack: ['Python', 'FastAPI', 'Vue 3', 'TypeScript', 'SQLAlchemy', '微信小程序'],
    status: 'completed',
    highlights: ['全栈独立服务架构：Vue 3 管理端 + FastAPI 后端 + 异步 Worker + 微信小程序分包', '完整的宣导内容发布流：支持草稿、预约发布、撤回、楼层图纸历史与按权限过滤的操作审计', '集成天气监测与预警转草稿能力，联动上游“邑邑”通知通道实现自动同步与人工核对发送', '内置安全门禁与可信身份/权威权限接入契约，配套 Alembic 数据迁移与 Nginx/systemd 部署模板', '配备后端 pytest、前端组件测试及小程序隔离回归测试，支持一键生成带 SHA-256 清单的交付包'],
    period: '2026.12',
    role: '独立全栈开发',
    platform: 'Web / 后端 / 微信小程序',
    featured: true,
    githubUrl: 'https://github.com/Keyou430/fire-service',
    images: ['/showcase/fire-service.jpg'],
  },
  {
    id: 'chaindesk',
    title: 'Chaindesk',
    description: '在电脑、手机和电视上管理网络连接。我用 Go 复用核心逻辑，为鼠标、触屏和遥控器分别设计操作方式。',
    longDescription: '桌面端可以用鼠标操作密集的列表，电视端却要靠遥控器逐项移动焦点。为了让不同设备沿用同一套配置，我把订阅解析和连接方案的组织放在 Go 核心里。\n\n桌面端使用 Tauri、Rust 和 React，手机与电视共用 Kotlin 和 Jetpack Compose。这样需要维护两套界面，但可以单独处理电视的横屏布局和方向键焦点。\n\n发布时要保证每个平台拿到对应的运行组件。构建流程为不同平台分别打包，校验文件摘要，并对发布清单签名。',
    category: '全栈与跨端',
    techStack: ['Rust', 'Go', 'Tauri 2', 'TypeScript', 'React 19', 'Kotlin', 'Jetpack Compose'],
    status: 'completed',
    highlights: ['双核融合与多跳链式代理：Go 统一核心自动编排单跳、1..N 跳及 Xray + Mihomo 混合级联', '跨全平台原生体验：Tauri 2 + Rust + React 19 桌面端与 Kotlin + Jetpack Compose 安卓/TV 端', '高可靠性会话与安全设计：独立沙盒解锁预检、防泄漏状态机、Windows JobObject 防孤儿进程及系统凭据保护', '内置 Argon2id + AES-256-GCM 跨端加密 WebDAV 同步、纯 Go 离线二维码与流媒体/AI 解锁检测', '完整工程化交付管线：五平台交叉编译、SHA-256 资产校验、Ed25519 发布签名与自动化测试矩阵'],
    period: '2026.11 — 2026.12',
    role: '独立架构与全端开发',
    platform: 'Windows / macOS / Linux / Android / TV',
    featured: true,
    githubUrl: 'https://github.com/Keyou430/Chaindesk',
    images: ['/showcase/chaindesk.jpg'],
  },
  {
    id: 'video-remix-ai-assistant',
    title: '视频二创 AI 助手',
    description: '新媒体编辑把原稿和企业资料放进同一工作台，逐镜核对动作、运镜和口播，生成可拍摄的分镜脚本。',
    longDescription: '一段流畅的口播稿还不能直接拿去拍摄。摄影师需要知道镜头时长、人物动作和机位，编辑则需要随时回看原稿。\n\n我把素材校对和分镜结果放在工作台两侧。编辑先检查人名和数字，再结合企业知识库生成脚本。每个镜头分别列出动作、运镜与声音，也可以切换到完整口播稿。\n\n桌面端把历史记录保存在本地，模型密钥由主进程调用系统存储。交付时单独检查打包后的应用和安装器，避免测试数据混入日常使用的工作区。',
    category: 'AI 自动化',
    techStack: ['Electron', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'OpenAI API', 'SQLite'],
    status: 'completed',
    highlights: ['全流程新媒体 AI 工作台：视频提取与脚本二创、小红书图文策划与多模型连续生图', '内置行业热点聚合与智能推荐，支持 20 分钟缓存策略与平台筛选并一键转入二创', '支持企业知识库（PDF/Word 解析）与本地历史沉淀，结合业务背景生成贴合行业的内容', '主进程系统级安全加密存储 API 密钥，配套远程授权服务与管理员多账号管控体系', '支持 Windows NSIS 安装包自动打包与隔离数据的桌面端/安装器冒烟回归验证'],
    period: '2026.10 — 2026.12',
    role: '独立全栈与桌面端开发',
    platform: 'Windows 桌面端',
    featured: true,
    githubUrl: 'https://github.com/Keyou430/-AI-',
    images: ['/showcase/video-remix-ai-assistant.jpg'],
  },
  {
    id: 'personal-knowledge-base',
    title: '个人知识库系统',
    description: '把课件、文档和图片整理到本地知识库，提问时先检索相关片段，再交给大模型回答。',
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
    description: '员工在网页或飞书提交报修，维修人员在群消息卡片里就能接单、标记完成。',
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
    description: '用一份配置维护项目清单。更新后自动生成详情页，由 GitHub Actions 构建并发布。',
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
    description: '把多个平台的动态按话题整理成摘要，生成播客文稿，再合成为可收听的音频。',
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
    description: '组合不同的量化因子，在同一套回测流程里比较信号质量和风险调整后的表现。',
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
    description: '从焊接电路到用示波器排查故障，我独立完成了数字频率计的搭建与课程验收。',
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
    description: '台灯随环境光自动调节亮度，也能按键手动调光。我负责电路原理图和元器件选型采购。',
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
    description: '为 51 单片机编写并烧录 C 程序，控制多组 LED 按不同节奏和顺序点亮。',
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
