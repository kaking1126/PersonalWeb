import { METRICS } from '../data/resume';

export function MetricsStrip() {
  return (
    <section aria-label="Career highlights" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {METRICS.map((metric, index) => (
            <li
              key={metric.label}
              style={{ ['--reveal-index' as string]: index }}
              className="surface-card reveal-item rounded-2xl p-5 sm:p-6"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-[var(--accent)] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--text)]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {metric.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
