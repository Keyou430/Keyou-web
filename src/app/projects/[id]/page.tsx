import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import ProjectLink from '@/components/ProjectLink';
import { projects } from '@/data/projects';
import Badge from '@/components/Badge';

interface Props {
  params: { id: string };
}

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const { id } = params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  completed: { label: '已完成', color: 'text-green-400 border-green-400/15 bg-green-400/[0.06]' },
  'in-progress': { label: '进行中', color: 'text-yellow-400 border-yellow-400/15 bg-yellow-400/[0.06]' },
  planned: { label: '计划中', color: 'text-blue-400 border-blue-400/15 bg-blue-400/[0.06]' },
};

export default function ProjectDetail({ params }: Props) {
  const { id } = params;
  const currentIndex = projects.findIndex((p) => p.id === id);

  if (currentIndex === -1) notFound();

  const project = projects[currentIndex];
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  const status = STATUS_MAP[project.status];
  const hasMeta = Boolean(project.period || project.role || project.platform);

  const caseHeadings: Record<string, string[]> = {
    'fire-service': ['两个窗口，一篇稿件', '保存前核对两个版本', '避免旧请求覆盖编辑区', '回归测试覆盖哪些情况'],
    chaindesk: ['三种输入方式', '共享核心，分别设计界面', '多平台发布校验'],
    'video-remix-ai-assistant': ['从口播稿到拍摄现场', '逐镜核对脚本', '本地资料与桌面交付'],
  };
  const headings = caseHeadings[project.id];

  return (
    <article className="relative-z py-10 max-w-3xl mx-auto animate-fade-in">
      {/* Back link */}
      <ProjectLink
        href="/#projects"
        className="inline-flex items-center gap-1.5 font-sans text-[13px] text-muted hover:text-foreground transition-colors duration-200 mb-8"
      >
        <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        返回作品列表
      </ProjectLink>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <span className="font-sans text-xs text-dim uppercase tracking-widest">
            {project.category}
          </span>
          {status && (
            <span className={`font-sans text-xs font-medium px-2.5 py-0.5 rounded-full border ${status.color}`}>
              {status.label}
            </span>
          )}
        </div>

        <h1 className="font-sans text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-foreground tracking-[-0.025em] mb-5">
          {project.title}
        </h1>

        <p className="text-[16px] text-muted leading-relaxed">
          {project.description}
        </p>

        {/* Action buttons */}
        {(project.githubUrl || project.demoUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow text-sm"
              >
                查看源码
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-sm"
              >
                在线演示
              </a>
            )}
          </div>
        )}

        {/* Key metadata bar */}
        {hasMeta && (
          <div className="mt-8 grid grid-cols-1 gap-4 glass-sm p-5 sm:grid-cols-3">
            {project.period && (
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-dim">
                  时间周期
                </p>
                <p className="mt-1 font-mono text-[13px] text-foreground">
                  {project.period}
                </p>
              </div>
            )}
            {project.role && (
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-dim">
                  担任角色
                </p>
                <p className="mt-1 font-sans text-[13px] text-foreground">
                  {project.role}
                </p>
              </div>
            )}
            {project.platform && (
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-dim">
                  项目形态
                </p>
                <p className="mt-1 font-sans text-[13px] text-foreground">
                  {project.platform}
                </p>
              </div>
            )}
          </div>
        )}
      </header>

      {project.images && project.images.length > 0 && (
        <section className="mb-12 space-y-5" aria-label="项目截图">
          {project.images.map((src, index) => (
            <figure key={src}>
              <a href={src} target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src={src}
                  alt={`${project.title}界面 ${index + 1}，在新标签页查看原图`}
                  width={1280}
                  height={800}
                  priority={index === 0}
                  unoptimized
                  className="h-auto w-full rounded-apple"
                />
              </a>
              <figcaption className="mt-3 text-center text-[13px] leading-6 text-dim">
                {headings && '界面由项目源码渲染，使用演示数据。'}点击图片查看原图
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {headings && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold">开发手记</h2>
          {project.longDescription.split('\n\n').map((paragraph, index) => (
            <div key={index} className="mt-7">
              {headings[index] && <h3 className="mb-2 text-lg font-medium">{headings[index]}</h3>}
              <p className="leading-8 text-muted">{paragraph}</p>
            </div>
          ))}
          {project.id === 'fire-service' && (
            <a
              className="mt-5 inline-block text-sm text-accent-cyan hover:underline"
              href={`${project.githubUrl}/blob/HEAD/backend/tests/test_content.py`}
              target="_blank" rel="noopener noreferrer"
            >
              查看发布与撤回的测试用例 ↗
            </a>
          )}
        </section>
      )}

      {/* Tech stack */}
      <section className="mb-12">
        <h2 className="font-sans text-lg font-semibold text-foreground mb-5 tracking-[-0.01em]">
          技术栈
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="mb-12">
        <h2 className="font-sans text-lg font-semibold text-foreground mb-5 tracking-[-0.01em]">
          项目亮点
        </h2>
        <ul className="space-y-3.5">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-3 text-[14px] text-muted leading-relaxed">
              <span className="mt-[7px] w-[5px] h-[5px] rounded-full bg-accent/60 flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </section>

      {!headings && project.longDescription !== project.description && (
        <section className="mb-12">
          <h2 className="font-sans text-lg font-semibold text-foreground mb-5 tracking-[-0.01em]">
            详细介绍
          </h2>
          <div className="whitespace-pre-line text-[15px] text-muted leading-[1.8] space-y-5">
            {project.longDescription.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next navigation & Bottom back link */}
      <div className="border-t border-white/[0.06] pt-10 mt-16 space-y-8">
        {(prevProject || nextProject) && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prevProject ? (
              <ProjectLink
                href={`/projects/${prevProject.id}`}
                className="glass-sm group p-5 no-underline transition-colors duration-300 hover:bg-white/[0.05] hover:border-white/[0.1]"
              >
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-dim">
                  ← 上一个项目（较新）
                </p>
                <p className="mt-2 break-words font-sans text-[15px] font-medium text-foreground transition-colors group-hover:text-accent">
                  {prevProject.title}
                </p>
              </ProjectLink>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject && (
              <ProjectLink
                href={`/projects/${nextProject.id}`}
                className="glass-sm group p-5 text-left sm:text-right no-underline transition-colors duration-300 hover:bg-white/[0.05] hover:border-white/[0.1]"
              >
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-dim">
                  下一个项目（较早） →
                </p>
                <p className="mt-2 break-words font-sans text-[15px] font-medium text-foreground transition-colors group-hover:text-accent">
                  {nextProject.title}
                </p>
              </ProjectLink>
            )}
          </div>
        )}

        <ProjectLink
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-sans text-[13px] text-accent hover:text-accent-cyan transition-colors duration-200"
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          返回作品列表
        </ProjectLink>
      </div>
    </article>
  );
}
