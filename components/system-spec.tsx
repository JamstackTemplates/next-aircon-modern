import type { System } from '../content/systems';
import { aud, rangeLabel } from '../lib/format';
import { SystemDiagram } from './climate-art';

function Spec({ label, children }: { label: string; children: string }) {
  return <div>
    <dt className="whitespace-nowrap text-xs text-muted">{label}</dt>
    <dd className="mt-0.5 font-readout text-[.965rem] font-semibold tabular-nums">{children}</dd>
  </div>;
}

export function SystemSpec({ system }: { system: System }) {
  const { id, kind, name, availability, summary, considerations, capacityKw, suitsAreaM2, indoorNoiseDb, installDays, fromPriceAud, zones } = system;
  const split = system.family === 'split';
  return <article id={id} className={`system-spec grid scroll-mt-7 gap-x-4 gap-y-2 px-3 py-4 sm:px-4 ${split
    ? 'sm:grid-cols-[6rem_minmax(0,1fr)] lg:grid-cols-[7.5rem_minmax(0,1fr)_minmax(27rem,1.2fr)] lg:items-center'
    : 'relative rounded-ui border border-line bg-surface sm:grid-cols-[5.5rem_minmax(0,1fr)]'}`}>
    <SystemDiagram kind={kind} className="w-25 sm:row-span-2 lg:row-span-1"/>
    <div>
      <h3 className="inline text-lg leading-tight font-bold tracking-tight sm:text-xl">{name}</h3>
      <span className={`ml-2 inline-block rounded-xs border px-1.5 font-readout text-[.69rem] font-semibold uppercase ${availability === 'available' ? 'border-line text-muted' : 'border-warm-ink bg-warm-soft text-warm-ink'}`}>{availability}</span>
      <p className="mt-1 text-sm text-muted">{summary} {considerations}</p>
    </div>
    <dl className={`grid grid-cols-3 gap-x-2 gap-y-1.5 ${split ? 'sm:grid-cols-5' : 'col-span-full sm:gap-x-4 xl:grid-cols-6'}`}>
      <Spec label="Capacity">{`${rangeLabel(capacityKw)} kW`}</Spec>
      <Spec label="Area">{`${rangeLabel(suitsAreaM2)} m²`}</Spec>
      <Spec label="Indoor noise">{`${indoorNoiseDb} dB`}</Spec>
      <Spec label="Install days">{rangeLabel(installDays)}</Spec>
      {zones && <Spec label="Zones">{rangeLabel(zones)}</Spec>}
      <div className="text-warm-ink"><Spec label="From (AUD)">{aud(fromPriceAud)}</Spec></div>
    </dl>
  </article>;
}
