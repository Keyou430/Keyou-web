export type SkillLevel = '主力' | '熟练' | '日常' | '实践' | '基础';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  title: string;
  enTitle: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'fullstack-web',
    title: '全栈与 Web 开发',
    enTitle: 'Full-Stack & Web',
    items: [
      { name: 'TypeScript', level: '主力' },
      { name: 'Python / FastAPI', level: '主力' },
      { name: 'React / Next.js', level: '熟练' },
      { name: 'Vue 3', level: '实践' },
      { name: 'Tailwind CSS', level: '熟练' },
      { name: 'Node.js / Express', level: '实践' },
      { name: 'SQLite / SQLAlchemy', level: '实践' },
      { name: '微信小程序', level: '实践' },
    ],
  },
  {
    id: 'desktop-mobile-systems',
    title: '跨端客户端与系统开发',
    enTitle: 'Desktop, Mobile & Systems',
    items: [
      { name: 'Electron', level: '实践' },
      { name: 'Tauri 2 / Rust', level: '实践' },
      { name: 'Go', level: '实践' },
      { name: 'Kotlin / Compose', level: '实践' },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI 应用与工程自动化',
    enTitle: 'AI & Automation',
    items: [
      { name: 'Vibe Coding', level: '主力' },
      { name: 'RAG / LangChain', level: '熟练' },
      { name: 'LLM API / 多模型编排', level: '熟练' },
      { name: 'ChromaDB / 向量检索', level: '实践' },
      { name: '飞书 SDK / Webhook', level: '实践' },
      { name: 'Telethon / TTS 自动化', level: '实践' },
      { name: 'Pandas / NumPy', level: '基础' },
      { name: 'GitHub Actions / CI/CD', level: '实践' },
    ],
  },
  {
    id: 'embedded-hardware',
    title: '嵌入式与硬件工程',
    enTitle: 'Embedded & Hardware',
    items: [
      { name: 'C 语言', level: '主力' },
      { name: 'STM32 / 51 单片机', level: '熟练' },
      { name: 'Keil MDK', level: '主力' },
      { name: 'EDA 原理图设计', level: '熟练' },
      { name: '立创 EDA', level: '日常' },
      { name: 'NI Multisim', level: '日常' },
      { name: '硬件焊接 / 示波器', level: '日常' },
      { name: 'Matlab', level: '基础' },
    ],
  },
];
