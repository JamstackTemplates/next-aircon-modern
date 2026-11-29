import { businessStructuredData, jsonLd } from '../lib/structured-data';
import { pageMetadata } from '../lib/metadata';
import { business, serviceArea } from '../content/business';
import { serviceAreas, coverageLabels, showDistrictDetails } from '../content/service-areas';
import { openingHours } from '../content/hours';
import { servicePrice } from '../content/pricing';
import { systems } from '../content/systems';
import { aud, rangeAcross } from '../lib/format';
import { HomeHero, ModeKey, SpecPlate, DuctBranch, WallController } from '../components/home-layout';
import { Action, DuctSteps, DuctStep, SectionHeading, Text } from '../components/sections';
import { ComfortDial, ContourEdge, Streamlines } from '../components/climate-art';
import { CoverageMark, DistrictMap } from '../components/district-map';
import { EmailLink, HoursChip, HoursTable, PhoneLink } from '../components/contact-details';
import { SiteLink } from '../components/site-link';
import { Icon } from '../components/icons';

const heroHeading = "Cool summers.\nWarm winters.\nOne local crew.";
const introduction = "Split-system and ducted reverse-cycle air conditioning, repaired, serviced and installed across Canberra and Queanbeyan.";

export const metadata = pageMetadata('/');

