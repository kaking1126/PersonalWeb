import { useEffect, useRef, useState } from 'react';
import { METRICS } from '../data/resume';
import { useAnimatedCounter } from '../hooks/useMotion';

function MetricValue({ value, active }: { value: string; active: boolean }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const count = useAnimatedCounter(target, Boolean(match) && active, 1050);

  if (!match) {
    return <>{value}</>;
  }

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export function MetricsStrip() {
  const listRef = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Career highlights" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ul ref={listRef} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {METRICS.map((metric, index) => (
            <li
              key={metric.label}
              style={{ ['--reveal-index' as string]: index }}
              className="surface-card surface-card-hover reveal-item rounded-2xl p-5 sm:p-6"
            >
              <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-[var(--accent)] sm:text-3xl">
                <MetricValue value={metric.value} active={inView} />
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
