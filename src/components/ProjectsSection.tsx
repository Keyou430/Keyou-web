'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project, ProjectCategory } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';

const CATEGORIES: Array<'全部' | ProjectCategory> = [
  '全部',
  '全栈与跨端',
  'AI 自动化',
  '数据与量化',
  '嵌入式开发',
  '硬件工程',
];

const COLLAPSED_MORE_COUNT = 4;

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'全部' | ProjectCategory>('全部');
  const [showAllMore, setShowAllMore] = useState(false);

  const counts = useMemo(() => {
    const map: Record<string, number> = { 全部: projects.length };
    for (const p of projects) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, [projects]);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects]
  );

  const remainingProjects = useMemo(
    () => projects.filter((p) => !p.featured),
    [projects]
  );

  const visibleRemaining = showAllMore
    ? remainingProjects
    : remainingProjects.slice(0, COLLAPSED_MORE_COUNT);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === '全部'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory]
  );

  return (
    <div>
      {/* 分类筛选栏 */}
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="项目分类筛选"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          const count = counts[category] ?? 0;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-[12px] transition-all duration-200 ${
                active
                  ? 'border-accent/40 bg-accent/15 text-foreground'
                  : 'border-white/[0.06] bg-white/[0.02] text-muted/70 hover:border-white/[0.12] hover:text-foreground'
              }`}
            >
              <span>{category}</span>
              <span className="font-mono text-[10px] text-dim/70">{count}</span>
            </button>
          );
        })}
      </div>

      {selectedCategory === '全部' ? (
        <div className="mt-10 space-y-14">
          {/* 代表作品（3 列精选卡片） */}
          {featuredProjects.length > 0 && (
            <div>
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-dim/70">
                  代表作品
                </h3>
                <span className="font-mono text-[11px] text-dim/45">
                  FEATURED · {featuredProjects.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {featuredProjects.map((project, idx) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="glass group flex flex-col overflow-hidden no-underline transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.05]"
                  >
                    {/* 顶部图片（仅真实存在时渲染）或微妙渐变光条 */}
                    {project.images?.[0] ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#0e111a]">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div
                        className="h-[2px] w-full bg-gradient-to-r from-accent-cyan/50 via-accent/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    )}

                    {/* 内容区 */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-dim/65">
                        <span className="flex items-center gap-1.5">
                          <span className="font-mono text-dim/45">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>·</span>
                          <span>{project.category}</span>
                        </span>
                        {project.period && (
                          <span className="font-mono text-[10px] text-dim/55">
                            {project.period}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3 font-sans text-[18px] font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors duration-200 group-hover:text-accent">
                        {project.title}
                      </h4>

                      {project.platform && (
                        <p className="mt-1 truncate font-sans text-[12px] text-accent/75">
                          {project.platform}
                        </p>
                      )}

                      <p className="mt-3 text-[13px] leading-[1.65] text-muted/80 line-clamp-3">
                        {project.description}
                      </p>

                      {project.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-white/[0.05] pt-3.5">
                          {project.highlights.slice(0, 2).map((item, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-2 text-[12px] leading-[1.55] text-dim/90"
                            >
                              <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                              <span className="line-clamp-2">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto pt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 font-sans text-[10px] text-dim/75"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-white/[0.05] pt-3.5 text-[12px] text-muted/75 transition-colors duration-200 group-hover:text-accent">
                          <span>查看详情</span>
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 更多项目（可折叠列表） */}
          {remainingProjects.length > 0 && (
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <h3 className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-dim/70">
                  更多项目
                </h3>
                <span className="font-mono text-[11px] text-dim/45">
                  ARCHIVE · {remainingProjects.length}
                </span>
              </div>

              <div>
                {visibleRemaining.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    index={featuredProjects.length + i}
                  />
                ))}
              </div>

              {remainingProjects.length > COLLAPSED_MORE_COUNT && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllMore((v) => !v)}
                    className="btn-ghost text-[13px]"
                  >
                    {showAllMore
                      ? '收起部分项目'
                      : `展开全部其余 ${remainingProjects.length} 个项目`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-8">
          {filteredProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
