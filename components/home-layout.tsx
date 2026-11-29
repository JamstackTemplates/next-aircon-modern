import type { CSSProperties, ReactNode } from 'react';
import type { SystemKind } from '../content/system-kinds';
import type { ServicePrice } from '../content/pricing';
import { aud } from '../lib/format';
import { asset } from '../lib/paths';
import { ComfortDial, ContourEdge, SystemDiagram } from './climate-art';
import { Icon, type IconName } from './icons';
import { SiteLink } from './site-link';

// The home hero art is one illustration in two lighting states: a summer/winter isometric cutaway of a
// brick house by day (public/hero-light.webp) and the same scene at night (public/hero-dark.webp).
// `.hero-art` in app/tailwind.input.css picks the pair by theme, so only the active one downloads.
// Its flat backdrop matches the `sky` token, letting the picture dissolve into the section.
function Frame({ children, art, coolLabel, warmLabel, readouts }: {
  children: ReactNode; art: string; coolLabel: string; warmLabel: string; readouts: ReactNode;
}) {
  const style = {
    '--hero-light': `url("${asset('/hero-light.webp')}")`,
    '--hero-dark': `url("${asset('/hero-dark.webp')}")`,
  } as CSSProperties;
  return <section className="home-hero relative isolate overflow-hidden bg-sky">
    <div className="blueprint fade-edges absolute inset-0 -z-10 opacity-70" data-decor aria-hidden="true"/>
    <div className="hero-glow absolute inset-0 -z-10" data-decor aria-hidden="true"/>
    <div className="wrap grid grid-cols-1 lg:grid-cols-12 lg:items-center lg:pt-6">
      <div className="relative z-10 row-start-2 pt-2 pb-8 lg:col-span-5 lg:row-start-1 lg:py-14 lg:pr-2">{children}</div>
      <figure className="relative row-start-1 -mx-5 sm:mx-0 lg:col-span-7 lg:col-start-6 lg:-mr-[max(0rem,calc((100vw-82rem)/2-1rem))]">
        <div className="hero-art aspect-[75/56] w-full" style={style} role="img" aria-label={art}/>
        <figcaption className="pointer-events-none absolute inset-x-[4%] top-[3%] flex justify-between gap-2 font-readout text-[.62rem] font-semibold tracking-[.1em] uppercase sm:text-xs" aria-hidden="true">
          <span className="rounded-ui border border-cool/40 bg-sky/85 px-2 py-1 text-cool backdrop-blur-sm sm:px-2.5">{coolLabel}</span>
          <span className="rounded-ui border border-warm/40 bg-sky/85 px-2 py-1 text-warm-ink backdrop-blur-sm sm:px-2.5">{warmLabel}</span>
        </figcaption>
        <ComfortDial className="absolute bottom-[2%] left-3 size-[clamp(4.75rem,17vw,7.5rem)] drop-shadow-[0_10px_18px_rgb(14_26_38/.18)] lg:bottom-[6%] lg:-left-6 lg:size-[clamp(8rem,11vw,10.5rem)]"/>
      </figure>
    </div>
    {readouts && <div className="wrap relative z-10 pb-3 lg:-mt-4">{readouts}</div>}
    <ContourEdge fill="var(--bg)" className="h-12 sm:h-16 lg:h-20"/>
  </section>;
}

/** A strip of thermostat-style readouts under the hero: a big figure and a short caption each. */
function Readouts({ children }: { children: ReactNode }) {
  return <dl className="grid grid-cols-2 overflow-hidden rounded-ui border border-line bg-surface/80 shadow-[0_3px_0_var(--line)] backdrop-blur-sm md:grid-cols-4">{children}</dl>;
}

function Readout({ value, tone = 'ink', children }: { value: string; tone?: 'cool' | 'warm' | 'ink'; children: ReactNode }) {
  return <div className="flex flex-col-reverse gap-0.5 border-line px-3.5 py-3 not-last:border-r max-md:nth-2:border-r-0 max-md:nth-[-n+2]:border-b sm:px-5 sm:py-4">
    <dt className="text-xs leading-snug text-muted sm:text-sm">{children}</dt>
    <dd className={`font-readout text-[clamp(1.35rem,3vw,2rem)] leading-none font-semibold tracking-tight ${tone === 'cool' ? 'text-cool' : tone === 'warm' ? 'text-warm-ink' : 'text-ink'}`}>{value}</dd>
  </div>;
}

