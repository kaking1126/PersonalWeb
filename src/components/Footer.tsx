import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/resume';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-[var(--text-muted)] sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
