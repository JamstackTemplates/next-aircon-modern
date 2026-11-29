import type { ReactNode } from 'react';
import { electricalSafety, repairSymptoms } from '../../content/repairs';
import { showDistrictDetails } from '../../content/service-areas';
import { servicePrices } from '../../content/pricing';
import { aud } from '../../lib/format';
import { pageMetadata } from '../../lib/metadata';
import { Condenser } from '../../components/climate-art';
import { CollectionFilter, FilterItem } from '../../components/collection-filter';
import { Icon, type IconName } from '../../components/icons';
import { PageHead } from '../../components/page-head';
import { Action, ActionBand, DuctSteps, DuctStep, SectionHeading, Text } from '../../components/sections';
import { SiteLink } from '../../components/site-link';

export const metadata = pageMetadata('/repairs/', 'Repairs', 'Check common air conditioning symptoms, see indicative service pricing and send a repair enquiry.');

function Check({ number, icon, title, children }: { number: string; icon: IconName; title: string; children: ReactNode }) {
  return <li className="flex items-start gap-3 rounded-ui border border-line bg-surface px-3 py-3.5 shadow-[0_2px_0_var(--line)] sm:gap-4 sm:px-4">
    <span className="lcd grid size-9 shrink-0 place-items-center text-sm font-semibold sm:size-11" aria-hidden="true">{number}</span>
    <div><h3 className="text-lg leading-tight font-bold">{title}</h3><p className="mt-0.5 text-sm text-muted sm:text-base">{children}</p></div>
    <Icon name={icon} className="mt-1 ml-auto hidden size-5 text-muted sm:block"/>
  </li>;
}

const familyOptions = [{ id: 'split', label: 'Split' }, { id: 'ducted', label: 'Ducted' }, { id: '', label: 'All' }];

export default function RepairsPage() {
  return <>
    <PageHead art={<Condenser className="w-full max-w-50"/>}>
      <PageHead.Title>Something not right?</PageHead.Title>
      <PageHead.Intro>Try three simple checks, then tell us what your system is doing.</PageHead.Intro>
    </PageHead>

    <section className="wrap grid items-start gap-5 py-9 md:grid-cols-[.48fr_1fr] lg:gap-11 lg:py-13">
      <div><SectionHeading>Before you send it</SectionHeading></div>
      <div>
        <ol className="grid gap-2.5">
          <Check number="01" icon="snow" title="Remote batteries and mode">Try fresh batteries in the remote. Check you’ve selected Cool or Heat and set a temperature that calls for it.</Check>
          <Check number="02" icon="gauge" title="Dedicated circuit breaker">If the switchboard is dry and safe to approach, look to see whether the labelled air conditioning breaker has tripped. Leave a tripped breaker off and mention it in your enquiry.</Check>
          <Check number="03" icon="fan" title="Return-air or head filter">With the unit off, check the accessible filter and clean it as the owner’s manual directs.</Check>
        </ol>
        <p className="mt-4 rounded-ui border border-warm-ink bg-warm-soft px-4 py-3 font-semibold text-warm-ink">{electricalSafety}</p>
      </div>
    </section>

    <section className="stipple border-y border-line bg-surface-2 py-9 sm:py-13">
      <div className="wrap">
        <SectionHeading>Symptom finder</SectionHeading>
        <div className="mt-3 mb-5"><Text>Select the closest symptom to see possible causes and a safe first step.</Text></div>
        <CollectionFilter label="Filter symptoms by system family" options={familyOptions}
          records={repairSymptoms.map(({ id, families }) => ({ id, categories: families }))}>
          <div className="divide-y divide-line rounded-ui border border-line bg-surface">
            {repairSymptoms.map(entry => <FilterItem key={entry.id} categories={entry.families}>
              <details id={entry.id} className="symptom">
                <summary className="grid min-h-14 list-none grid-cols-[5.25rem_minmax(0,1fr)_1rem] items-center gap-2.5 px-3 py-2.5 sm:grid-cols-[6.25rem_minmax(0,1fr)_1.5rem] sm:px-5">
                  <span className="lcd px-2 py-1 text-center text-xs font-semibold sm:text-sm">{entry.code}</span>
                  <span className="font-display leading-tight font-bold">{entry.priority === 'prompt' &&
                    <span className="mr-1.5 inline-block size-2 rounded-full bg-warm-ink align-middle"><span className="sr-only">Prompt attention: </span></span>}
                    {entry.symptom}</span>
                  <Icon name="chevron" className="symptom-expand size-4 text-muted"/>
                </summary>
                <div className="border-t border-line px-4 py-3 sm:pl-32">
                  <p className="text-muted"><strong className="text-ink">Possible causes</strong> · {entry.likelyCauses.join(' · ')}</p>
                  <p className={`mt-2 ${entry.id === 'bad-smell' ? 'font-semibold text-warm-ink' : 'text-muted'}`}>{entry.checkFirst}</p>
                </div>
              </details>
            </FilterItem>)}
          </div>
        </CollectionFilter>
      </div>
    </section>

    <section id="pricing" className="wrap grid gap-5 py-9 md:grid-cols-[.72fr_1fr] lg:gap-11 lg:py-13">
      <div>
        <SectionHeading>Repair pricing</SectionHeading>
        <div className="mt-3 space-y-2">
          <Text>Indicative prices include GST.{showDistrictDetails && <> A <SiteLink className="text-link" href="/service-areas/#districts">travel surcharge</SiteLink> applies beyond the core zone.</>}</Text>
          <Text>Parts are quoted before they’re fitted.</Text>
        </div>
      </div>
      <dl className="relative divide-y divide-dashed divide-line border border-line border-t-4 border-t-primary bg-surface px-4 sm:px-6">
        {servicePrices.filter(entry => entry.id !== 'measure-up').map(entry => <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3" key={entry.id}>
          <dt className="font-display font-bold">{entry.label}{entry.note && <span className="mt-1 block font-sans text-sm font-normal text-muted">{entry.note}</span>}</dt>
          <dd className="text-right font-readout"><span className="text-lg font-semibold">{aud(entry.priceAud)}</span><span className="block text-xs text-muted">{entry.unit}</span></dd>
        </div>)}
      </dl>
    </section>

    <section className="wrap border-t border-line pt-8 pb-10 sm:pt-11">
      <SectionHeading>How a repair enquiry works</SectionHeading>
      <div className="mt-5 rounded-ui border border-line bg-cool-soft p-5 sm:mt-7 sm:p-7">
        <DuctSteps>
          <DuctStep>Send your system details</DuctStep>
          <DuctStep>We reply with a suggested visit window</DuctStep>
          <DuctStep>We arrange a visit when we both agree on a time</DuctStep>
          <DuctStep>We diagnose and price the repair before fitting any parts</DuctStep>
        </DuctSteps>
      </div>
      <div className="mt-4"><Text>We work on most major brands of split and ducted reverse-cycle systems.</Text></div>
    </section>
    <ActionBand><Action href="/contact/#repair" icon="wrench">Send a repair enquiry</Action></ActionBand>
  </>;
}
