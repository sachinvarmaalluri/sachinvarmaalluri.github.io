// Theme switch, typed line in the hero, and video loops that play only while visible.
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const btn = document.querySelector('[data-theme-toggle]');
const dark = () => root.dataset.theme === 'dark';
const label = () => btn.setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode');
btn.hidden = false; label();
btn.addEventListener('click', () => { root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch {} label(); });

const typed = document.querySelector('[data-typed]');
if (typed && !calm) {
  const words = JSON.parse(typed.dataset.typed); let w = 0, n = words[0].length, back = true;
  const tick = () => {
    n += back ? -1 : 1; typed.textContent = words[w].slice(0, n) || '\u200b';
    let wait = back ? 45 : 95;
    if (!back && n === words[w].length) { back = true; wait = 2000; } else if (back && n === 0) { back = false; w = (w + 1) % words.length; wait = 350; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2200);
}

const filter = document.querySelector('.filter');
if (filter) {
  filter.hidden = false;
  filter.addEventListener('click', (e) => {
    const area = e.target.dataset.area; if (!area) return;
    filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.target));
    document.querySelectorAll('#projects [data-areas]').forEach((c) => { c.hidden = area !== 'All' && !c.dataset.areas.split(' ').includes(area); });
  });
}

document.querySelectorAll('[data-yt]').forEach((a) => a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`; f.title = a.getAttribute('aria-label'); f.allow = 'autoplay; fullscreen; encrypted-media'; f.className = 'ytframe';
  f.style.height = `${a.offsetHeight}px`; f.referrerPolicy = 'strict-origin-when-cross-origin';
  a.replaceWith(f); f.focus();
}));

const loops = document.querySelectorAll('video[data-loop]');
if (calm) loops.forEach((v) => { v.controls = true; });
else {
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) v.play().catch(() => { v.controls = true; }); else v.pause(); }), { threshold: 0.2 });
  loops.forEach((v) => io.observe(v));
}
