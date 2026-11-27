import type { ReactNode } from 'react';

const icons = {
  snow: <path d="M12 2v20M3.34 7l17.32 10m0-10L3.34 17M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-1-1-5m14 8-5 1 1 5M17 5l-1 5 5 1M7 19l1-5-5-1"/>,
  flame: <path d="M13 2c2 6-2.5 7-1 10 1-1 2-2 4-3 3 3 4 5 3 8-1 3-4 5-7 5a7 7 0 0 1-7-7c0-3 2-6 4-8 0 3 1 4 2 4 1-2 3-5 2-9Z"/>,
  drop: <path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Zm-4 13a4 4 0 0 0 4 4"/>,
  wrench: <path d="M21 5l-4 4-2-2 4-4a6 6 0 0 0-8 7l-8 8a2.1 2.1 0 0 0 3 3l8-8a6 6 0 0 0 7-8Z"/>,
  fan: <><circle cx="12" cy="12" r="2"/><path d="M11 10c-5-1-4-8 1-8s6 7 1 8m1 2c3-3 9 0 7 5s-9 3-9-3m-2 0c0 5-6 8-8 3s3-9 8-5"/></>,
  gauge: <path d="M3 18a10 10 0 1 1 18 0H3Zm9-3 5-5M5 13l2 1m5-8v2m7 5-2 1"/>,
  zones: <path d="M3 3h18v18H3zm0 9h18m-9-9v18"/>,
  clipboard: <path d="M9 4H5v18h14V4h-4M9 2h6v5H9zm-1 10 2 2 5-5m-7 9h8"/>,
  pin: <><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
  phone: <path d="M5 3h4l2 5-3 2a13 13 0 0 0 6 6l2-3 5 2v4c0 2-2 2-3 2A19 19 0 0 1 3 6c0-1 0-3 2-3Z"/>,
  mail: <path d="M3 5h18v14H3zm0 1 9 7 9-7"/>,
  copy: <path d="M8 8h13v13H8zM16 5V3H3v13h2"/>,
  arrow: <path d="M3 12h17m-7-7 7 7-7 7"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={className + ' shrink-0'} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}
