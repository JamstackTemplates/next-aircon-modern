import type { ReactNode } from 'react';
import { pageMetadata } from '../../lib/metadata';
import { systems, type Family, type System } from '../../content/systems';
import { rangeAcross, rangeLabel } from '../../lib/format';
import { CeilingPlan, ComfortDial, Isobars } from '../../components/climate-art';
import { CollectionFilter, FilterItem } from '../../components/collection-filter';
import { ModeKey } from '../../components/home-layout';
import { PageHead } from '../../components/page-head';
import { ActionBand, SectionHeading, Text } from '../../components/sections';
import { SystemSpec } from '../../components/system-spec';

export const metadata = pageMetadata('/systems/', 'Systems', 'Compare split systems and ducted reverse-cycle heating and cooling for your Canberra home, with sizing, zones and indicative prices.');

const fitOptions = [
  { id: 'one-room', label: 'One room' }, { id: 'few-rooms', label: 'A few rooms' },
  { id: 'whole-home', label: 'Whole home' }, { id: '', label: 'Show all' },
];

function ComparisonRow({ children, split, ducted }: { children: ReactNode; split: string; ducted: string }) {
  return <tr className="border-t border-line align-top">
    <th scope="row" className="px-2 py-3 text-left font-display text-sm font-bold sm:px-4 sm:text-base">{children}</th>
    <td className="border-l border-line bg-cool-soft px-2 py-3 text-sm sm:px-4 sm:text-base">{split}</td>
    <td className="border-l border-line bg-warm-soft px-2 py-3 text-sm sm:px-4 sm:text-base">{ducted}</td>
  </tr>;
}

function familySpecs(family: Family, entries: readonly System[]) {
  return {
    days: rangeAcross(entries.map(system => system.installDays), `${family} install days`),
    noise: rangeAcross(entries.map(system => [system.indoorNoiseDb, system.indoorNoiseDb]), `${family} indoor noise`),
  };
}

