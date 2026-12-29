// Fails on broken internal links, missing media or alt text, placeholder text, and private data.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist', errors = [];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist), pages = files.filter((f) => f.endsWith('.html'));
for (const f of pages) {
  const h = readFileSync(f, 'utf8'), bad = (m) => errors.push(`${f}: ${m}`);
  const refs = [...h.matchAll(/(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1]);
  for (const s of h.matchAll(/srcset="([^"]+)"/g)) refs.push(...s[1].split(',').map((x) => x.trim().split(' ')[0]));
  for (const r of refs) {
    if (r.startsWith('#')) { if (!h.includes(`id="${r.slice(1)}"`)) bad(`missing anchor ${r}`); }
    else if (r.startsWith('/')) { const p = join(dist, r.split('#')[0]); const t = r.split('#')[0].endsWith('/') ? join(p, 'index.html') : p; if (!existsSync(t)) bad(`broken link ${r}`); else if (r.includes('#') && !readFileSync(t, 'utf8').includes(`id="${r.split('#')[1]}"`)) bad(`missing anchor ${r}`); }
    else if (!/^(https:|mailto:)/.test(r)) bad(`unexpected link ${r}`);
  }
  for (const i of h.match(/<img[^>]*>/g) ?? []) if (!/ alt="/.test(i)) bad(`image without alt: ${i}`);
  if ((h.match(/<h1/g) ?? []).length !== 1) bad('needs exactly one h1');
  if (/lorem|TODO|undefined|\[object/i.test(h)) bad('placeholder or undefined text');
  if (/192\.168|\(\d{3}\) ?\d{3}-\d{4}/.test(h)) bad('private data');
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); if (new Set(ids).size !== ids.length) bad('duplicate id');
}
const mb = files.reduce((a, f) => a + statSync(f).size, 0) / 1e6;
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Checks passed: ${pages.length} pages, ${files.length} files, ${mb.toFixed(1)} MB`);
