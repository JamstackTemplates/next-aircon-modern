import type { ReactNode } from 'react';
import { business } from '../content/business';
import { openingHours, timeZone } from '../content/hours';
import { groupHours } from '../lib/hours';
import { site } from '../lib/site';
import { ComfortDial } from './climate-art';
import { Icon } from './icons';
import { OpenBadge } from './open-badge';

const groups = groupHours(openingHours);
const hoursLabel = business.phone ? 'Phone hours' : 'Opening hours';
const neutralLabel = hoursLabel + ' ' + groups
  .filter(group => group.isWorkingDay)
  .map(group => `${group.days.length > 6 && !group.days.includes('–') ? group.days.slice(0, 3) : group.days} ${group.times}`)
  .join(', ');

export function HoursChip({ dial = false }: { dial?: boolean }) {
  if (!groups.length) return null;
  return <span className="lcd inline-flex min-h-9 max-w-full items-center gap-2 px-2.5 py-1 text-xs leading-snug">
    {dial ? <ComfortDial className="size-7 shrink-0"/> : <Icon name="clock" className="size-4"/>}
    <OpenBadge hours={openingHours} timeZone={site.timeZone || timeZone} fallback={neutralLabel}/>
  </span>;
}

export function HoursTable({ children = hoursLabel }: { children?: ReactNode }) {
  if (!groups.length) return null;
  return <table className="w-full max-w-sm text-left text-sm">
    <caption className="pb-1 text-left font-display text-base font-bold">{children}</caption>
    <tbody>{groups.map(({ days, times }) => <tr key={days} className="border-b border-current/15">
      <th scope="row" className="py-1.5 pr-3 font-medium">{days}</th><td className="py-1.5 text-right font-readout">{times}</td>
    </tr>)}</tbody>
  </table>;
}

export function EmailLink({ className = '' }: { className?: string }) {
  return <a href={`mailto:${business.email}`} className={`wrap-anywhere ${className}`}>{business.email}</a>;
}

export function PhoneLink({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  if (!business.phoneHref) return null;
  return <a href={business.phoneHref} aria-label={`Call ${business.phone}`} className={`inline-flex items-center gap-2 whitespace-nowrap ${className}`}>
    <Icon name="phone" className="size-4"/><span className={compact ? 'hidden sm:inline' : undefined}>{business.phone}</span>
  </a>;
}
