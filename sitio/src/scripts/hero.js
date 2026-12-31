const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, demo = $('.demo'), stage = $('.stage'), gl = $('#gl'), side = $('.side'), rows = $('.rows'), intro = $('.intro'), skip = $('.skip'), top_ = $('.top');
const tags = $$('.tags a'), links = $$('.side a'), secs = links.map(a => $(a.hash));
const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
const calm = matchMedia('(prefers-reduced-motion:reduce)'), tiny = matchMedia('(max-height:319px)'); // tiny: mucho zoom
const stacked = matchMedia('(max-width:860px) and (orientation:portrait)'), bar = matchMedia('(max-width:860px),(max-height:559px)');
let failed = false, still = false, introEnd = 0, tagsTop = 0;
const setStill = () => { still = failed || calm.matches || tiny.matches; root.classList.toggle('still', still); root.classList.toggle('tiny', tiny.matches); dirty = true; };

const tick = () => $$('.clock').forEach(e => e.textContent = ', ' + new Intl.DateTimeFormat(root.lang === 'en' ? 'en-US' : 'es-CO', { timeZone: 'America/Bogota', hour: 'numeric', minute: '2-digit' }).format(new Date()));
tick(); setInterval(tick, 20000);

let current = -1;
let api = null, shown = 0, last = -1, prev = 0, dirty = true, nightT = +root.classList.contains('night'), nightTo = nightT, w = 0, h = 0;
const progress = () => still ? 0 : seg(-demo.getBoundingClientRect().top, 0, demo.offsetHeight - innerHeight);
setStill();
[calm, tiny, stacked, bar].forEach(q => q.addEventListener('change', setStill));
new ResizeObserver(() => { introEnd = intro.offsetTop + intro.offsetHeight; tagsTop = $('.tags').offsetTop; dirty = true; }).observe(intro);

const modes = $$('.mode');
const paintModes = () => modes.forEach(b => {
  const n = root.classList.contains('night');
  b.textContent = n ? b.dataset.day : b.dataset.night; b.setAttribute('aria-label', n ? b.dataset.toDay : b.dataset.toNight);
});
paintModes();
modes.forEach(b => b.addEventListener('click', () => {
  const n = root.classList.toggle('night'); nightTo = n ? 1 : 0; dirty = true; paintModes();
  try { localStorage.setItem('theme', n ? 'night' : 'day'); } catch {}
}));

// Al cambiar de idioma se conserva la sección en la que estás
const otherIds = { es: ['proyectos', 'servicios', 'habilidades', 'sobre-mi', 'contacto'], en: ['projects', 'services', 'skills', 'about', 'contact'] };
$$('a.lang').forEach(a => a.addEventListener('click', () => {
  const i = links.findIndex(l => l.hasAttribute('aria-current'));
  a.hash = !side.inert && i >= 0 ? otherIds[a.lang][i] : '';
}));

// Capas HTML que acompañan a la escena
function layers(p) {
  const over = still ? scrollY > innerHeight * .75 : p > .955;
  const a = 1 - seg(p, .03, .13);
  intro.style.opacity = a; intro.style.visibility = a ? '' : 'hidden';
  const s = seg(p, .04, .1) * (1 - seg(p, .74, .78));
  skip.style.opacity = s; skip.style.visibility = s ? '' : 'hidden';
  const t = seg(p, .56, .62) * (1 - seg(p, .73, .77));
  tags.forEach(e => {
    e.style.opacity = t; e.style.visibility = t ? '' : 'hidden';
    if (stacked.matches) e.style.transform = '';
    else if (api && t) { const [x, y] = api.anchor(+e.dataset.f); e.style.transform = `translate(${Math.min(x + 26, innerWidth - e.offsetWidth - 16)}px,${y - e.offsetHeight / 2}px)`; }
  });
  const m = still ? +over : seg(p, .93, .975);
  side.style.opacity = m; side.inert = m < .5; side.style.pointerEvents = m < .5 ? 'none' : '';
  gl.style.opacity = still ? +!over : 1 - seg(p, .955, .99);
  top_.classList.toggle('gone', m > .5);
  let k = 0; secs.forEach((e, i) => { if (e.getBoundingClientRect().top < innerHeight * .45) k = i; });
  if (scrollY + innerHeight > root.scrollHeight - 4) k = secs.length - 1;
  links.forEach((l, i) => i === k ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  if (k !== current) {
    current = k;
    const nav = $('.side nav'), b = nav.getBoundingClientRect(), l = links[k].getBoundingClientRect();
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: nav.scrollLeft + l.left - b.left - (b.width - l.width) / 2, behavior: still ? 'auto' : 'smooth' });
  }
}
addEventListener('scroll', () => layers(shown), { passive: true });

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(now - prev, 400); prev = now;
  if (gl.clientWidth !== w || gl.clientHeight !== h) { w = gl.clientWidth; h = gl.clientHeight; tagsTop = $('.tags').offsetTop; api?.resize(w, h); dirty = true; }
  const t = progress(); shown += (t - shown) * (1 - Math.exp(-dt / 120)); if (Math.abs(t - shown) < .0003) shown = t;
  if (nightT !== nightTo) { nightT += Math.sign(nightTo - nightT) * Math.min(Math.abs(nightTo - nightT), dt / 450); api?.setNight(nightT); dirty = true; }
  if (shown === last && !dirty) return;
  last = shown; dirty = false;
  if (api) { api.update(shown, bar.matches ? null : rows.getBoundingClientRect(), stacked.matches ? { top: introEnd + 8, bottom: innerHeight, tags: tagsTop } : null); if (shown < .99) api.render(); }
  layers(shown);
}
layers(0); requestAnimationFrame(frame);

const canPick = () => api && shown > .58 && shown < .74;
stage.addEventListener('pointermove', e => {
  const i = canPick() ? api.pick(e.clientX, e.clientY) : -1;
  if (api?.setHover(i)) { dirty = true; stage.style.cursor = i < 0 ? '' : 'pointer'; tags.forEach(a => a.classList.toggle('on', +a.dataset.f === i)); }
});
stage.addEventListener('click', e => { if (canPick() && !e.target.closest('a')) { const i = api.pick(e.clientX, e.clientY); if (i >= 0) (tags.find(a => +a.dataset.f === i) || $('[data-contact]')).click(); } });
tags.forEach(a => { for (const [ev, i] of [['focus', +a.dataset.f], ['blur', -1], ['pointerenter', +a.dataset.f], ['pointerleave', -1]]) a.addEventListener(ev, () => { if (api?.setHover(i)) dirty = true; }); });

try {
  const [{ createScene }] = await Promise.all([import('./scene.js'),
    document.fonts.load('40px Bungee').catch(() => {}), document.fonts.load('700 40px "Atkinson Hyperlegible Next Variable"').catch(() => {})]);
  api = await createScene(gl, { name: 'ELIAN ORTEGA', ...JSON.parse(gl.dataset.labels) });
  api.setNight(nightT);
  api.resize(gl.clientWidth, gl.clientHeight); dirty = true; if (import.meta.env.DEV) window.hero = api;
} catch (e) {
  console.error(e);
  failed = true; setStill(); $('#msg').hidden = false;
}
