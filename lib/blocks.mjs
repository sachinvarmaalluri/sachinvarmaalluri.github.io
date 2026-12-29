// One renderer per block type. Any project page can use any of these.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const img = ({ src, small, w, h, alt, position }, { sizes = '(min-width: 1000px) 700px, 100vw', eager = false } = {}) => {
  const sw = small && small.match(/-(\d+)\.\w+$/)[1];
  return `<img src="${src}"${small ? ` srcset="${small} ${sw}w, ${src} ${w}w" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${esc(alt)}"${position ? ` style="object-position:${position}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};

const cap = (c) => (c ? `<figcaption>${esc(c)}</figcaption>` : '');

export const bars = (rows, max = Math.max(...rows.map((r) => r[1]))) => {
  return `<div class="bars">${rows.map(([l, v, d]) => `<div class="bar"><span>${esc(l)}</span><strong>${esc(d)}</strong><i style="width:${(v / max) * 100}%${v ? '' : ';min-width:0'}"></i></div>`).join('')}</div>`;
};

export const media = (x) => (x.video ? `<video data-loop muted loop playsinline preload="none" poster="${x.poster}" width="${x.w}" height="${x.h}" aria-label="${esc(x.alt)}"><source src="${x.video}" type="video/mp4"></video>` : img(x, { sizes: '(min-width: 800px) 560px, 100vw' }));

// Shows a still from the page itself; YouTube loads only after a click (src/main.js).
export const youtube = (v) => `<a class="yt" data-yt="${v.id}" href="https://youtu.be/${v.id}" target="_blank" rel="noopener" aria-label="${esc(v.label)}">${img(v.image)}<span aria-hidden="true"></span></a><p class="ytlink"><a href="https://youtu.be/${v.id}" target="_blank" rel="noopener">Open on YouTube</a></p>`;

