// Post-build checks. Run after `npm run build`, or use `npm test` for both.
// Fails on broken links, weak metadata, invalid JSON-LD, FAQ schema that isn't on the page,
// italics, labels stacked above headings, published rates, and the retired "Fairway Home" name.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(join(d, f.name)) : [join(d, f.name)]));
const pages = walk(root).filter((f) => f.endsWith('.html'));
const errors = [], titles = new Map(), descs = new Map(), linked = new Set(['index.html', '404.html']);
const decode = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (h) => decode(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const html = new Map(pages.map((p) => [relative(root, p), readFileSync(p, 'utf8')]));
const resolve = (href) => { const p = href.split(/[?#]/)[0]; return p === '/' ? 'index.html' : [p.slice(1), p.slice(1) + '.html'].find((c) => existsSync(join(root, c)) && /\.\w+$/.test(c)); };

for (const [name, h] of html) {
  const err = (m) => errors.push(`${name}: ${m}`);
  const title = decode(h.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''), desc = decode(h.match(/<meta name="description" content="(.*?)"/s)?.[1] ?? '');
  const noindex = /content="noindex"/.test(h);
  if (!title) err('no title');
  if (title.length > 62) err(`title is ${title.length} characters`);
  if (desc.length < 60 || desc.length > 165) err(`description is ${desc.length} characters`);
  if (titles.has(title)) err(`title duplicates ${titles.get(title)}`); titles.set(title, name);
  if (descs.has(desc)) err(`description duplicates ${descs.get(desc)}`); descs.set(desc, name);
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) err('needs exactly one h1');
  if (!noindex && !/rel="canonical"/.test(h)) err('no canonical');
  for (const [tag] of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt(=|\s|>)/.test(tag)) err('img without alt');
  for (const [, raw] of h.matchAll(/href="(\/[^"]*)"/g)) {
    const href = decode(raw), target = resolve(href), hash = href.split('#')[1];
    if (!target) { err(`broken link ${href}`); continue; }
    if (target !== name) linked.add(target);
    if (hash && !html.get(target)?.includes(`id="${hash}"`)) err(`missing anchor ${href}`);
  }
  const body = h.slice(h.indexOf('<main')), visible = text(h);
  if (/<(em|i|cite)[\s>]/.test(body) || /font-style:\s*italic/.test(h)) err('italic text');
  if (/text-transform:\s*uppercase/.test(h)) err('uppercase label styling');
  if (/<(p|span|small|div)\b[^>]*>[^<]{1,60}<\/\1>\s*<h[12][\s>]/.test(body)) err('short label directly above a heading');
  if (/—|–/.test(text(body))) err('dash used as punctuation');
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let g; try { g = JSON.parse(j)['@graph']; } catch { err('invalid JSON-LD'); continue; }
    if (g.filter((n) => n['@type'] === 'FAQPage').length > 1) err('more than one FAQPage');
    for (const n of g.filter((n) => n['@type'] === 'FAQPage').flatMap((n) => n.mainEntity))
      for (const s of [n.name, n.acceptedAnswer.text]) if (!visible.includes(s.replace(/\s+/g, ' '))) err(`FAQ schema text not visible: "${s.slice(0, 60)}"`);
    if (process.env.SITE_URL && j.includes('localhost')) err('localhost in structured data');
  }
  if (/\d(\.\d+)?% (APR|interest)|today.s rates|current rates|rates (are|have) (falling|rising|low|high|dropp)/i.test(visible)) err('quotes or predicts rates');
  // Client reviews are quoted word for word, so they may use the old name.
  if (/Fairway Home/.test(text(body.replace(/<blockquote[\s\S]*?<\/blockquote>/g, '')))) err('uses the old "Fairway Home" name');
}
for (const name of html.keys()) if (!linked.has(name)) errors.push(`${name}: no other page links here`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${html.size} pages checked, no problems.`);
