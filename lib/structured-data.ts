import { business } from '../content/business.ts';
import { openingHours } from '../content/hours.ts';
import { serviceAreas } from '../content/service-areas.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  return {
    '@context': 'https://schema.org', '@type': 'HVACBusiness',
    name: business.name, description: site.description || undefined,
    email: business.email, telephone: business.phoneHref.slice(4),
    ...(url ? { url, image: `${site.url}/og.png` } : {}),
    areaServed: serviceAreas.map(area => ({
      '@type': 'AdministrativeArea', name: `${area.name}, ${area.state}`,
      containsPlace: area.suburbs.map(name => ({ '@type': 'Place', name })),
    })),
    openingHoursSpecification: openingHours.flatMap(({ day, opens, closes }) => opens && closes
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes }]
      : []),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
