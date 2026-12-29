// Local preview with rebuild on save: npm run dev
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync, watch } from 'node:fs';
import { pipeline } from 'node:stream';
import { extname, join, normalize } from 'node:path';
import { spawnSync } from 'node:child_process';
const root = process.cwd(), dist = join(root, 'dist'), port = Number(process.env.PORT || 4173);
const build = () => spawnSync(process.execPath, ['build.mjs'], { stdio: 'inherit' });
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf' };
// pipeline closes the file even if the browser cancels, so rebuilds are never blocked
const send = (file, res) => pipeline(file, res, () => {});
build();
let timer;
for (const d of ['projects', 'lib', 'src', 'public', 'profile.mjs', 'site.config.mjs']) watch(join(root, d), { recursive: !d.endsWith('.mjs') }, () => { clearTimeout(timer); timer = setTimeout(build, 200); });
createServer((req, res) => {
  try {
  let f = join(dist, normalize(decodeURIComponent(req.url.split('?')[0])));
  if (!f.startsWith(dist)) { res.writeHead(403).end(); return; }
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  const ok = existsSync(f); if (!ok) f = join(dist, '404.html');
  const size = statSync(f).size, h = { 'content-type': types[extname(f)] || 'application/octet-stream', 'accept-ranges': 'bytes' };
  const r = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  if (ok && r) { const s = +r[1], e = r[2] ? +r[2] : size - 1; res.writeHead(206, { ...h, 'content-range': `bytes ${s}-${e}/${size}`, 'content-length': e - s + 1 }); send(createReadStream(f, { start: s, end: e }), res); }
  else { res.writeHead(ok ? 200 : 404, { ...h, 'content-length': size }); send(createReadStream(f), res); }
  } catch { if (!res.headersSent) res.writeHead(503, { 'retry-after': '1' }); res.end(); } // a file changed mid-request
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
