import { useEffect, useRef } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/resume';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Systems' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const resumeUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFileName}`;

  const openMenu = () => {
    mobileDialogRef.current?.showModal();
  };

  const closeMenu = () => {
    mobileDialogRef.current?.close();
  };

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="nav-shell mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3.5 py-2 sm:px-5">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 font-display text-sm font-semibold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >
          <span
            aria-hidden="true"
            className="font-mono-tech inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)]"
          >
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] md:hidden"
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
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-4 border-t border-[var(--border)] pt-4">
          <a
            href={resumeUrl}
            download={PROFILE.resumeFileName}
            onClick={closeMenu}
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
