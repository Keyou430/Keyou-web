export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'fullstack-ai-engineering',
    period: '2026.05 — 至今',
    title: '全栈、跨端与 AI 应用工程实践',
    tag: '个人工程项目',
    summary:
      '结合 Vibe Coding 工作流独立完成多项从零到一的工程交付，涵盖 Web 全栈服务、Windows 桌面软件、Android 客户端以及 AI 自动化工作流。',
    highlights: [
      '独立交付消防安全专区（Vue 3 + FastAPI + 微信小程序）、Chaindesk 双核客户端（Go + Rust + Kotlin）与视频二创 AI 助手（Electron + React）',
      '构建并持续维护个人作品集与配置驱动自动化同步流程，积累 CI/CD 与工程化验收经验',
    ],
  },
  {
    id: 'electronic-engineering-study',
    period: '本科在读',
    title: '电子信息工程专业学习与硬件实操',
    tag: '专业背景',
    summary:
      '系统学习模拟/数字电子技术、单片机原理与嵌入式开发，完成多项课程设计与团队硬件项目。',
    highlights: [
      '在 STM32 智能台灯团队项目中担任硬件电路负责人，完成原理图绘制与 BOM 元器件选型采购',
      '独立完成数字频率计硬件搭建、焊接与示波器调试，以及 51 单片机嵌入式控制实践',
    ],
  },
  {
    id: 'teaching-assistant',
    period: '在校期间',
    title: '课程助教 & 一对一辅导老师',
    tag: '教学与协作',
    summary:
      '担任专业课程助教与一对一辅导老师，协助开展实验指导、答疑解惑与学习规划。',
    highlights: [
      '协助梳理实验与工程排错思路，将复杂技术细节转化为清晰易懂的讲解',
      '在长期答疑与辅导过程中积累了良好的沟通表达、问题拆解与团队协作能力',
    ],
  },
];
