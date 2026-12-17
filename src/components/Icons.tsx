import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function BaseSvg({ size = 20, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function BookPathIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5v-13Z" />
      <path d="M20 5.5C20 4.7 19.3 4 18.5 4H13v16h5.5c.8 0 1.5-.7 1.5-1.5v-13Z" />
    </BaseSvg>
  );
}

export function RepeatCycleIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M17 3l4 4-4 4" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <path d="M7 21l-4-4 4-4" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </BaseSvg>
  );
}

export function NotebookIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <rect x="5" y="3" width="15" height="18" rx="1" />
      <path d="M9 7h7M9 11h7M9 15h4" />
      <path d="M3 7h2M3 12h2M3 17h2" />
    </BaseSvg>
  );
}

export function SpeakerIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M11 5L6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
    </BaseSvg>
  );
}

export function CheckMarkIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </BaseSvg>
  );
}

export function CloseMarkIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </BaseSvg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </BaseSvg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </BaseSvg>
  );
}

export function CollapseRailIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M9 4v16" />
    </BaseSvg>
  );
}

export function VolarisMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="32" height="32" rx="8" fill="var(--brand)" />
      <path
        d="M9.5 10.5L16 23.5L22.5 10.5"
        stroke="var(--brand-on)"
        strokeWidth="2.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M14.5 7.2L19 5.3" stroke="var(--gold)" strokeWidth="2.3" strokeLinecap="square" />
    </svg>
  );
}

export function HeartIcon({ filled = true, size = 20 }: { filled?: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8 3.6 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.4 0 5.4 3.5 4.2 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z" />
    </svg>
  );
}

export function MicIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3M8 21h8" />
    </BaseSvg>
  );
}

export function BookmarkIcon({ filled = false, size = 20 }: { filled?: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z" />
    </svg>
  );
}

export function PlayTriangleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="7 5 19 12 7 19 7 5" />
    </svg>
  );
}

export function AlertTriangleIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.3 3.9 2.7 17.2A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

export function CircleCheckIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 12.5 11 15l4.8-5.5" />
    </svg>
  );
}

export function CircleXIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="m9 9 6 6m0-6-6 6" />
    </svg>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <BaseSvg {...props}>
      <path d="M4 7h16M4 17h16" />
      <circle cx="9" cy="7" r="2" fill="currentColor" />
      <circle cx="15" cy="17" r="2" fill="currentColor" />
    </BaseSvg>
  );
}
