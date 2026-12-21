import { Brain, Cloud, Code2, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/resume';

function SkillIcon({ icon }: { icon: SkillGroup['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--accent)]';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal-item mb-10 max-w-2xl sm:mb-14">
          <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Technical Stack
          </p>
          <h2 className="section-heading font-display font-bold text-[var(--text)]">
            Skills &amp; Tooling
          </h2>
          <p className="prose-pretty mt-3 text-base text-[var(--text-muted)]">
            Full-spectrum capabilities across backend architecture, modern web &amp; mobile UIs,
            applied machine learning, cloud infrastructure, and automated testing.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <article
              key={group.title}
              style={{ ['--reveal-index' as string]: index }}
              className="surface-card surface-card-hover reveal-item group rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--border-strong)]">
                  <SkillIcon icon={group.icon} />
                </span>
                <h3 className="font-display text-base font-bold text-[var(--text)]">
                  {group.title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
