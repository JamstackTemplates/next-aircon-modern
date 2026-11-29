import { business, serviceArea } from '../content/business';
import { serviceAreas, showDistrictDetails } from '../content/service-areas';
import { ContourEdge, Streamlines } from './climate-art';
import { EmailLink, HoursTable, PhoneLink } from './contact-details';
import { SiteLink } from './site-link';
import { Wordmark } from './site-header';

export function SiteFooter() {
  return <footer className="relative isolate overflow-hidden text-white">
    <ContourEdge fill="var(--primary)" className="h-12 sm:h-16"/>
    <div className="relative isolate bg-primary">
    <Streamlines className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-35 mix-blend-screen"/>
    <div className="wrap grid gap-8 pt-10 pb-8 sm:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-14">
      <div className="grid content-start justify-items-start gap-3">
        <Wordmark/>
        <EmailLink className="mt-3 underline"/><PhoneLink className="underline"/>
      </div>
      <div>
        <h2 className="mb-2 text-base font-bold"><SiteLink href="/service-areas/">Service areas</SiteLink></h2>
        {showDistrictDetails ? <ul className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
          {serviceAreas.map(area => <li key={area.id}><SiteLink href={`/service-areas/#${area.id}`}>{area.name}</SiteLink></li>)}
        </ul> : serviceArea && <p className="text-sm">{serviceArea}</p>}
      </div>
      <HoursTable/>
    </div>
    <div className="wrap border-t border-white/30 py-5 text-sm text-white/85">© {business.name}</div>
    </div>
  </footer>;
}
