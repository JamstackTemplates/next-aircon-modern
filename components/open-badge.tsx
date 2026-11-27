'use client';

import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';

export function OpenBadge({ hours, timeZone, fallback }: {
  hours: readonly OpeningHours[]; timeZone: string; fallback: string;
}) {
  const [label, setLabel] = useState(fallback);
  useEffect(() => {
    const update = () => setLabel(openingLabel(hours, timeZone, new Date(), 'lcd'));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, timeZone]);
  return <span>{label}</span>;
}
