/** Optional weekly opening-hours model. Times are local to the business. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];
export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}
export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const codes = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, start, end, opens, closes] = match;
    const first = codes.indexOf(start);
    const last = codes.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry.trim()}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}
/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date(), format: 'standard' | 'lcd' = 'standard'): string {
  const fallback = 'See opening hours';
  if (!timeZone) return fallback;
  validateHours(hours);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now);
  } catch { return fallback; }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return fallback;
  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const today = hours.find(entry => entry.day === DAYS[index])!;
  if (today.opens && today.closes && current >= minutes(today.opens) && current < minutes(today.closes)) return format === 'lcd' ? `OPEN · till ${displayTime(today.closes)}` : `Open now · until ${today.closes}`;
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || current < minutes(entry.opens))) {
      if (format === 'lcd') return offset === 0 ? `OPENS TODAY · ${displayTime(entry.opens)}` : `CLOSED · opens ${day.slice(0, 3)} ${displayTime(entry.opens)}`;
      return `Closed · opens ${offset === 0 ? 'today' : day} at ${entry.opens}`;
    }
  }
  return 'Closed · see opening hours';
}

/** Australian 12-hour display for a local time of day. */
export function displayTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
}

/** Group adjacent days with the same hours for a compact display. */
export function groupHours(hours: readonly OpeningHours[]) {
  const groups: { first: Day; last: Day; opens?: string; closes?: string }[] = [];
  for (const day of DAYS) {
    const entry = hours.find(item => item.day === day);
    if (!entry) continue;
    const previous = groups.at(-1);
    if (previous && previous.opens === entry.opens && previous.closes === entry.closes) {
      previous.last = day;
    } else {
      groups.push({ first: day, last: day, opens: entry.opens, closes: entry.closes });
    }
  }
  return groups.map(({ first, last, opens, closes }) => ({
    days: last === first ? first : `${first.slice(0, 3)}–${last.slice(0, 3)}`,
    times: opens && closes ? `${displayTime(opens)}–${displayTime(closes)}` : 'Closed',
    isWorkingDay: Boolean(opens && closes),
  }));
}
