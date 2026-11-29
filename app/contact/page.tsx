import type { ReactNode } from 'react';
import { business } from '../../content/business';
import { openingHours } from '../../content/hours';
import { ComfortDial, EnquiryMotif } from '../../components/climate-art';
import { EmailLink, HoursChip, HoursTable, PhoneLink } from '../../components/contact-details';
import { CopyChecklist } from '../../components/copy-checklist';
import { Icon, type IconName } from '../../components/icons';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { SectionHeading, Text } from '../../components/sections';
import { pageMetadata } from '../../lib/metadata';
import { site } from '../../lib/site';

export const metadata = pageMetadata('/contact/', 'Contact', 'Send a repair enquiry or ask for an air conditioning install quote.');

const repairChecklist = [
  'Your suburb',
  'System type (wall split, floor console, multi-split or ducted) and approximate age',
  'The symptom or error code exactly as shown',
  'When it started and whether it affects cooling, heating or both',
  'The best days for a visit',
];
const installChecklist = [
  'Your suburb',
  'Home type (house, townhouse or apartment) and number of storeys',
  'Rooms to cover and approximate floor area',
  'Any existing system to replace',
  'Roof or ceiling access, if you know it',
  'Rough timing',
];

function MessageGuide({ id, icon, items, title, children }: {
  id: 'repair' | 'install'; icon: IconName; items: readonly string[]; title: string; children?: ReactNode;
}) {
  return <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-8 rounded-ui border border-line px-4 py-5 target:outline-2 target:outline-offset-4 target:outline-accent-ink sm:px-6 md:px-7 ${id === 'repair' ? 'bg-cool-soft' : 'bg-warm-soft'}`}>
    <h2 id={`${id}-title`} className="flex items-center gap-2 text-[clamp(1.5rem,3vw,2.12rem)] leading-tight font-extrabold tracking-tight"><Icon name={icon}/>{title}</h2>
    <ul className="mt-3 grid gap-2">{items.map(item => <li key={item} className="flex gap-2">
      <Icon name="check" className="mt-1 size-4 text-accent-ink"/>{item}
    </li>)}</ul>
    {children && <div className="mt-3"><Text>{children}</Text></div>}
    <CopyChecklist items={items} label="Copy this checklist"/>
  </section>;
}

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead art={<EnquiryMotif className="w-full max-w-48"/>}>
      <PageHead.Title>Send an enquiry</PageHead.Title>
      <PageHead.Intro>Tell us what you need and we’ll reply to suggest a time. Use the checklist that fits your enquiry.</PageHead.Intro>
    </PageHead>

    <div className="wrap relative grid items-start gap-4 py-9 md:grid-cols-2 md:items-stretch md:gap-16 lg:gap-27 lg:py-13">
      <div aria-hidden="true" className="seam absolute inset-y-4 left-1/2 hidden w-px md:block"/>
      <MessageGuide id="repair" icon="wrench" title="Repair a system" items={repairChecklist}/>
      <div className="relative grid place-items-center md:absolute md:top-1/2 md:left-1/2 md:-translate-1/2">
        <div className="absolute inset-x-0 h-px bg-line md:hidden" aria-hidden="true"/>
        <ComfortDial className="relative size-17 md:size-19 lg:size-27"/>
      </div>
      <MessageGuide id="install" icon="flame" title="Quote a new install" items={installChecklist}>We’ll ask for photos by reply if they help.</MessageGuide>
    </div>

    <section className="stipple border-y border-line bg-surface-2">
      <div className="wrap py-8 sm:py-12">
        <div className="mx-auto max-w-2xl rounded-ui border border-line bg-surface px-4 py-6 sm:p-8">
          <SectionHeading>{hosted ? 'Your message' : 'Write to us directly'}</SectionHeading>
          <div className="mt-3">
            {hosted ? <>
              <Text>Include the relevant details above in your message. You can also email <EmailLink className="text-link"/>.</Text>
              <div className="mt-4"><JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email}/></div>
            </> : <Text>Use the relevant checklist above and email your enquiry to <EmailLink className="text-link"/>.</Text>}
          </div>
        </div>
      </div>
    </section>

    <section className={`wrap grid gap-6 py-9 md:gap-12 lg:py-13 ${openingHours.length ? 'md:grid-cols-2' : ''}`}>
      <div className="grid content-start justify-items-start gap-3">
        <SectionHeading>Contact details</SectionHeading>
        <EmailLink className="text-link font-display text-[clamp(1.12rem,3vw,1.6rem)] font-bold"/>
        <PhoneLink className="text-link font-readout"/>
        <Text>Our van depot and workshop are in Fyshwick near the Fyshwick Fresh Food Markets. We work at your property and have no walk-in counter.</Text>
      </div>
      {openingHours.length > 0 && <div className="grid content-start justify-items-start gap-3">
        <HoursTable/>
        <HoursChip dial/>
      </div>}
    </section>
  </>;
}
