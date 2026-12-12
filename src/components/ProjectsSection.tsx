'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const allButton = useRef<HTMLButtonElement>(null);
  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const [filter, setFilter] = useState('');

  // 静态导出的首页先展示精选，浏览器接管后再按地址恢复分类。
  useEffect(() => {
    const restore = () => setFilter(new URLSearchParams(location.search).get('category') || '');
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  const category = categories.find((name) => name === filter);
  const selected = category || (filter === 'all' ? 'all' : '');
  const featured = projects.filter((p) => p.featured);
  const items = category ? projects.filter((p) => p.category === category) : projects;
  const query = selected ? `?category=${encodeURIComponent(selected)}` : '';

  function select(value: string) {
    const url = new URL(location.href);
    if (value) url.searchParams.set('category', value);
    else url.searchParams.delete('category');
    url.hash = 'projects';
    window.history.replaceState(null, '', url);
    setFilter(value);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2 className="section-title">作品</h2>
        <div className="flex flex-wrap gap-x-1 gap-y-2" role="group" aria-label="项目分类">
          {['', 'all', ...categories].map((value) => (
            <button
              key={value}
              ref={value === 'all' ? allButton : undefined}
              type="button"
              aria-pressed={selected === value}
              onClick={() => select(value)}
              className="rounded-full px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:text-white aria-pressed:bg-white/10 aria-pressed:text-white"
            >
              {value === 'all' ? `全部 ${projects.length}` : value || '精选'}
            </button>
          ))}
        </div>
      </div>

      {!selected && featured.length > 0 ? (
        <>
          <div className="mt-7 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {featured.map((project, index) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className={`group min-w-0 ${index === 0 ? 'featured-lead md:col-span-2' : ''}`}
              >
                {project.images?.[0] && (
                  <div className="project-preview">
                    <Image
                      src={project.images[0]}
                      alt={`${project.title}界面，使用演示数据`}
                      width={1280}
                      height={800}
                      unoptimized
                      className="h-auto w-full rounded-lg shadow-xl transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                    />
                  </div>
                )}
                <div className="pt-5">
                  <p className="text-xs text-dim">{project.platform}</p>
                  <h3 className="mt-2 flex items-center justify-between gap-2 text-[22px] font-semibold tracking-tight group-hover:text-accent-cyan">
                    {project.title}
                    <span aria-hidden="true" className="text-accent-cyan">↗</span>
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{project.description}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-accent-cyan">阅读案例</span>
                </div>
              </Link>
            ))}
          </div>
          {projects.length > featured.length && (
            <div className="mt-10 text-center">
              <button className="btn-ghost" onClick={() => {
                select('all');
                document.getElementById('projects')?.scrollIntoView();
                allButton.current?.focus({ preventScroll: true });
              }}>
                查看全部 {projects.length} 个项目
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-7">
          <p className="mb-4 text-sm text-dim" role="status">共 {items.length} 个项目</p>
          {items.map((p) => <ProjectCard key={p.id} project={p} query={query} />)}
        </div>
      )}
    </>
  );
}
