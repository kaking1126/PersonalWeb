import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { SectionDivider } from './components/SectionDivider';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubProjectsSection } from './components/GitHubProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { prefersReducedMotion } from './hooks/useMotion';

type Theme = 'dark' | 'light';

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
  };
};

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#090b10' : '#f8fafc');
    }
    try {
      localStorage.setItem('vc-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!mq.matches) {
      document.documentElement.classList.remove('reveal-ready');
      return;
    }

    const cleanupFns: Array<() => void> = [];
    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');

    // Fallback for scroll progress indicator when scroll() timeline is unsupported
    if (!supportsScrollTimeline && progressBarRef.current) {
      const bar = progressBarRef.current;
      let rafId = 0;
      const updateProgress = () => {
        rafId = 0;
        const doc = document.documentElement;
        const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
        const ratio = Math.min(Math.max(window.scrollY / max, 0), 1);
        bar.style.transform = `scaleX(${ratio})`;
      };
      const onScroll = () => {
        if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
      };
      updateProgress();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      cleanupFns.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      });
    }

    // Reliable IntersectionObserver scroll-reveal system with stagger
    const root = document.documentElement;
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    root.classList.add('reveal-ready');

    const revealVisibleAboveFold = () => {
      const triggerY = window.innerHeight * 0.96;
      for (const el of revealTargets) {
        if (el.classList.contains('is-visible')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < triggerY) {
          el.classList.add('is-visible');
        }
      }
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
    // Ensure items already in or above the viewport on load/hash jump show immediately
    const initialRaf = window.requestAnimationFrame(revealVisibleAboveFold);
    window.addEventListener('hashchange', revealVisibleAboveFold, { passive: true });

    cleanupFns.push(() => {
      window.cancelAnimationFrame(initialRaf);
      window.removeEventListener('hashchange', revealVisibleAboveFold);
      revealObserver.disconnect();
      root.classList.remove('reveal-ready');
    });

    // Fallback for view() section divider animations
    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      const dividers = document.querySelectorAll<HTMLElement>('.section-divider');
      dividers.forEach((el) => el.classList.add('divider-fallback-pending'));

      const dividerObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.remove('divider-fallback-pending');
            entry.target.classList.add('divider-fallback-visible');
            dividerObserver.unobserve(entry.target);
          }
        },
        { threshold: 0.12 },
      );

      dividers.forEach((el) => dividerObserver.observe(el));
      cleanupFns.push(() => dividerObserver.disconnect());
    }

    return () => {
      for (const fn of cleanupFns) fn();
    };
  }, []);

  const toggleTheme = useCallback((event?: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    const doc = document as DocumentWithTransition;

    if (!doc.startViewTransition || prefersReducedMotion()) {
      setTheme(nextTheme);
      return;
    }

    const rect = event?.currentTarget.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
    const y = rect ? rect.top + rect.height / 2 : 36;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.style.colorScheme = nextTheme;
      setTheme(nextTheme);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});
  }, [theme]);

  return (
    <div className="min-h-dvh">
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <MetricsStrip />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <GitHubProjectsSection />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <EducationSection />
        <SectionDivider />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
