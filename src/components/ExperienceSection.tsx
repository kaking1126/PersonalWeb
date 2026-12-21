import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/resume';

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Career Timeline
          </p>
          <h2 className="section-heading font-display font-bold text-[var(--text)]">
            Experience
          </h2>
          <p className="prose-pretty mt-3 text-base text-[var(--text-muted)]">
            Full-stack, backend, mobile, and AI engineering delivery across smart facility
            operations, investment banking, licensing systems, and social services.
          </p>
        </div>

        <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[1.0625rem] before:w-px before:bg-[var(--border)] sm:space-y-8 sm:before:left-[1.3125rem]">
          {EXPERIENCES.map((exp, index) => (
            <li
              key={exp.id}
              style={{ ['--reveal-index' as string]: index }}
              className="reveal-item relative pl-11 sm:pl-14"
            >
              <span
                aria-hidden="true"
                className={`absolute top-5 left-0 flex h-9 w-9 items-center justify-center rounded-full border sm:h-11 sm:w-11 ${
                  exp.current
                    ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                }`}
              >
                <Briefcase className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" />
              </span>

              <article className="surface-card surface-card-hover rounded-2xl p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--emerald)]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
                          />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--accent)] sm:text-base">
                      {exp.company}
                      <span className="mx-2 text-[var(--text-muted)]">·</span>
                      <span className="text-[var(--text-muted)]">{exp.domain}</span>
                    </p>
                  </div>

                  <p className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-muted)]">
                    {exp.period}
                  </p>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[0.95rem]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span className="prose-pretty">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies used at ${exp.company}`}>
                  {exp.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-muted)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
