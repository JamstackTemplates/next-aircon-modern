import type { ReactNode } from 'react';
import { Icon, type IconName } from './icons';
import { SiteLink } from './site-link';

/** Section title; the optional kicker is a short readout-style label shown above it. */
export function SectionHeading({ children, kicker }: { children: ReactNode; kicker?: string }) {
  const heading = <h2 className="text-[clamp(1.9rem,3.9vw,3.35rem)] leading-[1.04] font-extrabold tracking-[-.055em]">{children}</h2>;
  return kicker ? <div><p className="kicker">{kicker}</p>{heading}</div> : heading;
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="max-w-prose text-muted">{children}</p>;
}

export function Action({ children, href, icon, style = 'primary' }: {
  children: ReactNode; href: string; icon?: IconName; style?: 'primary' | 'quiet';
}) {
  return <SiteLink href={href} className={`button ${style === 'quiet' ? 'button-quiet' : ''}`}>
    {icon && <Icon name={icon}/>} {children}
  </SiteLink>;
}

export function ActionBand({ children }: { children: ReactNode }) {
  return <div className="stipple relative isolate overflow-hidden border-b border-line bg-surface-2">
    <div className="thermal-rule h-1" aria-hidden="true"/>
    <div className="vent-slats absolute inset-y-0 right-0 -z-10 w-1/2 opacity-60" data-decor aria-hidden="true"/>
    <div className="wrap flex flex-wrap items-center justify-between gap-5 py-8 sm:py-11">{children}</div>
  </div>;
}

export function DuctSteps({ children, tone = 'cool' }: { children: ReactNode; tone?: 'cool' | 'warm' }) {
  return <ol className={`grid gap-2 border-l-2 pl-3 sm:auto-cols-fr sm:grid-flow-col sm:border-t-2 sm:border-l-0 sm:pl-0 ${tone === 'cool' ? 'border-cool text-cool' : 'border-warm text-warm'}`}>{children}</ol>;
}

export function DuctStep({ children }: { children: ReactNode }) {
  return <li className="duct-step relative min-w-0 pl-2 before:!top-[.45rem] before:!-left-[1.11rem] sm:pt-3 sm:pr-2 sm:pl-0 sm:before:!top-[-.35rem] sm:before:!left-0">
    <div className="font-display text-base font-semibold text-ink">{children}</div>
  </li>;
}
