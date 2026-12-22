import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { useDialogTransition, useScrollSpy, useSlidingIndicator } from '../hooks/useMotion';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const NAV_LINKS = [
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'projects', href: '#projects', label: 'Systems' },
  { id: 'hosted-projects', href: '#hosted-projects', label: 'Projects' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS);
  const { containerRef, registerItem, style: indicatorStyle, animated } =
    useSlidingIndicator(activeSection);
  const { openDialog, requestClose } = useDialogTransition(mobileDialogRef, { durationMs: 180 });
  const resumeUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFileName}`;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div
        className={`nav-shell mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3.5 py-2 sm:px-5 ${
          scrolled ? 'nav-shell--scrolled' : ''
        }`}
      >
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 font-display text-sm font-semibold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >
          <span
            aria-hidden="true"
            className="font-mono-tech inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)] transition-transform duration-200 hover:scale-105"
          >
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav
          ref={containerRef}
          aria-label="Primary"
          className="relative hidden items-center gap-1 md:flex"
        >
          <span
            aria-hidden="true"
            style={indicatorStyle}
            className={`sliding-indicator rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] ${
              animated ? 'sliding-indicator--animated' : ''
            }`}
          />
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                ref={registerItem(link.id)}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative z-10 inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-all duration-200 hover:border-[var(--border-strong)] hover:text-[var(--accent)] active:scale-95"
          >
            <span key={theme} className="theme-icon-swap inline-flex">
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </button>

          <a
            href={resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={openDialog}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-all duration-200 hover:border-[var(--border-strong)] active:scale-95 md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog ref={mobileDialogRef} className="mobile-nav-dialog" aria-labelledby="mobile-nav-title">
        <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
          <span id="mobile-nav-title" className="font-display text-base font-semibold text-[var(--text)]">
            Navigation
          </span>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {NAV_LINKS.map((link, index) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={requestClose}
                style={{ ['--dialog-step' as string]: index }}
                aria-current={isActive ? 'location' : undefined}
                className={`dialog-stagger flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--text)] hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="dialog-stagger mt-4 border-t border-[var(--border)] pt-4" style={{ ['--dialog-step' as string]: NAV_LINKS.length }}>
          <a
            href={resumeUrl}
            download={PROFILE.resumeFileName}
            onClick={requestClose}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </dialog>
    </header>
  );
}
