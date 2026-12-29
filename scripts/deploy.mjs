// Publishes dist/ to the `main` branch (what GitHub Pages serves).
// Source lives on the `source` branch. Nothing is ever force-pushed.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const env = { ...process.env, GIT_INDEX_FILE: join(process.cwd(), '.git', 'pages-index') };
const git = (...a) => execFileSync('git', a, { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
const remoteHas = git('ls-remote', '--heads', 'origin', 'main');
if (remoteHas) git('fetch', 'origin', 'main');
git('--work-tree=dist', 'add', '-A', '-f', '.');
const tree = git('write-tree');
const parent = remoteHas ? git('rev-parse', 'FETCH_HEAD') : null;
if (parent && git('rev-parse', `${parent}^{tree}`) === tree) { console.log('Site is already up to date.'); process.exit(0); }
const commit = git('commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', 'Publish site');
git('push', 'origin', `${commit}:refs/heads/main`);
console.log('Pushed. GitHub Pages usually updates within a couple of minutes.');
