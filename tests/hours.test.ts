import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';
import { openingHours } from '../content/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

test('opening schedules expand ranges, default omitted days to closed and allow an empty schedule', () => {
  const parsed = parseOpeningHours('Mo-Fr 07:30–17:00; Sa 08:00–12:00');
  assert.deepEqual(parsed.map(({ day, opens }) => [day, opens]), [
    ...DAYS.slice(0, 5).map(day => [day, '07:30']),
    ['Saturday', '08:00'], ['Sunday', undefined],
  ]);
  assert.deepEqual(parseOpeningHours(''), []);
  assert.throws(() => parseOpeningHours('Mo 07:30–17:00; Mo 08:00–12:00'), /repeat Monday/);
  assert.throws(() => parseOpeningHours('Tu-Mo 07:30–17:00'), /Invalid opening days/);
  if (openingHours.length) validateHours(openingHours);
});

const canberraHours = parseOpeningHours('Mo-Fr 07:30–17:00; Sa 08:00–12:00');

test('Canberra phone hours observe weekday, Saturday and Sunday boundaries', () => {
  const cases = [
    ['2026-11-29T20:29:00Z', 'OPENS TODAY · 7:30 am'],
    ['2026-11-29T20:30:00Z', 'OPEN · till 5:00 pm'],
    ['2026-12-04T05:59:00Z', 'OPEN · till 5:00 pm'],
    ['2026-12-04T06:00:00Z', 'CLOSED · opens Sat 8:00 am'],
    ['2026-12-05T00:59:00Z', 'OPEN · till 12:00 pm'],
    ['2026-12-05T01:00:00Z', 'CLOSED · opens Mon 7:30 am'],
    ['2026-12-06T02:00:00Z', 'CLOSED · opens Mon 7:30 am'],
  ];
  for (const [instant, expected] of cases) assert.equal(openingLabel(canberraHours, 'Australia/Sydney', new Date(instant), 'lcd'), expected, instant);
});

test('the first weekdays after Sydney DST starts and ends use their new UTC offsets', () => {
  const cases = [
    ['2026-10-04T20:29:00Z', 'OPENS TODAY · 7:30 am'],
    ['2026-10-04T20:30:00Z', 'OPEN · till 5:00 pm'],
    ['2026-04-05T21:29:00Z', 'OPENS TODAY · 7:30 am'],
    ['2026-04-05T21:30:00Z', 'OPEN · till 5:00 pm'],
  ];
  for (const [instant, expected] of cases) assert.equal(openingLabel(canberraHours, 'Australia/Sydney', new Date(instant), 'lcd'), expected, instant);
});
