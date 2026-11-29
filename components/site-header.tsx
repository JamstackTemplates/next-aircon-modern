import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { openingHours } from '../content/hours';
import { HoursChip, PhoneLink } from './contact-details';
import { MobileMenu } from './mobile-menu';
import { SiteLink } from './site-link';

const navigation = [
  { href: '/systems/', label: 'Systems' },
  { href: '/repairs/', label: 'Repairs' },
  { href: '/quotes/', label: 'Install quotes' },
  { href: '/service-areas/', label: 'Areas' },
  { href: '/contact/', label: 'Contact' },
];

export function Wordmark() {
  return <SiteLink href="/" aria-label={`${business.name} home`} className="inline-flex w-fit min-w-0 flex-col hover:no-underline">
    <span className="flex flex-wrap gap-[.22em] font-display wrap-anywhere text-[clamp(1.24rem,2.1vw,1.62rem)] leading-none font-extrabold tracking-[-.065em]">
      <span className="relative">Cirrus
        <svg viewBox="0 0 54 7" className="absolute -bottom-1 left-0 h-1.5 w-full" aria-hidden="true" fill="none" stroke="var(--cool)">
          <path d="M1 5C18 5 22 1 37 1h15M13 7c15 0 15-3 28-3h7" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="text-warm">&amp;</span><span>Hearth</span>
    </span>
    <span className="mt-1.5 font-readout text-[.66rem] leading-none font-medium tracking-[.28em] uppercase">Climate</span>
  </SiteLink>;
}

function NavLinks({ className }: { className: string }) {
  return <nav aria-label="Main" className={className}>{navigation.map(({ href, label }) =>
    <SiteLink key={href} href={href} markCurrent="page" className="block py-2">{label}</SiteLink>)}</nav>;
}

export function SiteHeader() {
  return <header className="relative z-10 bg-surface">
    <div className="wrap flex min-h-17 items-center justify-between gap-3 lg:min-h-21 xl:gap-6">
      <Wordmark/>
      <NavLinks className="hidden items-center gap-6 font-display text-[.97rem] font-semibold xl:flex"/>
      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
        {openingHours.length > 0 && <div className="hidden lg:block"><HoursChip dial/></div>}
        <PhoneLink compact className="h-10 justify-center rounded-ui border border-line px-2.5 font-readout text-sm lg:border-transparent"/>
        <span className="theme-toggle grid size-10 place-items-center"><DarkModeToggle/></span>
        <MobileMenu>
          <div className="wrap">
            <NavLinks className="divide-y divide-line font-display font-semibold"/>
            {openingHours.length > 0 && <div className="mt-3 lg:hidden"><HoursChip dial/></div>}
          </div>
        </MobileMenu>
      </div>
    </div>
    <div className="louvre-edge h-[6px] border-b border-line" aria-hidden="true"/>
  </header>;
}
