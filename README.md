# Andrea Kindley website

Marketing site for The Andrea Kindley Team, Fairway, Mooresville NC. Built with [Astro](https://astro.build) as static pages.

```bash
npm install
npm run dev     # http://localhost:4321
npm test        # builds, then runs scripts/check.mjs
```

## Settings

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The live address, such as `https://www.example.com`. Canonical links, the sitemap, `robots.txt`, `llms.txt` and structured data use it. On Vercel, the production domain is used if this is missing. |
| `PUBLIC_LEAD_ENDPOINT` | Address that accepts the contact form as a JSON POST. Without it, the form opens an email to Andrea. |

## Where things are

- `src/data/site.ts`: names, phone numbers, licenses, review score and quotes. Change them here only.
- `src/content/loans`, `questions`, `areas`: one Markdown file per guide. Add a file and it appears in the index, the sitemap, `llms.txt` and `llms-full.txt`.
- `src/data/schema.ts`: structured data for Andrea, the branch and the site.
- `src/pages/credits.astro`: photo sources and licenses. Four local photos require this credit.

## Writing rules

- Open every guide with an answer of 35 to 75 words that makes sense when quoted by itself.
- No small labels above headings, no italics, no dashes as punctuation. The check fails the build for these.
- Don't publish rates. Use "Fairway", not "Fairway Home Mortgage", except inside a client's own words.
- Give a source for any figure or rule.

## Figures that expire

| Figure | Page | When to check |
| --- | --- | --- |
| Conforming limit, $855,400 | Jumbo, areas, questions, home | Late November, when FHFA announces the next year |
| FHA floor, $556,010 | FHA, loan limits | December |
| NCHFA income and price limits | Down payment assistance, areas | When NCHFA publishes new ones, last June 15, 2026 |
| Review score and count | `src/data/site.ts`, and the description in `reviews.astro` | Monthly |
| Years of experience | `src/data/site.ts` and pages that say 24 | Yearly |