function Heading({ children }: { children: string }) {
  const lines = children.split(/\r\n?|\n/).map(line => line.trim()).filter(Boolean);
  return <h1 className="font-display wrap-anywhere text-[clamp(2.4rem,11vw,4.6rem)] leading-[.94] font-extrabold tracking-[-.066em] lg:text-[clamp(3.5rem,5.3vw,5.1rem)]">
    {lines.map((line, i) => <span key={i} className={i > 0 && i === lines.length - 1 ? 'block text-warm-ink lg:text-[.82em]' : 'block'}>
      {line}{' '}
    </span>)}
  </h1>;
}

function Intro({ children }: { children: ReactNode }) {
  return <p className="mt-3 max-w-[36rem] text-[1.02rem] leading-snug whitespace-pre-line text-muted lg:mt-6 lg:text-lg xl:text-xl">{children}</p>;
}

function Rocker({ children, label }: { children: ReactNode; label: string }) {
  return <div role="group" aria-label={label} className="rocker mt-5 grid max-w-xl gap-1.5 rounded-ui border border-line bg-surface p-1.5 shadow-[0_4px_0_var(--line)] sm:grid-cols-2 lg:mt-7">{children}</div>;
}

export function ModeKey({ href, tone, children }: { href: string; tone: 'cool' | 'warm'; children: ReactNode }) {
  const cool = tone === 'cool';
  return <SiteLink href={href} className={`inline-flex min-h-11 items-center justify-between gap-2 rounded-ui border px-3.5 py-2 font-display font-bold leading-tight shadow-sm lg:min-h-13 ${cool
    ? 'border-primary bg-primary text-white hover:bg-primary-hover'
    : 'border-line bg-warm-soft text-ink hover:border-warm-ink'}`}>
    <span className="inline-flex items-center gap-2"><Icon name={cool ? 'snow' : 'flame'} className={`size-5 ${cool ? '' : 'text-warm-ink'}`}/>{children}</span>
    <Icon name="arrow" className={`size-4 ${cool ? '' : 'text-warm-ink'}`}/>
  </SiteLink>;
}

export const HomeHero = Object.assign(Frame, { Heading, Intro, Rocker, Readouts, Readout });

export function SpecPlate({ kind, name, spec, children }: {
  kind: SystemKind; name: string; spec: string; children: ReactNode;
}) {
  const split = kind === 'wall-split';
  return <SiteLink href="/systems/" className={`group grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3 rounded-ui border border-line bg-surface p-3 hover:border-accent-ink hover:no-underline sm:grid-cols-[5.75rem_minmax(0,1fr)] lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:gap-6 lg:p-5 ${split ? 'border-t-cool' : 'border-t-warm'}`}>
    <div className={`stipple rounded-ui border border-line p-0.5 ${split ? 'bg-cool-soft' : 'bg-warm-soft'}`}>
      <SystemDiagram kind={kind} className="w-full"/>
    </div>
    <div>
      <h3 className="font-display text-xl font-extrabold tracking-tight group-hover:underline lg:text-[1.7rem]">{name}</h3>
      <p className="font-readout text-[.79rem] font-semibold text-muted lg:text-sm">{spec}</p>
      <p className="mt-2 text-sm text-muted lg:text-base">{children}</p>
    </div>
  </SiteLink>;
}

export function DuctBranch({ title, icon, tone, children, action }: {
  title: string; icon: IconName; tone: 'cool' | 'warm'; children: ReactNode; action: ReactNode;
}) {
  return <div className={`relative grid gap-4 rounded-ui border border-line px-4 py-5 sm:px-6 lg:grid-cols-[8rem_minmax(0,1fr)_auto] lg:items-center ${tone === 'cool' ? 'bg-cool-soft' : 'bg-warm-soft'}`}>
    <h3 className="flex items-center gap-2 font-display text-lg leading-tight font-bold"><Icon name={icon}/>{title}</h3>
    {children}
    <div className="lg:ml-2">{action}</div>
  </div>;
}

export function WallController({ price, code }: { price: ServicePrice; code: string }) {
  return <div className="rounded-ui border border-line bg-surface p-3 shadow-[0_3px_0_var(--line)] sm:p-4">
    <div className="lcd flex min-h-16 flex-wrap items-center justify-between gap-x-2 px-3 py-2.5 lg:px-4">
      <span className="text-xs font-semibold tracking-[.09em] sm:text-sm">{code}</span>
      <span className="whitespace-nowrap text-sm font-medium"><span className="sr-only">From </span><span aria-hidden="true">from </span><b className="align-middle text-2xl font-semibold tracking-tight sm:text-3xl">{aud(price.priceAud)}</b></span>
    </div>
    <p className="mt-2.5 text-sm text-muted"><span className="font-semibold text-ink">{price.label}</span> · {price.note}</p>
  </div>;
}
