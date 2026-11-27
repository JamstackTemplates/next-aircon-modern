'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { coverageLabels, type ServiceArea } from '../content/service-areas';
import { aud, suburbKey } from '../lib/format';

export function SuburbFinder({ areas, label, empty, children }: {
  areas: readonly ServiceArea[]; label: string; empty: ReactNode; children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  useEffect(() => setReady(true), []);
  const key = suburbKey(query);
  const matches = key ? areas.flatMap(area => area.suburbs
    .filter(suburb => suburbKey(suburb).includes(key))
    .map(suburb => ({ suburb, area }))) : [];

  return <>
    {ready && <div className="my-5 max-w-lg" data-screen-only>
      <label htmlFor="suburb" className="mb-2 block font-display font-bold">{label}</label>
      <input id="suburb" type="search" value={query} onChange={event => setQuery(event.currentTarget.value)}
        className="w-full rounded-ui border border-muted bg-surface px-4 py-3" placeholder="e.g. O’Connor" />
    </div>}
    <div aria-live="polite">
      {key && (matches.length > 0 ? <ul className="grid gap-2 md:grid-cols-2">
        {matches.map(({ suburb, area }) => <li key={suburb} className="rounded-ui border border-line bg-surface px-4 py-3">
          <a className="text-link font-display" href={`#${area.id}`}>{suburb}</a>
          <span className="block text-sm text-muted">{area.name} · {coverageLabels[area.coverage]} · {area.travelSurchargeAud ? `${aud(area.travelSurchargeAud)} travel surcharge` : 'No travel surcharge'}</span>
        </li>)}
      </ul> : empty)}
    </div>
    <div hidden={Boolean(key)}>{children}</div>
  </>;
}
