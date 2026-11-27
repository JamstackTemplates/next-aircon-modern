import type { ReactNode } from 'react';
import { systems } from '../../content/systems';
import { servicePrice } from '../../content/pricing';
import { aud, rangeLabel } from '../../lib/format';
import { pageMetadata } from '../../lib/metadata';
import { Condenser, GrilleMotif } from '../../components/climate-art';
import { Icon, type IconName } from '../../components/icons';
import { PageHead } from '../../components/page-head';
import { Action, ActionBand, SectionHeading, Text } from '../../components/sections';
import { SiteLink } from '../../components/site-link';

export const metadata = pageMetadata('/quotes/', 'Install quotes', 'See how a reverse-cycle air conditioning quote works, what we check at a measure-up and indicative system prices.');

function Stage({ icon, title, side, children }: { icon: IconName; title: string; side: 'left' | 'right'; children: ReactNode }) {
  return <li className={`relative md:w-1/2 ${side === 'left' ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
    <div className={`absolute top-3 -left-10 grid size-9 place-items-center rounded-full border border-line bg-surface md:size-10 ${side === 'left' ? 'md:-right-5 md:left-auto' : 'md:-left-5'}`}><Icon name={icon}/></div>
    <div className={`rounded-ui border border-line px-4 py-3.5 sm:px-5 ${side === 'left' ? 'bg-cool-soft' : 'bg-warm-soft'}`}>
      <h3 className="text-xl leading-tight font-bold">{title}</h3>
      <p className="mt-1 text-muted">{children}</p>
    </div>
  </li>;
}

function Tick({ children }: { children: ReactNode }) {
  return <li className="flex items-start gap-2"><Icon name="check" className="mt-0.5 size-4 text-accent-ink"/>{children}</li>;
}

export default function QuotesPage() {
  return <>
    <PageHead art={<GrilleMotif className="w-full max-w-58"/>}>
      <PageHead.Title>Quote a new system</PageHead.Title>
      <PageHead.Intro>Tell us which rooms need heating and cooling. We’ll work out what fits your home and put the installation price in writing.</PageHead.Intro>
    </PageHead>

    <section className="wrap py-9 sm:py-13">
      <SectionHeading>From enquiry to handover</SectionHeading>
      <ol className="relative mx-auto mt-6 grid max-w-5xl gap-3 pl-6 md:gap-4 md:pl-0">
        <li aria-hidden="true" className="seam absolute inset-y-0 left-0 w-px md:left-1/2"/>
        <Stage icon="mail" title="Send an enquiry" side="left">Tell us where you live, the rooms you want to cover and what’s already installed.</Stage>
        <Stage icon="gauge" title="Free measure-up" side="right">{servicePrice('measure-up').note} We’ll reply to suggest a time to inspect your home.</Stage>
        <Stage icon="clipboard" title="Written quote" side="left">We set out the equipment, scope and price. Your quote is valid for 30 days.</Stage>
        <Stage icon="wrench" title="Install and handover" side="right">If you accept the quote, we agree on install dates. On handover, we show you how to run the system and care for its filters.</Stage>
      </ol>
    </section>

    <section className="stipple border-y border-line bg-surface-2">
      <div className="wrap grid items-center gap-5 py-9 md:grid-cols-[.68fr_1fr] lg:gap-11 lg:py-13">
        <div>
          <SectionHeading>What we look at on a measure-up</SectionHeading>
          <div className="mt-3"><Text>Airflow, access and the layout of your home all affect what we can fit.</Text></div>
        </div>
        <div className="relative mt-3 rounded-ui border border-line bg-surface p-4 pt-8 sm:p-6 sm:pt-9">
          <div className="absolute -top-4 left-1/2 flex h-9 w-21 -translate-x-1/2 items-center justify-center rounded-ui border border-line bg-bg"><Icon name="clipboard"/></div>
          <ul className="grid gap-3 text-sm font-semibold sm:grid-cols-2 sm:text-base">
            <Tick>Room sizes</Tick><Tick>Ceiling space and roof access</Tick>
            <Tick>Insulation</Tick><Tick>Switchboard capacity</Tick>
            <Tick>Outdoor unit position</Tick><Tick>Condensate drainage</Tick>
          </ul>
        </div>
      </div>
    </section>

    <section className="wrap py-9 sm:py-13">
      <SectionHeading>Indicative installation prices</SectionHeading>
      <div className="mt-3 mb-5"><Text>From prices, inc GST. Your written quote sets the price.</Text></div>
      <div className="rounded-ui border border-line bg-surface p-1.5 sm:p-2.5">
        <table className="lcd w-full table-fixed">
          <thead><tr className="border-b border-current/20 text-left text-[.7rem] font-semibold tracking-wider uppercase sm:text-sm">
            <th scope="col" className="w-[52%] px-2 py-3 sm:px-4">System</th>
            <th scope="col" className="w-[19%] px-1 py-3 sm:px-3">kW</th>
            <th scope="col" className="px-2 py-3 text-right sm:px-4">From (AUD)</th>
          </tr></thead>
          <tbody>{systems.map(system => <tr key={system.id} className="border-b border-current/15 last:border-b-0">
            <th scope="row" className="px-2 py-2.5 text-left text-sm leading-tight font-medium sm:px-4 sm:text-base">
              <SiteLink href={`/systems/#${system.id}`} className="underline">{system.name}</SiteLink>
            </th>
            <td className="px-1 py-2.5 text-xs whitespace-nowrap sm:px-3 sm:text-base">{rangeLabel(system.capacityKw)}</td>
            <td className="px-2 py-2.5 text-right text-sm font-semibold whitespace-nowrap sm:px-4 sm:text-lg">{aud(system.fromPriceAud)}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>

    <section className="wrap grid items-center gap-4 border-t border-line pt-8 pb-10 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
      <Condenser className="w-27 sm:w-full"/>
      <div>
        <SectionHeading>Replacing an old system?</SectionHeading>
        <div className="mt-3 space-y-2">
          <Text>Tell us what’s in place. We can include removing the old system in the quote.</Text>
          <Text>We reuse existing pipework only where it tests sound and suits the new equipment.</Text>
          <Text>Licensed technicians recover refrigerant from the old unit.</Text>
        </div>
      </div>
    </section>
    <ActionBand><Action href="/contact/#install" icon="clipboard">Ask for an install quote</Action></ActionBand>
  </>;
}
