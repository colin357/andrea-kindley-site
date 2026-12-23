import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { person } from '../data/site';
export const GET: APIRoute = async ({ site }) => {
  const parts: string[] = [`# ${person.name}\n\n${person.summary}`];
  for (const c of ['loans', 'areas', 'questions'] as const)
    for (const e of (await getCollection(c)).sort((a, b) => a.data.order - b.data.order)) {
      const d = e.data;
      parts.push(`# ${d.title}\nURL: ${new URL(`/${c}/${e.id}`, site)}\nAuthor: ${person.team}, NMLS #${person.nmls}\nUpdated: ${d.updated.toISOString().slice(0, 10)}\n\n${d.answer}\n\n${e.body?.trim()}\n\n${d.faqs.map((f) => `## ${f.q}\n${f.a}`).join('\n\n')}\n\nSources:\n${d.sources.map((s) => `- ${s.name}: ${s.url}`).join('\n')}`);
    }
  return new Response(parts.join('\n\n---\n\n'));
};
