// Every fact about Andrea, the team and the office lives here. Change it once, it changes everywhere.
export const person = {
  name: 'Andrea Kindley',
  team: 'The Andrea Kindley Team',
  title: 'Branch Manager',
  nmls: '93066',
  phone: '704-902-6371',
  tel: '+17049026371',
  email: 'akindley@fairwaymc.com',
  apply: 'https://fairway.tidalwave.ai/signup/lv7kfy',
  app: 'https://mobile.fairwaynow.com/borrower/onboarding/AKINDLEY@FAIRWAYMC.COM?from_mobile_share=true',
  book: 'https://go.oncehub.com/andreakindley',
  profile: 'https://www.fairway.com/lo/andrea-kindley-93066',
  nmlsRecord: 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/93066',
  reviews: 'https://www.experience.com/reviews/andrea-kindley-152015',
  zillow: 'https://www.zillow.com/lender-profile/AndreaKindley/',
  years: 24,
  summary:
    'Andrea Kindley is a mortgage loan officer and branch manager with Fairway in Mooresville, North Carolina (NMLS #93066). She has 24 years of experience and specializes in home loans for self-employed borrowers, luxury and Lake Norman waterfront buyers, real estate investors and retirees. She is licensed in North Carolina, South Carolina, Georgia, Florida, Tennessee, Alabama and Virginia.',
};
export const company = {
  name: 'Fairway',
  legal: 'Fairway Independent Mortgage Corporation',
  nmls: '2289',
  url: 'https://www.fairway.com',
  hq: '4750 S. Biltmore Lane, Madison, WI 53718',
  hqPhone: '1-866-912-4800',
};
export const office = {
  street: '114 Morlake Drive, Suite 102',
  city: 'Mooresville',
  region: 'NC',
  zip: '28117',
  phone: '704-230-3500',
  tel: '+17042303500',
  lat: 35.598967,
  lng: -80.863922,
  map: 'https://www.google.com/maps/search/?api=1&query=114+Morlake+Drive+Suite+102+Mooresville+NC+28117',
};
export const licenses: [string, string][] = [
  ['North Carolina', 'I-114779'],
  ['South Carolina', 'MLO-93066'],
  ['Georgia', 'NMLS 93066'],
  ['Florida', 'LO64307'],
  ['Tennessee', '93066'],
  ['Alabama', '74203'],
  ['Virginia', 'MLO-23163VA'],
];
// From Andrea's Experience.com profile. Update all three together.
export const reviews = { score: '4.92', count: '736', asOf: 'December 23, 2026' };
// Word for word from Experience.com. Do not edit the wording.
export const quotes = [
  { text: 'Andrea went above and beyond for us, and was always willing to answer any question I had! The team was amazing and constantly in touch with me throughout the entire process.', who: 'Madison L.', where: 'Statesville, NC', when: 'December 2026' },
  { text: 'Andrea was super friendly to myself and my dad. This was my first time buying a home, and she made the process as smooth as can be! Will recommend her to anyone!', who: 'David C.', where: 'Statesville, NC', when: 'October 2026' },
  { text: 'Andrea and team are a pleasure to work with and they made the entire process seamless!', who: 'Kathleen S.', where: 'Troutman, NC', when: 'December 2026' },
  { text: 'Communication, knowledge of the entire team, patience, overall absolute pleasure to work with', who: 'David M.', where: 'Cornelius, NC', when: 'December 2026' },
  { text: 'Andrea Kindley kept the communication clear and easy to follow throughout the process, and the updates were consistent. Fairway Home Mortgage handled everything in a way that stayed organized, and Andrea Kindley was amazing to work with!', who: 'Jenna Y.', where: 'Davidson, NC', when: 'December 2026' },
];
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
