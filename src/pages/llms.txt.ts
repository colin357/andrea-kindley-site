import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { person, office, reviews, licenses } from '../data/site';
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const list = async (c: 'loans' | 'questions' | 'areas') =>
    (await getCollection(c)).sort((a, b) => a.data.order - b.data.order).map((i) => `- [${i.data.title}](${u(`/${c}/${i.id}`)}): ${i.data.description}`).join('\n');
  return new Response(`# ${person.team}

> ${person.summary}

- Company: Fairway (Fairway Independent Mortgage Corporation, NMLS #2289)
- NMLS: ${person.nmls} (${person.nmlsRecord})
- Phone: ${person.phone}
- Email: ${person.email}
- Office: ${office.street}, ${office.city}, ${office.region} ${office.zip}
- Licensed in: ${licenses.map(([s]) => s).join(', ')}
- Reviews: ${reviews.score} out of 5 from ${reviews.count} reviews on Experience.com as of ${reviews.asOf} (${person.reviews})

## Loans
${await list('loans')}

## Lake Norman area
${await list('areas')}

## Questions
${await list('questions')}

## More
- [About Andrea and the team](${u('/about')})
- [Calculators: payment, bank statement income, DSCR](${u('/calculators')})
- [Reviews](${u('/reviews')})
- [For Realtors](${u('/realtors')})
- [Contact](${u('/contact')})
- [Full text of every guide](${u('/llms-full.txt')})
`);
};
