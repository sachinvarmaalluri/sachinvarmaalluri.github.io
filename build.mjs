import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from './site.config.mjs';
import projects from './projects/index.mjs';
import me from './profile.mjs';
import * as t from './lib/pages.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
// Files are updated in place and leftovers removed at the end, so a running preview (or OneDrive) never sees a missing folder.
const walk = (d) => (existsSync(d) ? readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)])) : []);
const kept = new Set();
const put = (from, to) => {
  kept.add(to); mkdirSync(dirname(to), { recursive: true });
  if (!existsSync(to) || statSync(to).size !== statSync(from).size || !readFileSync(to).equals(readFileSync(from))) copyFileSync(from, to);
};
for (const f of walk(join(root, 'public'))) put(f, join(dist, relative(join(root, 'public'), f)));
for (const f of ['styles.css', 'main.js']) put(join(root, 'src', f), join(dist, f));

const write = (path, html) => {
  const file = join(dist, path.endsWith('/') ? path + 'index.html' : path);
  mkdirSync(dirname(file), { recursive: true });
  kept.add(file);
  writeFileSync(file, html);
};
const live = projects.filter((p) => p.status !== 'draft');
const og = me.ogImage ?? live[0].ogImage;
const page = (path, opts) => write(path, t.layout(site, { path, description: site.description, og, ...opts }));

page('/', { title: `${site.name} | Robotics and Autonomous Systems`, body: t.home(site, me, live) });
page('/404.html', { title: `Page not found | ${site.name}`, noindex: true, body: t.notFound() });
for (const p of live) {
  page(`/projects/${p.slug}/`, { title: `${p.seoTitle ?? p.title} | ${site.name}`, description: p.seoDescription ?? p.summary, og: p.ogImage ?? og, type: 'article', body: t.project(site, me, p, live.filter((o) => o !== p)) });
}
const urls = ['/', ...live.map((p) => `/projects/${p.slug}/`)];
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${site.url}${u}</loc></url>`).join('')}</urlset>\n`);
write('/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
write('/.nojekyll', '');
for (const f of walk(dist)) if (!kept.has(f)) rmSync(f, { force: true, maxRetries: 5, retryDelay: 100 });
console.log(`Built ${urls.length + 1} pages into dist/`);
