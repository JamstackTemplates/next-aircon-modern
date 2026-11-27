import type { ReactNode } from 'react';
import { ContourEdge, Isobars } from './climate-art';

function Head({ children, art }: { children: ReactNode; art: ReactNode }) {
  return <header className="relative isolate overflow-hidden bg-sky">
    <div className="blueprint fade-edges absolute inset-0 -z-10" data-decor aria-hidden="true"/>
    <div className="hero-glow absolute inset-0 -z-10 opacity-80" data-decor aria-hidden="true"/>
    <Isobars className="pointer-events-none absolute -right-[8%] bottom-10 -z-10 h-3/5 w-[60%] opacity-45"/>
    <div className="wrap grid min-h-49 grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-2 pt-9 pb-4 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,30%)] sm:gap-8 sm:pt-14 sm:pb-6">
      <div>{children}</div>
      <div className="relative flex min-h-full items-center justify-center pl-2 sm:pl-8">
        <div className="seam absolute inset-y-0 left-0 w-px" aria-hidden="true"/>
        {art}
      </div>
    </div>
    <ContourEdge fill="var(--bg)" flip className="h-10 sm:h-14"/>
  </header>;
}

function Title({ children }: { children: ReactNode }) {
  return <h1 className="max-w-5xl text-[clamp(2.35rem,5.7vw,5.25rem)] leading-[.98] font-extrabold tracking-[-.062em]">{children}</h1>;
}

function Intro({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{children}</p>;
}

export const PageHead = Object.assign(Head, { Title, Intro });
