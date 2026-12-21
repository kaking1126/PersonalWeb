import { useRef, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/resume';
import { useDialogTransition, useSlidingIndicator } from '../hooks/useMotion';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [filterVersion, setFilterVersion] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { containerRef, registerItem, style: filterIndicatorStyle, animated } =
    useSlidingIndicator(selectedCategory);

  const { openDialog, requestClose } = useDialogTransition(dialogRef, {
    durationMs: 200,
    onAfterClose: () => setActiveProject(null),
  });

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleSelectCategory = (category: ProjectCategory) => {
    if (category === selectedCategory) return;
    setSelectedCategory(category);
    setFilterVersion((v) => v + 1);
  };

  const openProjectModal = (project: ProjectItem) => {
    setActiveProject(project);
    openDialog();
  };

  return (
    <section id="projects" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal-item mb-8 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Selected Engineering Work
            </p>
            <h2 className="section-heading font-display font-bold text-[var(--text)]">
              Featured Systems
            </h2>
            <p className="prose-pretty mt-3 text-base text-[var(--text-muted)]">
              Production platforms and integrations delivered across enterprise teams. Select any
              card to inspect responsibilities, architecture focus, and outcomes.
            </p>
          </div>

          <div
            ref={containerRef}
            role="group"
            aria-label="Filter featured systems by discipline"
            className="relative flex shrink-0 flex-wrap gap-2 lg:flex-nowrap"
          >
            <span
              aria-hidden="true"
              style={filterIndicatorStyle}
              className={`sliding-indicator rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] ${
                animated ? 'sliding-indicator--animated' : ''
              }`}
            />
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  ref={registerItem(category)}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`relative z-10 min-h-[40px] cursor-pointer whitespace-nowrap rounded-xl border px-3.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                    isActive
                      ? 'border-transparent text-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <li
              key={`${project.id}-${filterVersion}`}
              style={{ ['--reveal-index' as string]: index }}
              className={`flex ${filterVersion > 0 ? 'project-card-switch' : 'reveal-item'}`}
            >
              <button
                type="button"
                onClick={() => openProjectModal(project)}
                className="surface-card surface-card-hover group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left active:scale-[0.99]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.category}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {project.scaleBadge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {project.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
                    {project.stack.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[0.7rem] text-[var(--text-muted)]"
                      >
                        {tech}
                      </li>
                    ))}
                    {project.stack.length > 4 && (
                      <li className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[0.7rem] text-[var(--text-muted)]">
                        +{project.stack.length - 4}
                      </li>
                    )}
                  </ul>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs font-semibold text-[var(--accent)]">
                    <span>View case study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
      >
        {activeProject && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="font-mono-tech text-xs font-medium text-[var(--accent)]">
                  {activeProject.category} · {activeProject.period}
                </p>
                <h3
                  id="project-dialog-title"
                  className="font-display mt-1.5 text-2xl font-bold text-[var(--text)]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {activeProject.organization}
                </p>
              </div>
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close case study dialog"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)] active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="dialog-stagger" style={{ ['--dialog-step' as string]: 0 }}>
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Overview
                </h4>
                <p className="prose-pretty mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {activeProject.overview}
                </p>
              </div>

              <div className="dialog-stagger" style={{ ['--dialog-step' as string]: 1 }}>
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Key Contributions
                </h4>
                <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {activeProject.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="dialog-stagger rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-4"
                style={{ ['--dialog-step' as string]: 2 }}
              >
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Outcome
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[var(--text)]">
                  {activeProject.outcome}
                </p>
              </div>

              <div className="dialog-stagger" style={{ ['--dialog-step' as string]: 3 }}>
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Technologies
                </h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
