const $ = s => document.querySelector(s);
let io;
function count(el) {
  const m = el.textContent.match(/^(\d+)(.*)$/); if (!m) return;
  const t0 = performance.now();
  (function f(t) { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(+m[1] * p) + m[2]; if (p < 1) requestAnimationFrame(f); })(t0);
}
function watch() {
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.dataset.cnt) count(e.target.querySelector('b'));
  }), { threshold: .15 });
  document.querySelectorAll('.rv').forEach(e => io.observe(e));
}
const LK = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['discord', 'Discord'], ['whatsapp', 'WhatsApp']];
function render(C) {
  document.title = C.logoname + ' — La Familia Clan';
  document.querySelectorAll('[data-k]').forEach(e => e.textContent = C[e.dataset.k] || '');
  $('#l1').textContent = C.logo[0] || ''; $('#l2').textContent = C.logo.slice(1);
  const n = $('#nm'); n.textContent = '';
  [...C.name].forEach((c, i) => { const s = document.createElement('span'); s.textContent = c; s.style.setProperty('--i', i); n.append(s); });
  const g = $('#gal'); g.textContent = '';
  C.photos.forEach((p, i) => { const m = document.createElement('img'); m.src = p; m.alt = C.name + ' garazhdi ' + (i + 1); m.loading = 'lazy'; m.className = 'rv ' + (i % 2 ? 'r' : 'l'); m.onclick = () => { $('#lb img').src = p; $('#lb').classList.add('on'); }; g.append(m); });
  const lk = $('#lk'); lk.textContent = '';
  LK.forEach(([k, l]) => { const v = (C[k] || '').trim(); if (!v) return; let e;
    if (/^https:\/\//.test(v)) { e = document.createElement('a'); e.href = v; e.target = '_blank'; e.rel = 'noopener'; e.textContent = l; }
    else { e = document.createElement('span'); e.textContent = l + ': ' + v; }
    lk.append(e); });
  watch();
}
$('#lb').onclick = () => $('#lb').classList.remove('on');
addEventListener('keydown', e => e.key === 'Escape' && $('#lb').classList.remove('on'));
const hero = $('.hero');
for (let i = 0; i < 16; i++) { const s = document.createElement('span'); s.className = 'ember'; s.style.cssText = `left:${Math.random() * 100}%;animation-duration:${5 + Math.random() * 7}s;animation-delay:${Math.random() * 8}s`; hero.append(s); }
const intro = $('#intro');
const end = () => { intro.classList.add('done'); document.body.classList.add('ready'); setTimeout(() => intro.remove(), 1200); };
const a = setTimeout(() => intro.classList.add('go'), 4000), b = setTimeout(end, 4900);
$('#skip').onclick = () => { clearTimeout(a); clearTimeout(b); end(); };
fetch('/api/data').then(r => r.json()).then(render);
