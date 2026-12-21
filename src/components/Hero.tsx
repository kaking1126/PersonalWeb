import { useState } from 'react';
import { ArrowDownRight, Download, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { useSlidingIndicator } from '../hooks/useMotion';

type TabKey = 'overview' | 'stack' | 'domains';

const TERMINAL_TABS: { key: TabKey; label: string }[] = [
  { key: 'overview', label: 'overview.json' },
  { key: 'stack', label: 'stack.ts' },
  { key: 'domains', label: 'domains.log' },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [slideDir, setSlideDir] = useState<'right' | 'left'>('right');
  const [hasSwitched, setHasSwitched] = useState(false);
  const { containerRef, registerItem, style: tabIndicatorStyle, animated } =
    useSlidingIndicator(activeTab);
  const resumeUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFileName}`;

  const selectTab = (nextKey: TabKey) => {
    if (nextKey === activeTab) return;
    const prevIdx = TERMINAL_TABS.findIndex((t) => t.key === activeTab);
    const nextIdx = TERMINAL_TABS.findIndex((t) => t.key === nextKey);
    setSlideDir(nextIdx >= prevIdx ? 'right' : 'left');
    setHasSwitched(true);
    setActiveTab(nextKey);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TERMINAL_TABS.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + TERMINAL_TABS.length) % TERMINAL_TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TERMINAL_TABS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = TERMINAL_TABS[nextIndex];
      selectTab(nextTab.key);
      document.getElementById(`hero-tab-${nextTab.key}`)?.focus();
    }
  };

  const panelAnimClass = hasSwitched
    ? slideDir === 'right'
      ? 'panel-enter-right'
      : 'panel-enter-left'
    : '';

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div
        aria-hidden="true"
        className="blueprint-backdrop pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div
            style={{ ['--hero-step' as string]: 0 }}
            className="hero-enter mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)]"
          >
            <span
              aria-hidden="true"
              className="availability-dot h-2 w-2 rounded-full bg-[var(--emerald)] shadow-[0_0_8px_var(--emerald)]"
            />
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{PROFILE.availabilityLabel}</span>
          </div>

          <p
            style={{ ['--hero-step' as string]: 1 }}
            className="hero-enter font-mono-tech mb-3 text-sm font-medium tracking-wide text-[var(--accent)]"
          >
            // {PROFILE.role}
          </p>

          <h1
            style={{ ['--hero-step' as string]: 2 }}
            className="hero-enter hero-title font-display font-bold text-[var(--text)]"
          >
            {PROFILE.name}
          </h1>

          <p
            style={{ ['--hero-step' as string]: 3 }}
            className="hero-enter prose-pretty mt-6 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          >
            Software Engineer specializing in{' '}
            <strong className="font-semibold text-[var(--text)]">.NET</strong>,{' '}
            <strong className="font-semibold text-[var(--text)]">React</strong>, and{' '}
            <strong className="font-semibold text-[var(--text)]">AI integrations</strong>. I design
            and ship enterprise web platforms, multi-vendor video integrations, fintech reporting
            pipelines, and Flutter mobile tools built for production scale.
          </p>

          <div
            style={{ ['--hero-step' as string]: 4 }}
            className="hero-enter mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent)] active:translate-y-0"
            >
              <span>Get in Touch</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div
            style={{ ['--hero-step' as string]: 5 }}
            className="hero-enter mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--text-muted)]"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.githubHandle}</span>
            </a>
          </div>
        </div>

        <div className="hero-card-enter lg:col-span-5">
          <div className="surface-card overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                vincent@hongkong
              </span>
            </div>

            <div
              ref={containerRef}
              role="tablist"
              aria-label="Profile snapshot tabs"
              className="relative flex border-b border-[var(--border)] bg-[var(--surface)]"
            >
              <span
                aria-hidden="true"
                style={tabIndicatorStyle}
                className={`sliding-indicator border-b-2 border-[var(--accent)] bg-[var(--accent-soft)] ${
                  animated ? 'sliding-indicator--animated' : ''
                }`}
              />
              {TERMINAL_TABS.map((tab, index) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    ref={registerItem(tab.key)}
                    type="button"
                    role="tab"
                    id={`hero-tab-${tab.key}`}
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`hero-panel-${tab.key}`}
                    onClick={() => selectTab(tab.key)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`font-mono-tech relative z-10 min-h-[42px] flex-1 cursor-pointer px-2 text-xs transition-colors duration-200 ${
                      selected
                        ? 'font-semibold text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="font-mono-tech min-h-[16.5rem] overflow-hidden p-5 text-[0.82rem] leading-7">
              {activeTab === 'overview' && (
                <div
                  key="overview"
                  role="tabpanel"
                  id="hero-panel-overview"
                  aria-labelledby="hero-tab-overview"
                  className={`space-y-1 text-[var(--text-muted)] ${panelAnimClass}`}
                >
                  <p>{'{'}</p>
                  <p className="pl-4">
                    <span className="text-[var(--accent)]">"name"</span>:{' '}
                    <span className="text-[var(--text)]">"Vincent Chow"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[var(--accent)]">"current"</span>:{' '}
                    <span className="text-[var(--text)]">"Centurion Technology Ltd."</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[var(--accent)]">"location"</span>:{' '}
                    <span className="text-[var(--text)]">"Hong Kong"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[var(--accent)]">"education"</span>:{' '}
                    <span className="text-[var(--text)]">"BSc (Hons) Computing, PolyU"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[var(--accent)]">"scale"</span>:{' '}
                    <span className="text-[var(--emerald)]">"500+ users · 700+ cameras"</span>
                  </p>
                  <p>{'}'}</p>
                </div>
              )}

              {activeTab === 'stack' && (
                <div
                  key="stack"
                  role="tabpanel"
                  id="hero-panel-stack"
                  aria-labelledby="hero-tab-stack"
                  className={`space-y-1.5 text-[var(--text-muted)] ${panelAnimClass}`}
                >
                  <p>
                    <span className="text-[var(--accent)]">export const</span>{' '}
                    <span className="text-[var(--text)]">coreStack</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    backend: [<span className="text-[var(--emerald)]">".NET"</span>,{' '}
                    <span className="text-[var(--emerald)]">"ASP.NET Core"</span>,{' '}
                    <span className="text-[var(--emerald)]">"FastAPI"</span>],
                  </p>
                  <p className="pl-4">
                    frontend: [<span className="text-[var(--emerald)]">"React"</span>,{' '}
                    <span className="text-[var(--emerald)]">"TypeScript"</span>,{' '}
                    <span className="text-[var(--emerald)]">"Blazor"</span>],
                  </p>
                  <p className="pl-4">
                    mobile: [<span className="text-[var(--emerald)]">"Flutter"</span>,{' '}
                    <span className="text-[var(--emerald)]">"Dart"</span>],
                  </p>
                  <p className="pl-4">
                    ai: [<span className="text-[var(--emerald)]">"OpenCV"</span>,{' '}
                    <span className="text-[var(--emerald)]">"TensorFlow"</span>,{' '}
                    <span className="text-[var(--emerald)]">"BERT"</span>],
                  </p>
                  <p className="pl-4">
                    cloud: [<span className="text-[var(--emerald)]">"AWS"</span>,{' '}
                    <span className="text-[var(--emerald)]">"Azure"</span>,{' '}
                    <span className="text-[var(--emerald)]">"Docker"</span>],
                  </p>
                  <p>{'};'}</p>
                </div>
              )}

              {activeTab === 'domains' && (
                <ul
                  key="domains"
                  role="tabpanel"
                  id="hero-panel-domains"
                  aria-labelledby="hero-tab-domains"
                  className={`space-y-2.5 text-[var(--text-muted)] ${panelAnimClass}`}
                >
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--emerald)]">[2024+]</span>
                    <span>
                      <span className="text-[var(--text)]">Smart City & VMS</span> — HK Science Park
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)]">[23–24]</span>
                    <span>
                      <span className="text-[var(--text)]">FX Options & SWAP</span> — Investment bank
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)]">[22–23]</span>
                    <span>
                      <span className="text-[var(--text)]">Licensing CMS</span> — Blazor & .NET MVC
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)]">[21–22]</span>
                    <span>
                      <span className="text-[var(--text)]">NGO CMS & AI Vision</span> — 50+ units
                    </span>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
