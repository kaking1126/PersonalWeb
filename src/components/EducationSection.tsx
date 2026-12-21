import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/resume';

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal-item mb-8 max-w-2xl">
          <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Academic Background
          </p>
          <h2 className="section-heading font-display font-bold text-[var(--text)]">
            Education
          </h2>
        </div>

        <article
          style={{ ['--reveal-index' as string]: 1 }}
          className="surface-card surface-card-hover reveal-item flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text)]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-base font-medium text-[var(--accent)]">
                {EDUCATION.institution}
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{EDUCATION.location}</p>
            </div>
          </div>

          <p className="font-mono-tech self-start rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-sm text-[var(--text-muted)] sm:self-center">
            {EDUCATION.period}
          </p>
        </article>
      </div>
    </section>
  );
}
