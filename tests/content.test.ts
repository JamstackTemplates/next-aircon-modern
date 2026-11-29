import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { business, serviceArea } from '../content/business.ts';
import { districtShapes } from '../content/district-shapes.ts';
import { openingHours, timeZone } from '../content/hours.ts';
import { servicePrices } from '../content/pricing.ts';
import { electricalSafety, repairSymptoms } from '../content/repairs.ts';
import { coverageLabels, serviceAreas, showDistrictDetails } from '../content/service-areas.ts';
import { systemKinds } from '../content/system-kinds.ts';
import { systems, type Range } from '../content/systems.ts';
import { suburbKey } from '../lib/format.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

function validIds(items: readonly { id: string }[], collection: string) {
  const seen = new Set();
  for (const { id } of items) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${collection} ${id}: expected a URL-safe ID`);
    assert.ok(!seen.has(id), `${collection} ${id}: duplicate ID`);
    seen.add(id);
  }
}

function needsText(value: string, field: string) {
  assert.ok(typeof value === 'string' && value.trim(), `${field}: required`);
}

function validRange(range: Range | undefined, field: string, integers = false) {
  assert.ok(range?.length === 2 && range.every(value => Number.isFinite(value) && value > 0 && (!integers || Number.isInteger(value)))
    && range[0] <= range[1], `${field}: expected positive limits in ascending order`);
}

test('business identity, public details and default time zone agree with configuration', () => {
  needsText(business.name, 'business.name');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  if (business.phone) {
    assert.match(business.phone, /^\+?[0-9(). -]{5,32}$/, 'business.phone: valid display number required');
    const digits = business.phone.replace(/\D/g, '');
    assert.ok(digits.length >= 5, 'business.phone: expected at least five digits');
    assert.equal(business.phoneHref, `tel:${business.phone.startsWith('+') ? '+' : ''}${digits}`);
  } else {
    assert.equal(business.phoneHref, '');
  }
  const config = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));
  assert.equal(config.name, business.name, 'Read the business name from site.config.json');
  assert.equal(config.timeZone ?? '', timeZone, 'Read the default time zone from site.config.json');
});

test('system specs, standard installation prices and diagram kinds are valid', () => {
  validIds(systems, 'systems');
  for (const item of systems) {
    const id = `systems ${item.id}`;
    for (const field of ['name', 'summary', 'considerations'] as const) needsText(item[field], `${id}.${field}`);
    assert.ok(['split', 'ducted'].includes(item.family), `${id}.family: unsupported family`);
    assert.ok(systemKinds.includes(item.kind), `${id}.kind: missing diagram`);
    assert.ok(['one-room', 'few-rooms', 'whole-home'].includes(item.fit), `${id}.fit: unsupported fit`);
    assert.ok(['available', 'limited', 'paused'].includes(item.availability), `${id}.availability: unsupported availability`);
    validRange(item.capacityKw, `${id}.capacityKw`);
    validRange(item.suitsAreaM2, `${id}.suitsAreaM2`);
    validRange(item.installDays, `${id}.installDays`, true);
    if (item.family === 'ducted') validRange(item.zones, `${id}.zones`, true);
    else assert.equal(item.zones, undefined, `${id}.zones: split systems have no zones`);
    assert.ok(Number.isInteger(item.indoorNoiseDb) && item.indoorNoiseDb > 0, `${id}.indoorNoiseDb: expected positive dB`);
    assert.ok(Number.isInteger(item.fromPriceAud) && item.fromPriceAud > 0, `${id}.fromPriceAud: expected positive whole dollars`);
  }
});

test('symptom codes, causes, families and first steps are valid', () => {
  validIds(repairSymptoms, 'repairSymptoms');
  const codes = new Set();
  for (const entry of repairSymptoms) {
    const id = `repairSymptoms ${entry.id}`;
    assert.match(entry.code, /^[A-Z][A-Z0-9-]{0,7}$/, `${id}.code: use up to eight uppercase characters`);
    assert.ok(!codes.has(entry.code), `${id}.code: duplicate ${entry.code}`);
    codes.add(entry.code);
    needsText(entry.symptom, `${id}.symptom`);
    needsText(entry.checkFirst, `${id}.checkFirst`);
    assert.ok(entry.likelyCauses.length >= 2 && entry.likelyCauses.length <= 3, `${id}.likelyCauses: give two or three possible causes`);
    entry.likelyCauses.forEach((cause, index) => needsText(cause, `${id}.likelyCauses[${index}]`));
    assert.ok(entry.families.length && entry.families.every(family => family === 'split' || family === 'ducted')
      && new Set(entry.families).size === entry.families.length, `${id}.families: list unique supported families`);
    assert.ok(['prompt', 'standard'].includes(entry.priority), `${id}.priority: unsupported priority`);
  }
  assert.equal(repairSymptoms.find(entry => entry.id === 'bad-smell')?.checkFirst, electricalSafety, 'bad-smell: repeat the safety line');
});

test('districts have map regions, unique suburbs and consistent coverage terms', () => {
  validIds(serviceAreas, 'serviceAreas');
  const suburbs = new Map();
  for (const area of serviceAreas) {
    const id = `serviceAreas ${area.id}`;
    needsText(area.name, `${id}.name`);
    assert.ok(Object.hasOwn(districtShapes, area.id), `${id}: missing schematic map shape`);
    needsText(area.state, `${id}.state`);
    assert.ok(Object.hasOwn(coverageLabels, area.coverage), `${id}.coverage: unsupported coverage`);
    assert.ok(Number.isInteger(area.travelSurchargeAud) && (area.coverage === 'core'
      ? area.travelSurchargeAud === 0 : area.travelSurchargeAud > 0), `${id}.travelSurchargeAud: expected whole dollars consistent with coverage`);
    if (area.coverage === 'quotes-only') assert.equal(area.usualRepairLeadDays, undefined, `${id}: quotes-only has no repair lead time`);
    else validRange(area.usualRepairLeadDays, `${id}.usualRepairLeadDays`, true);
    assert.ok(area.suburbs.length > 0, `${id}.suburbs: list at least one suburb`);
    for (const suburb of area.suburbs) {
      const key = suburbKey(suburb);
      needsText(key, `${id}.suburbs`);
      assert.ok(!suburbs.has(key), `${id}: ${suburb} already listed in ${suburbs.get(key)}`);
      suburbs.set(key, area.id);
    }
  }
  if (showDistrictDetails) {
    assert.deepEqual(Object.keys(districtShapes).sort(), serviceAreas.map(area => area.id).sort(), 'Remove map shapes for deleted districts');
  }
});

test('suburb search handles partial names, punctuation, case and accents', () => {
  const suburbs = ["O'Connor", 'Jerrabomberra', 'Kingston'];
  const search = (query: string) => suburbs.filter(suburb => suburbKey(suburb).includes(suburbKey(query)));
  assert.deepEqual(search('oconnor'), ["O'Connor"]);
  assert.deepEqual(search('jerra'), ['Jerrabomberra']);
  assert.deepEqual(search('  Ó’CÒNNOR '), ["O'Connor"]);
  assert.deepEqual(search('not a district'), []);
});

test('service price references resolve and only the measure-up is free', () => {
  validIds(servicePrices, 'servicePrices');
  for (const id of ['diagnostic-visit', 'extra-labour', 'split-clean', 'ducted-service', 'measure-up']) {
    assert.ok(servicePrices.some(entry => entry.id === id), `servicePrices ${id}: missing required price`);
  }
  for (const price of servicePrices) {
    const id = `servicePrices ${price.id}`;
    needsText(price.label, `${id}.label`);
    needsText(price.unit, `${id}.unit`);
    assert.ok(Number.isInteger(price.priceAud) && (price.id === 'measure-up' ? price.priceAud === 0 : price.priceAud > 0), `${id}.priceAud: expected whole dollars; only measure-up is free`);
  }
});

test('HVACBusiness schema follows source districts and opening hours', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'HVACBusiness');
  assert.equal(data.name, business.name);
  assert.equal(data.telephone, business.phoneHref.slice(4) || undefined);
  if (showDistrictDetails) {
    assert.deepEqual(data.areaServed, serviceAreas.map(({ name, state, suburbs }) => ({
      '@type': 'AdministrativeArea', name: `${name}, ${state}`,
      containsPlace: suburbs.map(name => ({ '@type': 'Place', name })),
    })));
  } else {
    assert.equal(data.areaServed, serviceArea || undefined);
  }
  const expectedHours = openingHours.filter(entry => entry.opens).map(({ day, opens, closes }) => [day, opens, closes]);
  assert.deepEqual(data.openingHoursSpecification?.map(record => [record.dayOfWeek.split('/').at(-1), record.opens, record.closes]),
    expectedHours.length ? expectedHours : undefined);
});

test('public enquiry copy avoids commitments', () => {
  for (const file of ['app/page.tsx', 'app/contact/page.tsx', 'app/systems/page.tsx', 'app/repairs/page.tsx',
    'app/quotes/page.tsx', 'app/service-areas/page.tsx', 'app/not-found.tsx', 'content/systems.ts',
    'content/repairs.ts', 'components/jamstacks-support-form.tsx']) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /\b(?:book(?:ed|ing|ings)?|confirmed|scheduled|guarantee)\b/i, `${file}: use enquiry wording`);
  }
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
