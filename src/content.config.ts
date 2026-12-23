import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const schema = z.object({
  title: z.string(),                 // The H1
  seo: z.string().max(62).optional(), // <title>, when the H1 is too long for one
  short: z.string(),                 // Link label
  description: z.string().max(165),
  answer: z.string(),                // 35 to 75 words. Has to make sense when quoted on its own.
  fits: z.string().optional(),       // Loans only: one line on who it suits
  updated: z.coerce.date(),
  order: z.number(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(z.object({ name: z.string(), url: z.url() })).default([]),
  related: z.array(z.string()).default([]), // "loans/va-loans", "questions/...", "areas/..."
});
const make = (name: string) => defineCollection({ loader: glob({ pattern: '*.md', base: `./src/content/${name}` }), schema });
export const collections = { loans: make('loans'), questions: make('questions'), areas: make('areas') };
