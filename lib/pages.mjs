import { esc, img, media, renderBlock } from './blocks.mjs';

const ICON = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3.500a2 2 0 110 4 2 2 0 010-4zM2.300 9h3.400v11.500H2.300zM8.500 9h3.300v1.600c.6-1 1.800-1.900 3.600-1.900 3.500 0 4.300 2.200 4.300 5.200v6.600h-3.400v-5.900c0-1.500-.1-3.100-2-3.100-2 0-2.300 1.500-2.300 3v6H8.500z"/></svg>',
};
const ext = 'target="_blank" rel="noopener"';

export const layout = (site, { path, title, description, og, body, noindex, type = 'website' }) => {
  const url = site.url + path;
  const nav = [['/', 'Home'], ['/#projects', 'Projects'], ['/#education', 'Education'], ['/#skills', 'Skills'], ['/#contact', 'Contact']];
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script>try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){}</script>
<script type="module" src="/main.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><nav aria-label="Main">${site.resume ? `<a class="btn small" href="${site.resume}" ${ext}>Resume</a>` : `<a class="me" href="/">Sachin</a>`}<div class="links">${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div><button type="button" class="theme" data-theme-toggle hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.500a8.500 8.500 0 010 17z" fill="currentColor"/></svg></button></nav></header>
<main id="main">${body}</main>
<footer><p>© ${new Date().getFullYear()} ${esc(site.name)}</p></footer>
</body>
</html>
`;
};

const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const section = (id, title, inner, lead = '') => `<section class="section" id="${id}"><div class="wrap"><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}${inner}</div></section>`;

const contact = (site, me) => section('contact', 'Contact', `<div class="contact"><p class="lead">${esc(me.contact)}</p><p><a class="email" href="mailto:${site.email}">${site.email}</a></p>
<p class="social"><a href="mailto:${site.email}" aria-label="Email">${ICON.mail}</a><a href="${site.linkedin}" ${ext} aria-label="LinkedIn">${ICON.linkedin}</a></p></div>`);

const projectCards = (list) => `<div class="grid three projects${list.length === 1 ? ' solo' : list.length === 2 || list.length === 4 ? ' pairs4' : ''}">${list.map((p) => { const m = p.cardMedia ?? p.cardImage; return `<article class="card project" data-areas="${p.areas.join(' ')}"><div class="top">${media(m)}<span class="pill">${esc(p.tag)}</span>${p.award ? `<span class="badge">${esc(p.awardShort ?? p.award)}</span>` : ''}${m.credit ? `<span class="credit">${esc(m.credit)}</span>` : ''}</div><div class="body"><h3><a href="/projects/${p.slug}/">${esc(p.title)}</a></h3><p class="tagline">${esc(p.tagline)}</p><p>${esc(p.summary)}</p>${chips(p.technologies.slice(0, 4))}<p class="more" aria-hidden="true">Open project</p></div></article>`; }).join('')}</div>`;

// Every project lists its `areas`; the buttons filter the grid (src/main.js) and stay hidden without JavaScript.
const filteredCards = (list) => `<div class="filter" role="group" aria-label="Filter projects" hidden>${['All', 'AI', 'Robotics'].map((a, i) => `<button type="button" data-area="${a}" aria-pressed="${!i}">${a}</button>`).join('')}</div>${projectCards(list)}`;

const overview = (p) => `<div class="grid two">${p.cards.map((c) => `<article class="card project"><div class="top">${media(c.media)}<span class="pill">${esc(c.tag)}</span></div><div class="body"><h3><a href="${c.href}">${esc(c.title)}</a></h3><p>${esc(c.text)}</p>${chips(c.tech)}<p class="more" aria-hidden="true">Jump to this part</p></div></article>`).join('')}</div>`;

export const home = (site, me, projects) => `<section class="hero" id="home"><div class="wrap"><div><h1>${esc(me.greeting)}</h1><p class="typed">${esc(me.typedLead)} <span aria-hidden="true"><b data-typed='${esc(JSON.stringify(me.typed))}'>${esc(me.typed[0])}</b></span><span class="sr">${esc(me.typed.join(', '))}</span></p><p class="intro">${esc(me.intro)}</p>
<p class="actions"><a class="btn" href="#projects">See my work</a>${site.resume ? `<a class="btn ghost" href="${site.resume}" ${ext}>View resume</a>` : ''}<a class="btn ghost" href="${site.linkedin}" ${ext}>LinkedIn</a></p></div>${img(me.hero, { sizes: '(min-width: 821px) 400px, 250px', eager: true })}</div></section>
${section('projects', 'Projects', filteredCards(projects), 'Pick a project to see everything behind it.')}
${section('education', 'Education &amp; Interests', `<div class="grid three">${me.education.map((e) => `<article class="card"><div class="top wide">${e.image ? img(e.image) : `<div class="crest">${e.icon}</div>`}</div><div class="body"><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p><p class="note">${esc(e.note)}</p></div></article>`).join('')}<article class="card"><div class="body"><h3>What I’m interested in</h3>${chips(me.interests)}</div></article></div>`)}
${section('skills', 'Technical Skills', `<div class="grid skills">${me.skills.map((s) => `<article class="card skill">${s.icon}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('')}</div>`)}
${contact(site, me)}`;

export const notFound = () => `<section class="section missing"><div class="wrap"><h1>Page not found</h1><p class="actions"><a class="btn" href="/">Go to the homepage</a></p></div></section>`;

const metrics = (p) => `<dl class="metrics">${p.metrics.map((x) => `<div class="card"><dt>${esc(x.label)}</dt><dd>${esc(x.value)}</dd></div>`).join('')}</dl>`;

export const project = (site, me, p, others) => `<header class="phead"><div class="wrap"><div>${p.award ? `<p class="award">${esc(p.award)}</p>` : ''}<h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p><p class="meta">${esc(p.context)}, ${esc(p.dateLabel)}. ${esc(p.myRole ?? '')}</p>${chips(p.technologies)}${p.github || p.report || p.demo ? `<p class="actions">${p.github ? `<a class="btn" href="${p.github}" ${ext}>Source code</a>` : ''}${p.report ? `<a class="btn" href="${p.report}">Report</a>` : ''}${p.demo ? `<a class="btn" href="${p.demo.url}" ${ext}>${esc(p.demo.label)}</a>` : ''}</p>` : ''}</div>${img(p.image, { sizes: '(min-width: 900px) 480px, 100vw', eager: true })}</div></header>
<div class="wrap">${metrics(p)}</div>
${p.cards ? section('overview', 'What’s inside', overview(p)) : ''}
${p.sections.map((s) => section(s.id, esc(s.title), s.blocks.map((b) => renderBlock(b, p)).join('\n'), s.intro ? esc(s.intro) : '')).join('\n')}
${others.length ? section('more', 'More projects', projectCards(others)) : ''}
${contact(site, me)}`;
