import centers from '../data/location-content.json';
import marketAreas from '../data/market-areas.json';

type Center = typeof centers[number];
type Market = keyof typeof marketAreas;
const canonicalOrigin = 'https://growingkids.com';
// The public review site hosts the new images until the production release.
export const assetOrigin = 'https://growing-kids.pages.dev';

export function areasForCenter(center: Center): string[] {
  const market = center.market_path.split('/').filter(Boolean).at(-1) as Market;
  return marketAreas[market];
}

export function centerSchema(center: Center) {
  const hours = center.provisional_hours.match(/^(\d{1,2}):(\d{2}) (am|pm) - (\d{1,2}):(\d{2}) (am|pm) \(Mon-Fri\)$/);
  if (!hours) throw new Error(`Unrecognized center hours: ${center.slug}`);
  const time = (hour: string, minute: string, period: string) =>
    `${String(Number(hour) % 12 + (period === 'pm' ? 12 : 0)).padStart(2, '0')}:${minute}`;
  const address = center.provisional_address;
  const cityStart = address.lastIndexOf(` ${center.city},`);
  const postalCode = address.match(/\b\d{5}$/)?.[0];
  if (cityStart < 0 || !postalCode) throw new Error(`Unrecognized center address: ${center.slug}`);
  return {
    '@type': 'ChildCare',
    '@id': new URL(center.location_path, canonicalOrigin).href,
    name: `Growing Kids Learning Center - ${center.street}`,
    url: new URL(center.location_path, canonicalOrigin).href,
    telephone: center.provisional_phone,
    image: new URL(center.hero, assetOrigin).href,
    address: {
      '@type': 'PostalAddress', streetAddress: address.slice(0, cityStart).replace(/,$/, ''),
      addressLocality: center.city, addressRegion: 'IN', postalCode, addressCountry: 'US',
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => `https://schema.org/${day}`),
      opens: time(hours[1], hours[2], hours[3]),
      closes: time(hours[4], hours[5], hours[6]),
    }],
    parentOrganization: {'@id': `${canonicalOrigin}/#organization`},
    hasCredential: [
      {'@type': 'Credential', name: 'NECPA Accredited'},
      {'@type': 'Credential', name: 'Paths to QUALITY Level 4'},
    ],
    areaServed: areasForCenter(center),
  };
}
