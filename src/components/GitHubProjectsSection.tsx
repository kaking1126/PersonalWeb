import { ExternalLink, Github, Globe, ScanFace } from 'lucide-react';
import { HOSTED_PROJECTS, type HostedProjectItem } from '../data/resume';

function ProjectVisualHeader({ project }: { project: HostedProjectItem }) {
  const isVision = project.id === 'facial-recognition';

  return (
    <div
      aria-hidden="true"
      className="relative flex h-40 items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--surface-elevated)]"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: isVision
            ? 'radial-gradient(circle at 50% 45%, var(--accent-soft), transparent 70%)'
            : 'radial-gradient(circle at 50% 45%, rgba(52, 211, 153, 0.14), transparent 70%)',
        }}
      />

      {/* Top mini browser chrome bar */}
      <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/75" />
          <span className="h-2 w-2 rounded-full bg-amber-400/75" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
        </div>
        <span className="font-mono-tech truncate rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[0.68rem] text-[var(--text-muted)]">
          {project.displayUrl}
        </span>
      </div>

      {/* Center stylized emblem */}
      <div className="relative mt-5 flex items-center gap-4">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--accent)] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105">
          {isVision ? (
            <ScanFace className="h-8 w-8" strokeWidth={1.6} />
          ) : (
            <Globe className="h-8 w-8 text-[var(--emerald)]" strokeWidth={1.6} />
          )}
        </span>
        <div className="space-y-1.5 text-left">
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[0.68rem] font-medium text-[var(--emerald)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
            Live on GitHub Pages
          </span>
          <p className="font-display text-sm font-semibold text-[var(--text)]">
            {project.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

export function GitHubProjectsSection() {
  return (
    <section id="hosted-projects" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal-item mb-10 max-w-2xl sm:mb-14">
          <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Open Source &amp; Live Demos
          </p>
          <h2 className="section-heading font-display font-bold text-[var(--text)]">
            Projects
          </h2>
          <p className="prose-pretty mt-3 text-base text-[var(--text-muted)]">
            Personal web applications built and hosted live on GitHub Pages — try them directly in
            your browser or explore the source code.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {HOSTED_PROJECTS.map((project, index) => (
            <li
              key={project.id}
              style={{ ['--reveal-index' as string]: index }}
              className="reveal-item flex"
            >
              <article className="surface-card surface-card-hover group flex w-full flex-col overflow-hidden rounded-2xl">
                <ProjectVisualHeader project={project} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                      {project.title}
                    </h3>
                    <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
                      {project.tag}
                    </span>
                  </div>

                  <p className="prose-pretty mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[0.95rem]">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <ul
                      className="flex flex-wrap gap-1.5"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-muted)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