export default function SystemsPage() {
  const split = systems.filter(system => system.family === 'split');
  const ducted = systems.filter(system => system.family === 'ducted');
  const splitSpecs = familySpecs('split', split);
  const ductedSpecs = familySpecs('ducted', ducted);
  const mediumZones = ducted.find(system => system.id === 'ducted-zoned-medium')?.zones;
  const largeZones = ducted.find(system => system.id === 'ducted-zoned-large')?.zones;
  return <>
    <PageHead art={<ComfortDial className="w-full max-w-40"/>}>
      <PageHead.Title>Split-system or ducted?</PageHead.Title>
      <PageHead.Intro>Start with the rooms you want to heat and cool. Then compare the equipment, installation and typical starting prices.</PageHead.Intro>
    </PageHead>

    <section className="wrap py-9 sm:py-13">
      <h2 className="mb-4 font-display text-lg font-bold">What do you want to cover?</h2>
      <CollectionFilter label="Filter systems by coverage" options={fitOptions} records={systems.map(({ id, fit }) => ({ id, categories: [fit] }))}>
        <FilterItem categories={split.map(system => system.fit)}>
          <section className="mb-10">
            <SectionHeading>Split systems</SectionHeading>
            <div className="my-3"><Text>One indoor head for a single room, or several heads sharing an outdoor unit. From prices include a standard install and GST.</Text></div>
            <div className="divide-y divide-line rounded-ui border border-line border-t-cool bg-surface">
              {split.map(system => <FilterItem key={system.id} categories={[system.fit]}><SystemSpec system={system}/></FilterItem>)}
            </div>
          </section>
        </FilterItem>
        <FilterItem categories={ducted.map(system => system.fit)}>
          <section className="grille rounded-ui border border-line border-t-warm bg-surface-2 px-3 py-6 sm:px-6 lg:px-8">
            <SectionHeading>Ducted systems</SectionHeading>
            <div className="mt-3"><Text>Concealed ducts feed ceiling grilles. Separate zones let you direct heating and cooling where you need it.</Text></div>
            <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-7">
              <CeilingPlan>
                Example ceiling plan with five zones.
                {mediumZones && <> Medium zoned systems suit {rangeLabel(mediumZones)} zones.</>}
                {largeZones && <> Large zoned systems suit {rangeLabel(largeZones)} zones.</>}
              </CeilingPlan>
              <div className="grid content-center gap-3 border-l border-warm/60 pl-3 md:pl-4">
                {ducted.map(system => <FilterItem key={system.id} categories={[system.fit]} className="relative before:absolute before:top-1/2 before:-left-4 before:w-4 before:border-t before:border-warm/60"><SystemSpec system={system}/></FilterItem>)}
              </div>
            </div>
          </section>
        </FilterItem>
      </CollectionFilter>
    </section>

    <section className="wrap pb-10 sm:pb-14">
      <div className="mb-5"><SectionHeading>Split vs ducted</SectionHeading></div>
      <table className="w-full table-fixed border border-line bg-surface">
        <thead><tr className="font-display text-base">
          <th scope="col" className="w-[29%] px-2 py-3 text-left sm:px-4">Feature</th>
          <th scope="col" className="border-l border-line bg-cool-soft px-2 py-3 text-left sm:px-4">Split system</th>
          <th scope="col" className="border-l border-line bg-warm-soft px-2 py-3 text-left sm:px-4">Ducted</th>
        </tr></thead>
        <tbody>
          <ComparisonRow split="Visible wall head or floor console" ducted="Small ceiling outlets and a return-air grille">Look in the room</ComparisonRow>
          <ComparisonRow split="One room per head" ducted="A few rooms to a whole home">Rooms served</ComparisonRow>
          <ComparisonRow split="Control each indoor head" ducted="Control groups of rooms from one controller">Zoning</ComparisonRow>
          <ComparisonRow split="Wall penetrations and a pipe run" ducted="Ceiling cutouts, roof access and duct runs">Install disruption</ComparisonRow>
          <ComparisonRow split={`Usually ${splitSpecs.days} days`} ducted={`Usually ${ductedSpecs.days} days`}>Typical install time</ComparisonRow>
          <ComparisonRow split={`${splitSpecs.noise} dB at the quietest fan speed`} ducted={`${ductedSpecs.noise} dB at the quietest fan speed`}>Indoor noise</ComparisonRow>
          <ComparisonRow split="Individual rooms, apartments and additions" ducted="Multiple rooms where ceiling space allows">Where it suits best</ComparisonRow>
        </tbody>
      </table>
    </section>

    <section className="stipple relative isolate overflow-hidden border-y border-line bg-surface-2">
      <Isobars className="absolute inset-x-0 bottom-0 -z-10 h-2/3 w-full opacity-55"/>
      <div className="wrap grid items-center gap-6 py-8 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-10 sm:py-11">
        <figure className="flex items-center gap-4 sm:flex-col">
          <ComfortDial className="w-25 sm:w-32" reading="21.0°"/>
          <figcaption className="lcd px-2.5 py-1.5 text-sm">−5° outside · 21° inside</figcaption>
        </figure>
        <div>
          <SectionHeading>Reverse cycle heats too</SectionHeading>
          <div className="mt-3"><Text>One system can heat on a −5 °C Canberra morning and cool on a 38 °C afternoon. Heating output drops in deep frost, so we allow for cold-weather performance when we size the system.</Text></div>
        </div>
      </div>
    </section>

    <section className="wrap grid items-center gap-5 py-10 sm:grid-cols-[.8fr_1fr] sm:py-14">
      <div className="lcd px-4 py-3 text-center text-[clamp(1.8rem,4vw,3.3rem)] font-semibold">≈0.15 kW / m²</div>
      <div>
        <h2 className="text-xl font-bold">Sizing rule of thumb</h2>
        <Text>Use this as a starting point for living areas with standard ceilings. The measure-up accounts for insulation, sun, ceiling height and layout.</Text>
      </div>
    </section>
    <ActionBand><h2 className="text-xl font-bold">Find the right fit for your home</h2><ModeKey href="/quotes/" tone="warm">Quote a new install</ModeKey></ActionBand>
  </>;
}
