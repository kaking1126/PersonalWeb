import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { EXPERIENCES } from '../data/resume';
import { ExperienceIcon } from './ExperienceIcons';
import { prefersReducedMotion } from '../hooks/useMotion';

const ROLE_ICON_LABEL: Record<string, string> = {
  centurion: 'Smart CCTV & video analytics',
  growthops: 'FX options & valuation',
  asl: 'Workflow & licensing systems',
  mouxidea: 'Computer vision & AI scan',
};

export function ExperienceSection() {
  const [motionPaused, setMotionPaused] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const rail = railProgressRef.current;
    if (!timeline || !rail) return;

    if (prefersReducedMotion()) {
      rail.style.transform = 'scaleY(1)';
      return;
    }

    let rafId = 0;

    const updateRail = () => {
      rafId = 0;
      const rect = timeline.getBoundingClientRect();
      const anchor = window.innerHeight * 0.68;
      const progress = Math.min(Math.max((anchor - rect.top) / Math.max(rect.height, 1), 0), 1);
      rail.style.transform = `scaleY(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateRail);
    };

    updateRail();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="experience"
      data-icons-paused={motionPaused ? 'true' : 'false'}
      className="scroll-mt-24 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal-item mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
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

          <button
            type="button"
            onClick={() => setMotionPaused((prev) => !prev)}
            className="inline-flex min-h-[40px] self-start cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)] active:scale-95 sm:self-end"
          >
            {motionPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Play icon motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Pause icon motion</span>
              </>
            )}
          </button>
        </div>

        <div ref={timelineRef} className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-5 left-6 z-0 w-px bg-[var(--border)] sm:left-7"
          />
          <span
            ref={railProgressRef}
            aria-hidden="true"
            className="exp-timeline-rail-progress pointer-events-none absolute top-5 bottom-5 left-6 z-0 w-[2px] -translate-x-[0.5px] rounded-full sm:left-7"
          />

          <ol className="relative z-10 space-y-6 sm:space-y-8">
            {EXPERIENCES.map((exp, index) => (
            <li
              key={exp.id}
              style={{ ['--reveal-index' as string]: Math.min(index, 2) }}
              className="reveal-item relative pl-14 sm:pl-[4.75rem]"
            >
              <span
                aria-hidden="true"
                className={`exp-node-shell absolute top-4 left-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border sm:top-5 sm:h-14 sm:w-14 ${
                  exp.current
                    ? 'exp-node-shell--current border-[var(--border-strong)] text-[var(--accent)] shadow-[0_0_22px_-6px_var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]'
                }`}
              >
                <ExperienceIcon id={exp.id} className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>

              <article className="surface-card surface-card-hover exp-card rounded-2xl p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--emerald)]">
                          <span
                            aria-hidden="true"
                            className="exp-live-dot h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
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

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] sm:inline-flex">
                      <ExperienceIcon id={exp.id} className="h-4 w-4" />
                      <span>{ROLE_ICON_LABEL[exp.id]}</span>
                    </span>
                    <p className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </p>
                  </div>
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
                      className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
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
      </div>
    </section>
  );
}
