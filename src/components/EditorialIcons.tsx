import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function PlaybookXOsIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Top-left X */}
      <path d="M9 10L14 15M14 10L9 15" />
      {/* Bottom-left O */}
      <circle cx="11.5" cy="27.5" r="3.2" />
      {/* Top-right O */}
      <circle cx="28.5" cy="12" r="3.2" />
      {/* Play route curved arrow */}
      <path d="M16.5 26C21.5 25.5 26.5 22.5 28.5 18" />
      <path d="M25.5 18.8L28.8 17.5L29.6 20.9" />
    </svg>
  );
}

export function HeadlineScrollIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Editorial broadsheet front page */}
      <rect x="8" y="9" width="19" height="22" rx="2" />
      <path d="M27 14H31C31.55 14 32 14.45 32 15V28C32 29.65 30.65 31 29 31H26.5" />
      <rect x="12" y="13.5" width="11" height="5" rx="0.8" />
      <path d="M12 22.5H23" />
      <path d="M12 26H19.5" />
    </svg>
  );
}

export function ClaritySparkIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Primary four-point editorial spark */}
      <path d="M18 9C18.5 14.5 20.5 16.5 26 17C20.5 17.5 18.5 19.5 18 25C17.5 19.5 15.5 17.5 10 17C15.5 16.5 17.5 14.5 18 9Z" />
      {/* Secondary small spark */}
      <path d="M28.5 22C28.8 24.5 29.8 25.5 32.3 25.8C29.8 26.1 28.8 27.1 28.5 29.6C28.2 27.1 27.2 26.1 24.7 25.8C27.2 25.5 28.2 24.5 28.5 22Z" />
      {/* Subtle pinpoint */}
      <circle cx="12.5" cy="28" r="1" />
    </svg>
  );
}

export function FootballStitchIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Tilted football */}
      <g transform="rotate(-32 20 20)">
        <ellipse cx="20" cy="20" rx="13.5" ry="7.8" />
        <path d="M10.5 14.5C12.2 18.1 12.2 21.9 10.5 25.5" />
        <path d="M29.5 14.5C27.8 18.1 27.8 21.9 29.5 25.5" />
        <path d="M15 20H25" />
        <path d="M17 18V22" />
        <path d="M20 18V22" />
        <path d="M23 18V22" />
      </g>
    </svg>
  );
}

export function HelmetLineIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M10 21C10 13.8 15.2 9 21.5 9C27.5 9 31.5 13 31.5 18.5C31.5 21 30.8 23.2 29.5 25H23.5L21 29H13.5C11.3 26.8 10 24.1 10 21Z" />
      <path d="M24 25H32.5" />
      <path d="M28 21.5H32.5" />
      <circle cx="17" cy="21" r="1.4" />
    </svg>
  );
}

export function GoalpostLineIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 9V22H28V9" />
      <path d="M20 22V31" />
      <path d="M15.5 31H24.5" />
    </svg>
  );
}

export function CalendarLineIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="8.5" y="11" width="23" height="20" rx="2.5" />
      <path d="M8.5 17H31.5" />
      <path d="M14.5 8.5V13" />
      <path d="M25.5 8.5V13" />
      <circle cx="15" cy="22.5" r="1.1" />
      <circle cx="20" cy="22.5" r="1.1" />
      <circle cx="25" cy="22.5" r="1.1" />
    </svg>
  );
}
