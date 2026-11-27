import type { OpeningHours } from '../lib/hours.ts';

/** Local phone and office hours. Omit both times on a closed day. */
export const timeZone = 'Australia/Sydney';
export const openingHours: readonly OpeningHours[] = [
  { day: 'Monday', opens: '07:30', closes: '17:00' },
  { day: 'Tuesday', opens: '07:30', closes: '17:00' },
  { day: 'Wednesday', opens: '07:30', closes: '17:00' },
  { day: 'Thursday', opens: '07:30', closes: '17:00' },
  { day: 'Friday', opens: '07:30', closes: '17:00' },
  { day: 'Saturday', opens: '08:00', closes: '12:00' },
  { day: 'Sunday' },
];