export default function HomePage() {
  const wallCapacity = rangeAcross(systems.filter(system => system.kind === 'wall-split').map(system => system.capacityKw), 'wall split capacity', 1);
  const zonedCapacity = rangeAcross(systems.filter(system => system.kind === 'zoned').map(system => system.capacityKw), 'zoned ducted capacity');
  return <>
    <HomeHero art="Cutaway of a brick house: a wall split cools the living room on a summer afternoon while zoned ceiling ducts warm the bedrooms on a frosty morning"
      coolLabel="Summer · wall split cooling" warmLabel="Winter · ducted heating"
      readouts={showDistrictDetails && <HomeHero.Readouts>
        <HomeHero.Readout value="38 °C" tone="warm">January afternoons we cool against</HomeHero.Readout>
        <HomeHero.Readout value="−5 °C" tone="cool">July mornings we heat through</HomeHero.Readout>
        <HomeHero.Readout value={String(serviceAreas.length)}>Service districts and towns</HomeHero.Readout>
        <HomeHero.Readout value={aud(servicePrice('diagnostic-visit').priceAud)}>Diagnostic visit, inc GST</HomeHero.Readout>
      </HomeHero.Readouts>}>
      <HomeHero.Heading>{heroHeading.trim() || business.name}</HomeHero.Heading>
      <HomeHero.Intro>{introduction}</HomeHero.Intro>
      <HomeHero.Rocker label="What can we help with?">
        <ModeKey href="/repairs/" tone="cool">Repair a system</ModeKey>
        <ModeKey href="/quotes/" tone="warm">Quote a new install</ModeKey>
      </HomeHero.Rocker>
      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2.5 lg:mt-5">
        <SiteLink className="text-link inline-flex items-center gap-1.5 text-sm" href="/service-areas/">
          <Icon name="pin" className="size-4"/>{serviceArea || 'Check our service area'}
        </SiteLink>
        {openingHours.length > 0 && <span className="lg:block"><HoursChip/></span>}
      </div>
    </HomeHero>

    <section className="wrap relative pt-4 pb-10 sm:pt-6 sm:pb-14 lg:pb-17">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
        <SectionHeading kicker="01 · Systems">Split or ducted?</SectionHeading>
        <SiteLink href="/systems/" className="text-link">Compare systems</SiteLink>
      </div>
      <div className="relative grid gap-3 sm:grid-cols-2 sm:gap-7">
        <span className="seam absolute inset-y-0 left-1/2 hidden w-px sm:block" aria-hidden="true"/>
        <SpecPlate kind="wall-split" name="Wall split" spec={`${wallCapacity} kW · one room`}>Direct heating and cooling for bedrooms and living areas.</SpecPlate>
        <SpecPlate kind="zoned" name="Zoned ducted" spec={`${zonedCapacity} kW · whole home`}>Ceiling outlets and separate controls for the rooms you use.</SpecPlate>
      </div>
    </section>

    <section className="relative isolate overflow-hidden bg-surface">
      <ContourEdge fill="var(--surface)" className="h-12 bg-bg sm:h-16"/>
      <Streamlines className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-4/5 w-full opacity-40"/>
      <div className="wrap pt-5 pb-11 sm:pt-7 sm:pb-15 lg:pb-19">
        <div className="mb-6 sm:mb-8"><SectionHeading kicker="02 · Two paths">Two ways in</SectionHeading></div>
        <div className="relative grid gap-3 border-l-8 border-line pl-4 sm:gap-4 sm:pl-7">
          <div className="absolute inset-y-[22%] -left-2 w-2 border-y-2 border-muted bg-surface-2" aria-hidden="true"/>
          <div className="absolute top-1/4 -left-2 w-6 border-t-4 border-cool sm:w-9" aria-hidden="true"/>
          <div className="absolute bottom-1/4 -left-2 w-6 border-t-4 border-warm sm:w-9" aria-hidden="true"/>
          <DuctBranch title="Repair" tone="cool" icon="wrench" action={<SiteLink href="/repairs/" className="text-link">Explore repairs</SiteLink>}>
            <DuctSteps><DuctStep>Tell us the symptom</DuctStep><DuctStep>We suggest a visit</DuctStep><DuctStep>We diagnose and price</DuctStep></DuctSteps>
          </DuctBranch>
          <DuctBranch title="Install quote" tone="warm" icon="clipboard" action={<SiteLink href="/quotes/" className="text-link">Explore install quotes</SiteLink>}>
            <DuctSteps tone="warm"><DuctStep>Tell us about the home</DuctStep><DuctStep>Free measure-up</DuctStep><DuctStep>Written quote</DuctStep><DuctStep>Install and handover</DuctStep></DuctSteps>
          </DuctBranch>
        </div>
      </div>
    </section>

    <section className="relative isolate border-t border-line">
      <div className="blueprint fade-edges absolute inset-0 -z-10" data-decor aria-hidden="true"/>
    <div className={`wrap grid items-center gap-7 py-11 sm:py-15 lg:gap-13 lg:py-19 ${showDistrictDetails ? 'md:grid-cols-[1.42fr_1fr]' : ''}`}>
      <div className="md:order-2">
        <SectionHeading kicker="03 · Coverage">Where we work</SectionHeading>
        <div className="mt-4"><Text>{serviceArea ? `We cover ${serviceArea}.` : 'Ask us if we work in your area.'}</Text></div>
        {showDistrictDetails && <dl className="mt-3 divide-y divide-line text-sm">
          {(Object.keys(coverageLabels) as (keyof typeof coverageLabels)[]).map(coverage => <div key={coverage} className="grid grid-cols-[7.25rem_minmax(0,1fr)] gap-2 py-3">
            <dt className="font-display font-bold"><CoverageMark coverage={coverage}/></dt>
            <dd className="text-muted">{serviceAreas.filter(area => area.coverage === coverage).map(area => area.name).join(', ')}</dd>
          </div>)}
        </dl>}
        <div className="mt-4"><Action href="/service-areas/" icon="pin">{showDistrictDetails ? 'Check your suburb' : 'See service areas'}</Action></div>
      </div>
      {showDistrictDetails && <DistrictMap teaser>Coverage by district · select a district for travel and lead times</DistrictMap>}
    </div>
    </section>

    <section className="stipple relative isolate border-b border-line bg-surface-2">
      <div className="border-y border-line bg-surface py-2" aria-hidden="true"><div className="vent-slats h-5"/></div>
      <div className="wrap py-11 sm:py-15 lg:py-19">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
          <SectionHeading kicker="04 · Pricing">Common jobs, plain prices</SectionHeading>
          <SiteLink href="/repairs/#pricing" className="text-link">See repair pricing</SiteLink>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <WallController code="DIAG" price={servicePrice('diagnostic-visit')}/>
          <WallController code="SPLIT CLEAN" price={servicePrice('split-clean')}/>
          <WallController code="DUCTED SVC" price={servicePrice('ducted-service')}/>
        </div>
        <p className="mt-4 text-sm text-muted">Indicative prices include GST. We quote parts before fitting them.</p>
      </div>
    </section>

    <section className="relative isolate overflow-hidden bg-sky text-center">
      <div className="blueprint fade-edges absolute inset-0 -z-10" data-decor aria-hidden="true"/>
      <div className="hero-glow absolute inset-0 -z-10" data-decor aria-hidden="true"/>
      <ComfortDial className="pointer-events-none absolute top-1/2 -left-24 -z-10 hidden size-96 -translate-y-1/2 opacity-[.16] md:block"/>
      <ComfortDial className="pointer-events-none absolute top-1/2 -right-24 -z-10 hidden size-96 -translate-y-1/2 opacity-[.16] md:block"/>
      <div className="wrap grid justify-items-center gap-4 py-12 sm:py-16">
        <SectionHeading kicker="05 · Contact">Talk to the crew</SectionHeading>
        <EmailLink className="text-link font-display text-[clamp(1.15rem,4vw,2.12rem)] font-extrabold"/>
        <PhoneLink className="text-link font-readout"/>
        <HoursTable/>
        <HoursChip dial/>
        <Action href="/contact/" icon="mail">Send an enquiry</Action>
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}/>
  </>;
}
