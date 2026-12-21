import { useState } from 'react';
import { Check, Copy, Download, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/resume';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const resumeUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFileName}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="surface-card reveal-item overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                Get in Touch
              </p>
              <h2 className="section-heading font-display font-bold text-[var(--text)]">
                Let&apos;s build something dependable.
              </h2>
              <p className="prose-pretty mt-4 text-base text-[var(--text-muted)]">
                I&apos;m open to discussing full-stack engineering roles, .NET &amp; React platform
                architecture, Flutter apps, and applied AI integrations. Reach out directly by
                email or connect on GitHub.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
                >
                  {copied ? (
                    <span key="copied" className="copy-feedback-pop inline-flex items-center gap-2">
                      <Check className="h-4 w-4 text-[var(--emerald)]" aria-hidden="true" />
                      <span>Copied!</span>
                    </span>
                  ) : (
                    <span key="copy" className="inline-flex items-center gap-2">
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </span>
                  )}
                </button>

                <span className="visually-hidden" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-tech text-xs text-[var(--text-muted)]">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-tech text-xs text-[var(--text-muted)]">GitHub</p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block truncate text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                  >
                    github.com/kaking1126
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--text-muted)]">Location</p>
                    <p className="text-sm font-semibold text-[var(--text)]">{PROFILE.location}</p>
                  </div>
                </div>

                <a
                  href={resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
