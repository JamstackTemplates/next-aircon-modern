import { serviceArea } from '../../content/business';
import { serviceAreas, coverageLabels, showDistrictDetails } from '../../content/service-areas';
import { aud, rangeLabel } from '../../lib/format';
import { pageMetadata } from '../../lib/metadata';
import { CoverageMark, DistrictMap } from '../../components/district-map';
import { MapMotif } from '../../components/climate-art';
import { PageHead } from '../../components/page-head';
import { Action, SectionHeading, Text } from '../../components/sections';
import { SuburbFinder } from '../../components/suburb-finder';
import { SiteLink } from '../../components/site-link';

export const metadata = pageMetadata('/service-areas/', 'Service areas', serviceArea ? `Ask about air conditioning services in ${serviceArea}.` : 'Ask if we service your area.');

export default function ServiceAreasPage() {
  return <>
    <PageHead art={<MapMotif className="w-full max-w-48"/>}>
      <PageHead.Title>Where we work</PageHead.Title>
      <PageHead.Intro>{showDistrictDetails
        ? 'Find your suburb and see which services, travel charges and typical repair lead times apply.'
        : serviceArea ? `We provide air conditioning services across ${serviceArea}.` : 'Tell us where you are and what you need.'}</PageHead.Intro>
    </PageHead>

    {showDistrictDetails ? <DistrictCoverage/> : <section className="wrap py-9 sm:py-12">
      <div className="mb-4"><Text>Get in touch to check availability at your address.</Text></div>
      <Action href="/contact/" icon="mail">Send an enquiry</Action>
    </section>}
  </>;
}

function DistrictCoverage() {
  return <>
    <section className="wrap pt-8 pb-9 sm:py-12">
      <DistrictMap>Schematic district map · select a district for details</DistrictMap>
    </section>

    <section className="stipple border-y border-line bg-surface-2">
      <div className="wrap py-9 sm:py-12">
        <SectionHeading>Suburb finder</SectionHeading>
        <SuburbFinder areas={serviceAreas} label="Search by suburb"
          empty={<p className="mt-4">Not on our list: <SiteLink href="/contact/" className="text-link">send an enquiry anyway</SiteLink>.</p>}>
          <div className="mt-4 grid gap-x-7 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map(area => <section key={area.id} className="border-t border-line py-3">
              <h3 className="font-display text-lg font-bold"><a href={`#${area.id}`} className="hover:underline">{area.name}</a></h3>
              <p className="mt-0.5 text-sm text-muted">{area.suburbs.join(' · ')}</p>
            </section>)}
          </div>
        </SuburbFinder>
      </div>
    </section>

    <section id="districts" className="wrap py-9 sm:py-12">
      <SectionHeading>District coverage</SectionHeading>
      <div className="mt-3 mb-5"><Text>Repair lead times are indicative. We’ll reply with the next visit window we can offer.</Text></div>
      <table className="w-full table-fixed border border-line bg-surface text-sm sm:text-base">
        <thead className="bg-surface-2"><tr className="text-left font-display">
          <th scope="col" className="w-[28%] px-1.5 py-2 sm:px-4 sm:py-3">District</th>
          <th scope="col" className="w-[27%] px-1.5 py-2 sm:px-4 sm:py-3">Coverage</th>
          <th scope="col" className="w-[23%] px-1.5 py-2 sm:px-4 sm:py-3">Travel fee</th>
          <th scope="col" className="px-1.5 py-2 sm:px-4 sm:py-3">Repair lead</th>
        </tr></thead>
        <tbody>{serviceAreas.map(area => <tr key={area.id} id={area.id} className="scroll-mt-7 border-t border-line target:bg-cool-soft">
          <th scope="row" className="px-1.5 py-2.5 text-left font-display font-bold wrap-break-word sm:px-4">
            {area.name}<span className="block font-readout text-xs font-medium text-muted md:inline md:pl-2">{area.state}</span>
          </th>
          <td className="px-1.5 py-2.5 text-xs sm:px-4 sm:text-base"><CoverageMark coverage={area.coverage}/></td>
          <td className="px-1.5 py-2.5 font-readout sm:px-4">{aud(area.travelSurchargeAud)}</td>
          <td className="px-1.5 py-2.5 font-readout text-xs sm:px-4 sm:text-base">
            {area.usualRepairLeadDays ? `${rangeLabel(area.usualRepairLeadDays)} days` : <span aria-label="No repair visits">—</span>}
          </td>
        </tr>)}</tbody>
      </table>
    </section>

    <section className="stipple border-y border-line bg-surface-2">
      <div className="wrap grid gap-7 py-8 md:grid-cols-[1.2fr_1fr] md:gap-12 sm:py-10">
        <div>
          <SectionHeading>Coverage key</SectionHeading>
          <dl className="mt-3 space-y-2">
            <div><dt className="inline font-bold">{coverageLabels.core}</dt><dd className="inline text-muted"> · Repairs, servicing and installation. Free measure-up and no travel fee.</dd></div>
            <div><dt className="inline font-bold">{coverageLabels.extended}</dt><dd className="inline text-muted"> · Repairs and servicing with the listed travel fee. Free install measure-up.</dd></div>
            <div><dt className="inline font-bold">{coverageLabels['quotes-only']}</dt><dd className="inline text-muted"> · Installation quotes only. The listed travel fee applies.</dd></div>
          </dl>
        </div>
        <div>
          <SectionHeading>Not listed?</SectionHeading>
          <div className="my-4"><Text>Tell us your suburb and what you need. We’ll reply either way.</Text></div>
          <Action href="/contact/" icon="mail">Send an enquiry</Action>
        </div>
      </div>
    </section>
  </>;
}
