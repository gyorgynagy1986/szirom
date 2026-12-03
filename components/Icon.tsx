import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  gate: (
    <>
      <path d="M4 20V9l8-5 8 5v11" />
      <path d="M9 20v-7h6v7M4 20h16" />
    </>
  ),
  car: (
    <>
      <path d="M5 16V12l1.8-4.5h10.4L19 12v4" />
      <path d="M3.5 16h17M5 12h14" />
      <circle cx="7.5" cy="16.5" r="1.5" />
      <circle cx="16.5" cy="16.5" r="1.5" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.3a4.2 4.2 0 0 1 6 0" />
      <circle cx="12" cy="19" r="0.6" />
    </>
  ),
  kitchen: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="1" />
      <path d="M5 9h14M8 6.5h1M11.5 6.5h1" />
      <rect x="8" y="12" width="8" height="5" />
    </>
  ),
  bell: (
    <>
      <path d="M5 17a7 7 0 0 1 14 0M3.5 17h17M12 10V8M10.5 8h3" />
      <path d="M4.5 20h15" />
    </>
  ),
  snow: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      <path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
  ),
  photos: (
    <>
      <rect x="3.5" y="6.5" width="14" height="11" rx="1" />
      <path d="M7 4h13.5v10.5M3.5 15l4-4 3.5 3.5 2.5-2.5 4 4" />
      <circle cx="13.5" cy="10" r="1" />
    </>
  ),
  guests: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6.5 18a6 6 0 0 1 11 0" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18v-6h18v6M3 15h18M5 12V7h14v5" />
      <path d="M8 12v-2h3v2M13 12v-2h3v2" />
    </>
  ),
};

export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

export function IconBadge({ name }: { name: string }) {
  return (
    <span className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border border-plum text-plum">
      <Icon name={name} className="h-9 w-9" />
    </span>
  );
}