// Two values per row on one 0-100 scale, with every value printed.
export const pairs = (c) => `<figure class="pairs"><figcaption>${esc(c.caption)}</figcaption><p class="key">${c.series.map((s, i) => `<span class="s${i}">${esc(s)}</span>`).join('')}${c.ref ? `<span class="ref">${esc(c.ref[1])} (${c.ref[0]}%)</span>` : ''}</p><table><thead class="sr"><tr><th>${esc(c.rowHead ?? 'Model')}</th>${c.series.map((s) => `<th>${esc(s)}</th>`).join('')}</tr></thead><tbody>${c.rows.map(([l, ...v]) => `<tr><th scope="row">${esc(l)}</th>${v.map((x, i) => `<td class="s${i}"><span class="track"><i style="width:${x}%"></i>${c.ref ? `<b style="left:${c.ref[0]}%"></b>` : ''}</span><span class="val">${c.digits ? x.toFixed(c.digits) : Math.round(x)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></figure>`;

export const blocks = {
  pairs: (b) => pairs(b),
  duo: (b) => `<div class="duo">${b.items.map((d) => `<div><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p>${pairs(d.chart)}</div>`).join('')}</div>`,
  judge: (b) => `<fieldset class="judge"><legend>${esc(b.prompt)}</legend><pre>${esc(b.code)}</pre>${b.options.map(([h, t, ok], i) => `<input type="radio" name="judge" id="judge-${i}" class="${ok ? 'ok' : 'no'}"><label for="judge-${i}"><strong>${esc(h)}</strong><code>${esc(t)}</code><span>Choose this one</span></label>`).join('')}<p class="verdict yes"><strong>${esc(b.right)}</strong> ${esc(b.why)}</p><p class="verdict not"><strong>${esc(b.wrong)}</strong> ${esc(b.why)}</p></fieldset>`,
  watch: (b) => `<div class="watch">${b.items.map((x) => `<div><h3>${esc(x.title)}</h3>${x.video ? youtube(x.video) : `<video controls muted playsinline preload="none" poster="${x.clip.poster}" width="${x.clip.w}" height="${x.clip.h}" aria-label="${esc(x.clip.alt)}"><source src="${x.clip.src}" type="video/mp4"></video><p class="ytlink"><a href="${x.clip.url}" target="_blank" rel="noopener">Full video on LinkedIn</a></p>`}<p>${esc(x.text)}</p></div>`).join('')}</div>`,
  compare: (b) => `<div class="compare">${b.items.map(([h, t]) => `<div><h3>${esc(h)}</h3><pre>${esc(t)}</pre></div>`).join('')}</div>`,
  steps: (b) => `<ol class="steps">${b.items.map(([h, t]) => `<li><strong>${esc(h)}</strong><p>${esc(t)}</p></li>`).join('')}</ol>`,
  strip: (b) => `<div class="strip${b.two ? ' pair' : ''}">${b.items.map((i) => `<figure>${img(i, { sizes: '(min-width: 800px) 260px, 50vw' })}${cap(i.caption)}</figure>`).join('')}</div>`,
  link: (b) => `<p class="center"><a class="btn" href="${b.url}" target="_blank" rel="noopener">${esc(b.label)}</a></p>`,
  text: (b) => `<div class="prose">${b.html}</div>`,
  note: (b) => `<p class="note">${esc(b.text)}</p>`,
  figure: (b) => `<figure${b.narrow ? ' class="medium"' : ''}>${img(b)}${cap(b.caption)}</figure>`,
  split: (b) => `<div class="split${b.clip ? ' narrow' : ''}"><figure>${b.clip ? media(b.clip) : b.video ? youtube(b.video) : img(b.image)}${cap(b.caption)}</figure><div class="points">${b.points.map(([h, t]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div></div>`,
  diagram: (b) => `<figure class="diagram">${b.svg}<ol class="flow">${b.steps
    .map(([where, h, t]) => `<li><span>${esc(where)}</span><strong>${esc(h)}</strong><p>${esc(t)}</p></li>`).join('')}</ol>${cap(b.caption)}</figure>`,
  networks: (b) => `<div class="networks">${b.items.map((n) => `<section><h3>${esc(n.title)}</h3><div class="inputs">${n.inputs
    .map(([h, t, net]) => `<div><strong>${esc(h)}</strong><p>${esc(t)}</p><b>${esc(net)}</b></div>`).join('')}</div><p class="out">${esc(n.output)}</p><p class="big">${esc(n.big)}</p><p class="facts">${esc(n.facts)}</p></section>`).join('')}</div>`,
  priority: (b) => `<ol class="priority">${b.items.map(([k, h, t], i) => `<li class="${k}"><b>${i + 1}</b><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ol><p class="legend">${b.legend
    .map(([k, l]) => `<span class="${k}">${esc(l)}</span>`).join('')}</p>`,
  annotated: (b) => `<div class="annotated"><div class="photo">${img(b)}${b.points
    .map(([x, y], i) => `<span class="pin" style="left:${x}%;top:${y}%" aria-hidden="true">${i + 1}</span>`).join('')}</div><ol>${b.points
    .map(([, , h, t]) => `<li><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join('')}</ol></div>`,
  bars: (b) => `<figure class="bigbars">${bars(b.rows, b.max)}${cap(b.caption)}</figure>`,
  challenges: (b) => `<div class="challenges">${b.items.map((c, i) => `<details${i === 0 ? ' open' : ''}><summary><h3>${esc(c.title)}</h3><span>${esc(c.result)}</span></summary><dl>${['problem', 'diagnosis', 'fix']
    .map((k) => `<div><dt>${k[0].toUpperCase() + k.slice(1)}</dt><dd>${esc(c[k])}</dd></div>`).join('')}</dl></details>`).join('')}</div>`,
  video: (b) => `<figure class="video"><video controls muted playsinline preload="none" poster="${b.poster}" width="${b.w}" height="${b.h}" aria-label="${esc(b.label)}"><source src="${b.src}" type="video/mp4"></video>${cap(b.caption)}</figure>`,
  gallery: (b) => `<div class="gallery">${b.items.map((i) => `<figure style="--r:${(i.w / i.h).toFixed(3)}">${img(i)}${cap(i.caption)}</figure>`).join('')}</div>`,
  table: (b) => `<table><caption>${esc(b.caption)}</caption><tbody>${b.rows.map(([a, v, n]) => `<tr><th scope="row">${esc(a)}</th><td class="num">${esc(v)}</td><td>${esc(n)}</td></tr>`).join('')}</tbody></table>`,
  columns: (b) => `<div class="columns">${b.items.map(([h, t, tech]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}</p>${tech ? `<p class="tech">${esc(tech)}</p>` : ''}</div>`).join('')}</div>`,
  quote: (b) => `<figure class="quote"><p>${esc(b.text)}</p>${cap(b.by)}</figure>`,
  source: (b, p) => (p.github ? `<p><a class="btn" href="${p.github}">View source on GitHub</a></p>` : `<p class="note">${esc(p.sourceNote ?? 'Source code coming soon.')}</p>`),
};

export const renderBlock = (b, p) => {
  if (!blocks[b.type]) throw new Error(`Unknown block type "${b.type}" in project ${p.slug}`);
  return blocks[b.type](b, p);
};
