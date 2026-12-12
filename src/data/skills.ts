export type SkillLevel = '精通' | '熟练' | '了解';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  projectIds: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  projectId: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'fullstack-web',
    title: '全栈与 Web 开发',
    summary: 'TypeScript、Vue、React、FastAPI',
    projectId: 'fire-service',
    items: [
      {
        name: 'TypeScript',
        level: '熟练',
        projectIds: ['fire-service', 'chaindesk', 'video-remix-ai-assistant', 'keyou-web'],
      },
      {
        name: 'Python / FastAPI',
        level: '熟练',
        projectIds: [
          'fire-service',
          'personal-knowledge-base',
          'ai-social-aggregator',
          'worldquant-alpha-optimization',
        ],
      },
      {
        name: 'React / Next.js',
        level: '熟练',
        projectIds: ['chaindesk', 'video-remix-ai-assistant', 'keyou-web'],
      },
      {
        name: 'Vue 3',
        level: '了解',
        projectIds: ['fire-service'],
      },
      {
        name: 'Tailwind CSS',
        level: '熟练',
        projectIds: ['video-remix-ai-assistant', 'keyou-web'],
      },
      {
        name: 'Node.js / Express',
        level: '熟练',
        projectIds: ['feishu-maintenance-system', 'keyou-web'],
      },
      {
        name: 'SQLite / SQLAlchemy',
        level: '熟练',
        projectIds: ['fire-service', 'video-remix-ai-assistant'],
      },
      {
        name: '微信小程序',
        level: '了解',
        projectIds: ['fire-service'],
      },
    ],
  },
  {
    id: 'desktop-mobile-systems',
    title: '跨端客户端与系统开发',
    summary: 'Go、Rust、Tauri、Kotlin',
    projectId: 'chaindesk',
    items: [
      {
        name: 'Electron',
        level: '熟练',
        projectIds: ['video-remix-ai-assistant'],
      },
      {
        name: 'Tauri 2 / Rust',
        level: '了解',
        projectIds: ['chaindesk'],
      },
      {
        name: 'Go',
        level: '了解',
        projectIds: ['chaindesk'],
      },
      {
        name: 'Kotlin / Compose',
        level: '了解',
        projectIds: ['chaindesk'],
      },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI 应用与工程自动化',
    summary: '大模型应用、知识库检索、工作流自动化',
    projectId: 'video-remix-ai-assistant',
    items: [
      {
        name: 'Vibe Coding',
        level: '精通',
        projectIds: [
          'fire-service',
          'chaindesk',
          'video-remix-ai-assistant',
          'feishu-maintenance-system',
          'keyou-web',
        ],
      },
      {
        name: 'RAG / LangChain',
        level: '熟练',
        projectIds: ['personal-knowledge-base'],
      },
      {
        name: 'LLM API / 多模型编排',
        level: '熟练',
        projectIds: [
          'video-remix-ai-assistant',
          'personal-knowledge-base',
          'ai-social-aggregator',
        ],
      },
      {
        name: 'ChromaDB / 向量检索',
        level: '熟练',
        projectIds: ['personal-knowledge-base'],
      },
      {
        name: '飞书 SDK / Webhook',
        level: '熟练',
        projectIds: ['feishu-maintenance-system'],
      },
      {
        name: 'Telethon / TTS 自动化',
        level: '了解',
        projectIds: ['ai-social-aggregator'],
      },
      {
        name: 'Pandas / NumPy',
        level: '了解',
        projectIds: ['worldquant-alpha-optimization'],
      },
      {
        name: 'GitHub Actions / CI/CD',
        level: '熟练',
        projectIds: ['chaindesk', 'video-remix-ai-assistant', 'keyou-web'],
      },
    ],
  },
  {
    id: 'embedded-hardware',
    title: '嵌入式与硬件工程',
    summary: 'C、STM32、原理图设计与电路调试',
    projectId: 'smart-desk-lamp',
    items: [
      {
        name: 'C 语言',
        level: '精通',
        projectIds: ['smart-desk-lamp', 'led-flow-light'],
      },
      {
        name: 'STM32 / 51 单片机',
        level: '熟练',
        projectIds: ['smart-desk-lamp', 'led-flow-light'],
      },
      {
        name: 'Keil MDK',
        level: '熟练',
        projectIds: ['smart-desk-lamp', 'led-flow-light'],
      },
      {
        name: 'EDA 原理图设计',
        level: '熟练',
        projectIds: ['smart-desk-lamp'],
      },
      {
        name: '立创 EDA',
        level: '熟练',
        projectIds: ['smart-desk-lamp'],
      },
      {
        name: 'NI Multisim',
        level: '熟练',
        projectIds: [],
      },
      {
        name: '硬件焊接 / 示波器',
        level: '熟练',
        projectIds: ['digital-freq-meter'],
      },
      {
        name: 'Matlab',
        level: '了解',
        projectIds: [],
      },
    ],
  },
];
