interface ExperienceIconProps {
  id: string;
  className?: string;
}

/**
 * Tailored animated SVG icons representing each role's core domain.
 * Decorative (aria-hidden) — paired with visible role & company headings.
 */
export function ExperienceIcon({ id, className = 'h-5 w-5' }: ExperienceIconProps) {
  switch (id) {
    case 'centurion':
      // Smart Facility & 700+ Camera VMS: CCTV silhouette + radar pulse rings
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`${className} exp-icon exp-icon--centurion`}
        >
          <path
            className="exp-radar-ring"
            d="M16.5 14.5a5 5 0 0 1 0 5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            className="exp-radar-ring exp-radar-ring--outer"
            d="M19 12.2a8.2 8.2 0 0 1 0 9.6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M3.5 9.2 13 5.5l2.6 6.4-9.5 3.7a1.3 1.3 0 0 1-1.7-.7L3 11a1.3 1.3 0 0 1 .5-1.8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 15.6V19H11"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            className="exp-live-dot"
            cx="13.4"
            cy="9.2"
            r="1.35"
            fill="var(--emerald)"
          />
        </svg>
      );

    case 'growthops':
      // FinTech & FX Option Reporting: animated bars + sweeping valuation line
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`${className} exp-icon exp-icon--growthops`}
        >
          <path
            d="M3.5 20h17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <rect
            className="exp-bar exp-bar--1"
            x="5"
            y="12.5"
            width="2.6"
            height="5.5"
            rx="0.8"
            fill="currentColor"
            opacity="0.72"
          />
          <rect
            className="exp-bar exp-bar--2"
            x="10.7"
            y="9.5"
            width="2.6"
            height="8.5"
            rx="0.8"
            fill="currentColor"
            opacity="0.88"
          />
          <rect
            className="exp-bar exp-bar--3"
            x="16.4"
            y="6.8"
            width="2.6"
            height="11.2"
            rx="0.8"
            fill="currentColor"
          />
          <path
            className="exp-trend-line"
            d="M4.8 11.2 10.6 7.4l3.5 2 5.4-4.6"
            stroke="var(--emerald)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'asl':
      // Licensing CMS & Blazor Workflows: connected nodes + traveling pulse
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`${className} exp-icon exp-icon--asl`}
        >
          <path
            d="M7 7.5h10M7 7.5v9l5 2.5 5-2.5v-9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
          <path
            className="exp-workflow-pulse"
            d="M7 7.5h10v9l-5 2.5-5-2.5v-9Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            className="exp-node exp-node--1"
            cx="7"
            cy="7.5"
            r="2"
            fill="var(--surface)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle
            className="exp-node exp-node--2"
            cx="17"
            cy="7.5"
            r="2"
            fill="var(--surface)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle
            className="exp-node exp-node--3"
            cx="12"
            cy="18.8"
            r="2.1"
            fill="var(--surface)"
            stroke="var(--emerald)"
            strokeWidth="1.75"
          />
        </svg>
      );

    case 'mouxidea':
    default:
      // AI Face Recognition & Clean Architecture: viewfinder corners + scanning beam
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`${className} exp-icon exp-icon--mouxidea`}
        >
          <path
            className="exp-bracket"
            d="M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="9.2" cy="10.2" r="1" fill="currentColor" />
          <circle cx="14.8" cy="10.2" r="1" fill="currentColor" />
          <path
            d="M9.2 14.3c.8.8 1.7 1.2 2.8 1.2s2-.4 2.8-1.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            className="exp-scan-line"
            x1="5.5"
            y1="7"
            x2="18.5"
            y2="7"
            stroke="var(--emerald)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
