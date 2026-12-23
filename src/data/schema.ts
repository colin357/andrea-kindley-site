import { person, company, office, licenses } from './site';

export const ids = (site: URL) => ({
  person: new URL('/#andrea', site).href,
  business: new URL('/#business', site).href,
  website: new URL('/#website', site).href,
});
const states = licenses.map(([name]) => name);
const towns = ['Mooresville', 'Davidson', 'Cornelius', 'Huntersville', 'Denver', 'Sherrills Ford', 'Troutman', 'Statesville', 'Charlotte'];

// On every page, so any single page an engine fetches says who is behind it.
export function baseGraph(site: URL, portrait: string) {
  const id = ids(site);
  const image = new URL(portrait, site).href;
  return [
    { '@type': 'WebSite', '@id': id.website, url: new URL('/', site).href, name: person.team, inLanguage: 'en-US', publisher: { '@id': id.business } },
    {
      '@type': 'Person', '@id': id.person, name: person.name, jobTitle: person.title, description: person.summary,
      url: new URL('/about', site).href, image, telephone: person.tel, email: person.email,
      worksFor: { '@id': id.business },
      hasOccupation: { '@type': 'Occupation', name: 'Mortgage loan officer', occupationLocation: states.map((name) => ({ '@type': 'State', name })) },
      identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: person.nmls, url: person.nmlsRecord },
      knowsAbout: ['Bank statement loans', 'Mortgages for self-employed borrowers', 'DSCR loans', 'Asset depletion loans', 'Bridge loans', 'Jumbo loans', 'Lake Norman waterfront property', 'VA loans', 'FHA loans', 'Construction loans', 'North Carolina down payment assistance'],
      sameAs: [person.profile, person.nmlsRecord, person.reviews, person.zillow],
    },
    {
      '@type': ['FinancialService', 'LocalBusiness'], '@id': id.business, name: `${person.team}, ${company.name}`, alternateName: person.team,
      description: 'Mortgage branch in Mooresville, NC for self-employed borrowers, luxury and waterfront buyers, investors, retirees and first-time buyers.',
      url: new URL('/', site).href, image, telephone: person.tel, email: person.email, hasMap: office.map,
      address: { '@type': 'PostalAddress', streetAddress: office.street, addressLocality: office.city, addressRegion: office.region, postalCode: office.zip, addressCountry: 'US' },
      geo: { '@type': 'GeoCoordinates', latitude: office.lat, longitude: office.lng },
      areaServed: [...towns.map((t) => ({ '@type': 'City', name: `${t}, North Carolina` })), ...states.map((name) => ({ '@type': 'State', name }))],
      employee: { '@id': id.person },
      parentOrganization: {
        '@type': 'Organization', name: company.name, legalName: company.legal, url: company.url,
        identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: company.nmls },
      },
    },
  ];
}
export const crumbs = (site: URL, items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(path, site).href })),
});
export const faqPage = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
