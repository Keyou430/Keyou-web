# Keyou Web

个人作品集网站，基于 Next.js 14 + TypeScript + Tailwind CSS。

🌐 **线上地址：** [https://web.keyou.ccwu.cc](https://web.keyou.ccwu.cc)

## 技术栈

- **框架：** Next.js 14 (App Router)
- **语言：** TypeScript
- **样式：** Tailwind CSS
- **动画：** Framer Motion
- **部署：** GitHub Pages (GitHub Actions)

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 🚀 快速部署新项目

本项目支持一键式项目部署工作流。只需在配置文件中添加项目路径，运行一条命令即可自动生成详情页并部署上线。

### 查看所有项目

所有项目统一记录在 `projects-config.json` 中，打开即可看到每个项目的状态（`deployed` / `pending`）。

### 添加已有项目到清单

在 `projects-config.json` 的 `projects` 数组中添加一条记录：

```json
{
  "id": "your-project-id",
  "name": "项目名称",
  "description": "项目描述",
  "status": "deployed",
  "techStack": ["技术1", "技术2"],
  "category": "Full-Stack Development",
  "projectStatus": "completed",
  "highlights": ["亮点1", "亮点2"],
  "githubUrl": "https://github.com/...",
  "demoUrl": null,
  "sourcePath": null
}
```

然后运行同步命令更新主站数据：

```bash
npm run sync:projects
```

### 自动部署新项目

1. 在 `projects-config.json` 中添加新项目，只需填写 `sourcePath`：

```json
{
  "id": "my-new-project",
  "name": "我的新项目",
  "status": "pending",
  "sourcePath": "E:/code/my-new-project",
  "techStack": [],
  "highlights": []
}
```

2. 运行同步命令：

```bash
npm run sync:projects
```

脚本会自动：
- 🔍 扫描项目目录，提取技术栈和描述
- 📝 更新主站项目数据（`src/data/projects.ts`）
- ✅ 更新配置文件状态为 `deployed`

3. 一键部署：

```bash
npm run deploy
```

自动同步 + commit + push，GitHub Actions 会自动构建并部署到 GitHub Pages。

### 字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `id` | 是 | 项目唯一标识（URL 友好格式） |
| `name` | 是 | 项目名称 |
| `description` | 否 | 项目简介（待部署时可为空，脚本自动提取） |
| `longDescription` | 否 | 详细介绍（待部署时可为空） |
| `category` | 否 | 分类：嵌入式开发 / 硬件工程 / AI Automation / Full-Stack Development |
| `techStack` | 否 | 技术栈数组（待部署时可为空，脚本自动提取） |
| `status` | 是 | `deployed` 已上线 / `pending` 待部署 |
| `projectStatus` | 否 | 项目状态：completed / in-progress / planned |
| `highlights` | 否 | 项目亮点数组 |
| `githubUrl` | 否 | GitHub 仓库地址 |
| `demoUrl` | 否 | 在线演示地址 |
| `sourcePath` | 否 | 本地项目源码路径（有值时触发自动部署流程） |

### 作品展示与验证

- 在 `projects-config.json` 中设置 `featured: true`，第一项精选作品占据主位。截图放到 `public/showcase/`，在 `images` 中填入以 `/showcase/` 开头的路径。第一张用于首页，详情页展示全部原图。
- 三张精选截图分别取自 [消防管理后台](https://github.com/Keyou430/fire-service/tree/HEAD/admin-web)、[Chaindesk 工作区](https://github.com/Keyou430/Chaindesk/blob/HEAD/desktop/src/pages/omni-studio.tsx) 和 [视频助手](https://github.com/Keyou430/-AI-/tree/HEAD/src)。截图使用演示数据，未连接生产服务。
- 运行 `npm run sync:projects` 更新数据，再运行 `npm run build`。开发手记按空行分段，对应标题在 `src/app/projects/[id]/page.tsx` 的 `caseHeadings` 中维护。
- 检查桌面端光标移到姓名中央时能读到完整英文，移开恢复中文。选中 AI 自动化后打开详情，刷新并返回，确认原分类仍然选中。用 320px 和 390px 宽度展开所有技能，确认名称完整且页面没有横向滚动。

### 自动提取逻辑

脚本会从以下来源自动提取项目信息：

- **package.json** — 项目名称、描述、依赖推断技术栈
- **README.md** — 项目描述
- **requirements.txt** — Python 依赖推断技术栈
- **文件类型** — `.ino` → Arduino，`.py` → Python，`.ts` → TypeScript 等

## 项目结构

```
├── projects-config.json          # 项目总清单
├── scripts/
│   └── sync-projects.js          # 自动化同步脚本
├── src/
│   ├── app/
│   │   ├── page.tsx              # 首页
│   │   └── projects/[id]/page.tsx # 项目详情页（App Router 静态生成）
│   ├── components/               # 组件
│   └── data/
│       └── projects.ts           # 项目数据（自动生成）
└── public/
    └── CNAME                     # 自定义域名配置
```
