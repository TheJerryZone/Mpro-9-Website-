import React from "react";

type IconProps = { className?: string };

export const IconArrow = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`flip ${className}`} aria-hidden="true">
    <path d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5" />
  </svg>
);

export const IconCheck = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4.5 10.5 8 14l7.5-8" />
  </svg>
);

export const IconCpu = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="5" y="5" width="10" height="10" rx="2" />
    <path d="M8 2v3M12 2v3M8 15v3M12 15v3M2 8h3M2 12h3M15 8h3M15 12h3" />
  </svg>
);

export const IconTruck = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M2 5h10v8H2zM12 8h4l2 2.5V13h-6z" />
    <circle cx="5.5" cy="14.5" r="1.5" />
    <circle cx="15" cy="14.5" r="1.5" />
  </svg>
);

export const IconScale = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M10 3v14M5 17h10M4 7h12M6 7l-2.5 4.5a2.5 2.5 0 0 0 5 0L6 7Zm8 0-2.5 4.5a2.5 2.5 0 0 0 5 0L14 7Z" />
  </svg>
);

export const IconLeaf = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 4C9.5 4 4 8.5 4 15c0 0 1 1 2 1 6.5 0 10-5 10-12Z" />
    <path d="M4 16c3-3 6-5.5 9-7" />
  </svg>
);

export const IconRadar = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="10" cy="10" r="7" />
    <circle cx="10" cy="10" r="3.5" />
    <path d="M10 10l5-5" />
  </svg>
);

export const IconChart = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 16h14M5 12l3.5-3.5 3 2.5L16 5.5" />
  </svg>
);

export const IconPin = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M10 17s5-4.5 5-8.5a5 5 0 0 0-10 0C5 12.5 10 17 10 17Z" />
    <circle cx="10" cy="8.5" r="1.5" />
  </svg>
);

export const IconTerminal = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2.5" y="4" width="15" height="12" rx="2.5" />
    <path d="m6.5 8 2.5 2-2.5 2M10.5 12h3" />
  </svg>
);
