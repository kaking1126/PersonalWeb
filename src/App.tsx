import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { SectionDivider } from './components/SectionDivider';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

type Theme = 'dark' | 'light';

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
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      return;
    }

    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    const cleanupFns: Array<() => void> = [];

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

    // Fallback for view() reveal & section divider animations
    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      const targets = document.querySelectorAll<HTMLElement>('.reveal-item');
      targets.forEach((el) => el.classList.add('reveal-fallback-pending'));

      const dividers = document.querySelectorAll<HTMLElement>('.section-divider');
      dividers.forEach((el) => el.classList.add('divider-fallback-pending'));

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            if (entry.target.classList.contains('section-divider')) {
              entry.target.classList.remove('divider-fallback-pending');
              entry.target.classList.add('divider-fallback-visible');
            } else {
              entry.target.classList.remove('reveal-fallback-pending');
              entry.target.classList.add('reveal-fallback-visible');
            }
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.12 },
      );

      targets.forEach((el) => observer.observe(el));
      dividers.forEach((el) => observer.observe(el));
      cleanupFns.push(() => observer.disconnect());
    }

    return () => {
      for (const fn of cleanupFns) fn();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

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
