import Link from 'next/link';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { experiences } from '@/data/experience';
import ProjectsSection from '@/components/ProjectsSection';
import RainbowDivider from '@/components/RainbowDivider';
import RainbowOrbs from '@/components/RainbowOrbs';
import HeroSpotlight from '@/components/HeroSpotlight';

export default function Home() {
  const byId = new Map(projects.map((project) => [project.id, project]));

  return (
    <>
      <RainbowOrbs />

      {/* ====== Hero ====== */}
      <section className="relative-z pt-7 pb-5 sm:pt-10 sm:pb-7 animate-fade-in">
        <HeroSpotlight
          titleZh={
            <>
              <span className="text-gradient">你好，我是 </span>
              <span className="text-gradient-accent">陈源富</span>
            </>
          }
          titleEn="HELLO, I'M KEYOU"
          label="About"
        />
        <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">从硬件电路到跨平台软件</p>
            <p className="mt-2 text-[15px] leading-7 text-muted sm:text-base">
              我在读电子信息工程，课余独立开发软件。做过自动调光的台灯，也做过消防资讯后台和视频创作工具。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-glow">查看作品</a>
            <a href="#contact" className="btn-ghost">联系我</a>
          </div>
        </div>
      </section>

      <RainbowDivider />

      <section id="projects" className="relative-z py-8">
        <ProjectsSection projects={projects} />
      </section>

      <section id="stack" className="relative-z border-t border-white/10 py-12">
        <h2 className="section-title">核心能力</h2>
        <div className="mt-6 divide-y divide-white/10">
          {skillGroups.map((group) => {
            const example = byId.get(group.projectId);
            return (
              <details key={group.id} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="grid flex-1 gap-2 md:grid-cols-[17rem_1fr] md:items-center">
                    <span className="font-semibold">{group.title}</span>
                    <span className="text-sm leading-6 text-muted">{group.summary}</span>
                  </span>
                  <span className="text-xl text-accent-cyan" aria-hidden="true">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                {example && (
                  <Link href={`/projects/${example.id}`} className="inline-block pb-4 text-sm text-accent-cyan hover:underline">
                    代表作品 · {example.title} ↗
                  </Link>
                )}
                <dl className="grid gap-x-7 gap-y-4 pb-7 sm:grid-cols-2">
                  {group.items.map((tech) => (
                    <div key={tech.name} className="min-w-0 border-l border-white/20 pl-4">
                      <dt className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                        {tech.name}<span className="text-xs text-dim">{tech.level}</span>
                      </dt>
                      <dd className="mt-1 flex flex-wrap gap-x-3 text-[13px] leading-7 text-muted">
                        {tech.projectIds.length === 0 && '课程与仿真实践'}
                        {tech.projectIds.map((id) => {
                          const project = byId.get(id);
                          return project && (
                            <Link key={id} href={`/projects/${id}`} className="underline decoration-white/25 underline-offset-4 hover:text-accent-cyan">
                              {project.title}
                            </Link>
                          );
                        })}
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            );
          })}
        </div>
      </section>

      {/* ====== Experience ====== */}
      <section id="experience" className="relative-z border-t border-white/10 py-12">
        <h2 className="section-title">我的经历</h2>
        <p className="mt-5 max-w-2xl leading-7 text-muted">
          做数字频率计时，我用示波器逐段检查信号。当课程助教时，我也常和同学一起把实验拆成几步，找出从哪一步开始偏离预期。现在写软件，我仍然习惯这样排查问题。
        </p>
        <div className="mt-8 border-l border-white/[0.08] pl-6 space-y-8">
          {experiences.map((item) => (
            <div key={item.id} className="relative">
              <span
                className="absolute -left-[29px] top-5 h-2.5 w-2.5 rounded-full border border-accent/60 bg-background"
                aria-hidden="true"
              />
              <div className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[12px] text-accent/90">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-white/[0.06] px-2.5 py-0.5 font-sans text-xs text-dim">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 font-sans text-[17px] font-semibold tracking-[-0.015em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-dim"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RainbowDivider />

      {/* ====== Contact ====== */}
      <section id="contact" className="relative-z pt-12 pb-10 animate-slide-up">
        <h2 className="section-title">联系我</h2>
        <p className="mt-5 max-w-lg text-[15px] text-muted leading-relaxed">
          想聊聊跨端开发、AI 工具或硬件项目？欢迎给我写邮件，也可以在 GitHub 看我的代码。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="mailto:2160151721@qq.com" className="btn-glow text-sm">
            2160151721@qq.com
          </a>
          <a
            href="https://github.com/Keyou430"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            GitHub
          </a>
        </div>
      </section>

      <RainbowDivider strong className="mt-6 !mb-0" />
    </>
  );
}
