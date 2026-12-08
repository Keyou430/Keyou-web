import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { experiences } from '@/data/experience';
import ProjectsSection from '@/components/ProjectsSection';
import RainbowDivider from '@/components/RainbowDivider';
import RainbowOrbs from '@/components/RainbowOrbs';
import HeroSpotlight from '@/components/HeroSpotlight';

export default function Home() {
  const categoryCount = new Set(projects.map((p) => p.category)).size;

  return (
    <>
      <RainbowOrbs />

      {/* ====== Hero ====== */}
      <section className="relative-z flex min-h-[58vh] flex-col justify-center pt-14 pb-12 animate-fade-in">
        <p className="section-label">关于</p>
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
        <p className="mt-8 max-w-2xl font-sans text-[17px] text-muted leading-relaxed">
          电子信息工程在读，兼具嵌入式硬件与全栈软件研发背景。
          专注于 Web 全栈、跨端客户端（桌面 / Android）与 AI 自动化应用的工程落地。
        </p>
        <p className="mt-3 max-w-2xl font-sans text-[15px] text-dim leading-relaxed">
          实践 Vibe Coding 辅助工程交付，曾担任专业课程助教与一对一辅导老师，具备扎实的问题拆解与团队协作能力。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-glow">
            查看作品
          </a>
          <a href="#contact" className="btn-ghost">
            联系我
          </a>
        </div>

        {/* 关键指标亮点条 */}
        <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/[0.06] pt-6">
          <div>
            <p className="font-mono text-[22px] font-semibold tracking-tight text-foreground">
              {projects.length}
            </p>
            <p className="mt-0.5 font-sans text-[12px] text-dim/80">个工程项目</p>
          </div>
          <div>
            <p className="font-mono text-[22px] font-semibold tracking-tight text-foreground">
              {categoryCount}
            </p>
            <p className="mt-0.5 font-sans text-[12px] text-dim/80">个技术领域</p>
          </div>
          <div>
            <p className="font-mono text-[22px] font-semibold tracking-tight text-foreground">
              4 端
            </p>
            <p className="mt-0.5 font-sans text-[12px] text-dim/80">Web / 桌面 / 移动 / 硬件</p>
          </div>
        </div>
      </section>

      <RainbowDivider className="!my-10" />

      {/* ====== Projects ====== */}
      <section id="projects" className="relative-z py-20">
        <p className="section-label">作品</p>
        <h2 className="section-title-rainbow font-sans text-[clamp(1.75rem,3.5vw,2.25rem)] font-bold text-gradient tracking-[-0.02em]">
          项目经历
        </h2>
        <ProjectsSection projects={projects} />
      </section>

      <RainbowDivider />

      {/* ====== Tech Stack ====== */}
      <section id="stack" className="relative-z py-24 animate-slide-up">
        <p className="section-label">技术栈</p>
        <h2 className="section-title-rainbow font-sans text-[clamp(1.75rem,3.5vw,2.25rem)] font-bold text-gradient tracking-[-0.02em]">
          专业技能
        </h2>
        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                <h3 className="font-sans text-[15px] font-medium tracking-[-0.01em] text-foreground/90">
                  {group.title}
                </h3>
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-dim/45">
                  {group.enTitle}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="glass-sm p-4 transition-all duration-300 hover:bg-white/[0.05] hover:border-white/[0.1]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        title={tech.name}
                        className="truncate font-sans text-[13px] font-medium text-foreground"
                      >
                        {tech.name}
                      </span>
                      <span
                        className={`shrink-0 font-sans text-[11px] tracking-wide ${
                          tech.level === '精通' ? 'text-accent/90' : 'text-dim/70'
                        }`}
                      >
                        {tech.level}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-[11px] text-dim/55">
                      {tech.projectIds.length > 0
                        ? `用于 ${tech.projectIds.length} 个项目`
                        : '课程与仿真工具'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <RainbowDivider />

      {/* ====== Experience ====== */}
      <section id="experience" className="relative-z py-24 animate-slide-up">
        <p className="section-label">履历</p>
        <h2 className="section-title-rainbow font-sans text-[clamp(1.75rem,3.5vw,2.25rem)] font-bold text-gradient tracking-[-0.02em]">
          个人经历
        </h2>
        <div className="mt-12 border-l border-white/[0.08] pl-6 space-y-8">
          {experiences.map((item) => (
            <div key={item.id} className="relative">
              <span
                className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-accent/60 bg-background"
                aria-hidden="true"
              />
              <div className="glass-sm p-6 transition-all duration-300 hover:bg-white/[0.045] hover:border-white/[0.1]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[12px] text-accent/90">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-white/[0.06] px-2.5 py-0.5 font-sans text-[11px] text-dim/70">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 font-sans text-[17px] font-semibold tracking-[-0.015em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted/80">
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
      <section id="contact" className="relative-z py-24 animate-slide-up">
        <p className="section-label">联系</p>
        <h2 className="section-title-rainbow font-sans text-[clamp(1.75rem,3.5vw,2.25rem)] font-bold text-gradient tracking-[-0.02em]">
          联系我
        </h2>
        <p className="mt-5 max-w-lg text-[15px] text-muted leading-relaxed">
          欢迎交流，可以通过邮件或 GitHub 联系我。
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

      <RainbowDivider strong className="mt-20 !mb-0" />
    </>
  );
}
