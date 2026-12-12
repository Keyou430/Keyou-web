import Link from 'next/link';
import type { Project } from '@/data/projects';

const statusLabel = { completed: '已完成', 'in-progress': '进行中', planned: '规划中' };

export default function ProjectCard({ project, query }: { project: Project; query: string }) {
  return (
    <Link
      href={`/projects/${project.id}${query}`}
      className="rauno-row group grid gap-2 border-t border-white/10 py-6 md:grid-cols-[11rem_1fr_auto] md:gap-6"
    >
      <div className="flex flex-wrap gap-2 pt-1 text-xs text-dim md:flex-col">
        <span>{project.category}</span>
        <span>{project.period}</span>
        {project.status !== 'completed' && <span>{statusLabel[project.status]}</span>}
      </div>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold transition-colors group-hover:text-accent-cyan">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>
        <p className="mt-3 text-xs leading-5 text-dim">{project.techStack.slice(0, 4).join(' · ')}</p>
      </div>
      <span className="hidden text-xl text-dim group-hover:text-accent-cyan md:block" aria-hidden="true">↗</span>
    </Link>
  );
}
