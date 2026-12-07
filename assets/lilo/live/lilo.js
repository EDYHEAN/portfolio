// Lilo · landing produit en images pré-rendues (Cycles) lues au scroll · proto Rhinov Studio pour Maisons du Monde
import Lenis from 'lenis';

const MDM = 'https://www.maisonsdumonde.com/FR/fr/p/';
const Q = new URLSearchParams(location.search);
const V = '?v=52'; // contre le cache après chaque export
if (Q.has('clean')) document.body.classList.add('clean');
// téléphone / tablette : images allégées (seq-m : 1280 px, une image sur deux sauf le tour) ; ?mobile pour forcer
const MQ = matchMedia('(max-width: 820px), (pointer: coarse)');
const MOB = Q.has('mobile') || MQ.matches;
// on passe d'un format à l'autre (inspecteur, fenêtre redimensionnée) : on recharge en gardant l'endroit du scroll
MQ.addEventListener('change', () => { if (Q.has('mobile')) return; try { sessionStorage.setItem('liloG', String(G)); } catch (e) {} location.reload(); });
const DIR = MOB || window !== top ? 'seq-m' : 'seq';
if (MOB) document.documentElement.classList.add('mob');

/* ------------------------------------------------------------------ données */
const MATS = { trame: 'Tissu tramé', bouclette: 'Bouclette', velours: 'Velours effet usé', cuir: 'Cuir de vache' };
const SOFAS = [
  { id: 'ecru',   nom: 'Écru',             mat: 'bouclette', hex: '#e1d9d1', prix: 1199, note: '4,6', avis: 17,  url: 'canape-nuage-3-4-places-ecru-lilo-243045.htm', pouf: 'pouf-nuage-ecru-lilo-243046.htm' },
  { id: 'sable',  nom: 'Beige sable',      mat: 'trame',     hex: '#d2ccc4', prix: 1199, note: '4,7', avis: 314, url: 'canape-nuage-3-4-places-beige-sable-lilo-223233.htm', pouf: 'pouf-nuage-beige-sable-lilo-238463.htm' },
  { id: 'gris',   nom: 'Gris clair chiné', mat: 'trame',     hex: '#babab9', prix: 1199, note: '4,7', avis: 30,  url: 'canape-nuage-3-4-places-gris-clair-chine-lilo-230371.htm', pouf: 'pouf-nuage-gris-clair-lilo-243043.htm' },
  { id: 'bleu',   nom: 'Bleu nuit',        mat: 'bouclette', hex: '#34404f', prix: 1199, note: '4,7', avis: 29,  url: 'canape-nuage-3-4-places-bleu-nuit-lilo-238614.htm', pouf: 'pouf-nuage-bleu-nuit-lilo-238618.htm' },
  { id: 'latte',  nom: 'Beige latte',      mat: 'velours',   hex: '#b8a394', prix: 1199, note: '4,8', avis: 9,   url: 'canape-nuage-3-4-places-beige-latte-effet-vieilli-240-cm-lilo-252412.htm', pouf: null },
  { id: 'kaki',   nom: 'Vert kaki',        mat: 'velours',   hex: '#55492b', prix: 1199, note: '4,7', avis: 44,  url: 'canape-nuage-3-4-places-vert-kaki-effet-vieilli-lilo-238613.htm', pouf: 'pouf-nuage-vert-kaki-effet-vieilli-lilo-238619.htm' },
  { id: 'cognac', nom: 'Cognac',           mat: 'velours',   hex: '#683923', prix: 1199, note: '5',   avis: 11,  url: 'canape-nuage-3-4-places-coloris-cognac-effet-vieilli-lilo-247909.htm', pouf: null },
  { id: 'camel',  nom: 'Camel',            mat: 'cuir',      hex: '#773c18', prix: 2499, note: '4,5', avis: 4,   url: 'canape-nuage-3-4-places-en-cuir-de-vache-camel-lilo-249692.htm', pouf: null },
];
const POUF_PRIX = 399;
const eur = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sstep = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const lin = (g, a, b) => clamp((g - a) / (b - a));

/* ------------------------------------------------------------------ le film : un seul plan-séquence, découpé en fichiers
   Les plans ne sont que des paquets d'images (chargement au fil du scroll) : les numéros d'image sont globaux et se suivent
   sans coupure (tools/seq_lilo.py, puis seq_decor.py pour la fin). g = chapitre + avancée ; F(g) = numéro d'image global,
   une seule courbe monotone et lisse (cubique de Fritsch-Carlson) : la vitesse ne saute jamais entre deux chapitres. */
const PLANS = [
  { seq: 'hero', f0: 1 }, { seq: 'enfonce', f0: 91 }, { seq: 'dessous', f0: 201 }, { seq: 'matiere', f0: 306 },
  { seq: 'dims', f0: 471 }, { seq: 'pouf', f0: 551 }, { seq: 'tour', f0: 651 }, { seq: 'decor', f0: 747 },
];
const TOUR = { f0: 651, n: 96 }; // tour complet, départ et arrivée en douceur (angle = 360 · lisse(i / (n - 1)))
// repères (g, image) : là où le film doit en être à chaque moment du scroll
const ANCH = [
  [0, 1], [0.88, 78], [1.0, 94], [1.12, 128], [1.92, 194], [2.02, 206], [2.35, 246], [2.62, 270], [2.97, 304],
  [3.2, 340], [3.3, 353], [3.95, 468], [4.06, 486], [4.16, 495], [4.5, 518], [4.96, 550], [5.9, 646], [6.05, 653],
  [6.9, 744], [7.0, 748], [7.8, 896],
];
const F_END = () => { const d = SEQ.decor; return d.n ? 747 + d.n - 1 : 746; };
const monotone = (() => { // tangentes de Fritsch-Carlson
  const n = ANCH.length, x = ANCH.map(a => a[0]), y = ANCH.map(a => a[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (!d[i]) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return g => {
    if (g <= x[0]) return y[0]; if (g >= x[n - 1]) return y[n - 1];
    let i = 0; while (g > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (g - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return y[i] * (2 * t3 - 3 * t2 + 1) + h * m[i] * (t3 - 2 * t2 + t) + y[i + 1] * (3 * t2 - 2 * t3) + h * m[i + 1] * (t3 - t2);
  };
})();
const filmF = g => Math.min(F_END(), monotone(g));

const SEQ = {};
for (const p of PLANS) SEQ[p.seq] = { name: p.seq, f0: p.f0, n: 0, frames: [], json: null, asked: false, ready: false, loaded: 0 };
const planOf = F => { let p = PLANS[0]; for (const q of PLANS) if (F >= q.f0) p = q; return SEQ[p.seq]; };

function loadSeq(name, onProgress) {
  const q = SEQ[name]; if (q.asked) return q.promise; q.asked = true;
  q.promise = fetch(`${DIR}/${name}/seq.json` + V).then(r => r.ok ? r.json() : null).then(j => {
    if (!j) return q;
    q.json = j; q.n = j.frames; q.step = j.step || 1;
    const all = [], tot = Math.ceil((j.frames - 1) / q.step) + 1;
    for (let i = 1; i <= j.frames; i++) {
      if ((i - 1) % q.step && i !== j.frames) { q.frames.push(null); continue; } // image sautée (version mobile)
      const im = new Image(); im.decoding = 'async';
      all.push(new Promise(res => { im.onload = im.onerror = () => { if (im.decode) im.decode().catch(() => {}); q.loaded++; onProgress && onProgress(q.loaded / tot); res(); }; }));
      im.src = `${DIR}/${name}/f${String(i).padStart(4, '0')}.webp` + V; q.frames.push(im);
    }
    q.ready = true;
    return Promise.all(all).then(() => q);
  }).catch(() => q);
  return q.promise;
}

/* ------------------------------------------------------------------ canvas */
const cv = $('seq'), cx = cv.getContext('2d');
const ov = $('over'), ox = ov.getContext('2d');
let W = 0, H = 0, DPR = 1, last = '';
let fit = { x: 0, y: 0, w: 1, h: 1 }; // où tombe l'image 16:9 dans la fenêtre (en px CSS)
let lastW = 0, maxH = 0;
const PORT = () => MOB && innerHeight > innerWidth * 1.1; // mise en page portrait
function resize() {
  W = innerWidth; H = MOB ? maxH : innerHeight;
  if (MOB) for (const c of [cv, ov]) c.style.height = H + 'px';
  // au-delà de la définition des rendus (1920 × 1080) on peindrait des pixels pour rien
  DPR = Math.max(1, Math.min(devicePixelRatio || 1, 2, Math.max(1920 / W, 1080 / H)));
  for (const c of [cv, ov]) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); }
  cx.imageSmoothingQuality = 'high';
  last = '';
}
// portrait : on cadre le mobilier (pas l'image) à ~90 % de la largeur, centre vertical réglé par chapitre
const YM = [[0, 0.46], [0.9, 0.5], [1.6, 0.5], [2.05, 0.44], [2.95, 0.46], [3.25, 0.5], [3.95, 0.5], [4.1, 0.44], [4.95, 0.46], [5.1, 0.52], [5.95, 0.5], [6.1, 0.42], [6.95, 0.42], [7.15, 0.38]];
function yMob(g) { let i = 0; while (i < YM.length - 2 && g > YM[i + 1][0]) i++; const [a, ya] = YM[i], [b, yb] = YM[i + 1]; return ya + (yb - ya) * sstep((g - a) / (b - a)); }
function mobFit(c, iw, ih, g) {
  const z = clamp(0.9 / Math.max(0.05, c[2]), 1, 2.2), s = W / iw * z, w = iw * s, h = ih * s;
  let x = W / 2 - c[0] * w; x = Math.min(0, Math.max(W - w, x)); // jamais de bord d'image visible sur les côtés
  fit = { x, y: H * yMob(g) - c[1] * h, w, h };
}
function computeFit(iw, ih, shift) {
  const s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s;
  fit = { x: (W - w) / 2 + shift * W, y: (H - h) / 2, w, h };
}
const P = (pt) => [fit.x + pt[0] * fit.w, fit.y + pt[1] * fit.h]; // point normalisé du rendu -> px

/* ------------------------------------------------------------------ scroll */
const secs = [...document.querySelectorAll('#track .sec')];
let starts = [], lens = [];
function layout() {
  if (MOB) { // on ne recalcule que si la largeur change (rotation), pas quand la barre d'adresse apparaît
    if (innerWidth === lastW && innerHeight <= maxH) return;
    if (innerWidth !== lastW) maxH = 0;
    lastW = innerWidth; maxH = Math.max(maxH, innerHeight);
  }
  const vh = MOB ? maxH : innerHeight, P0 = PORT(); let y = 0; starts = []; lens = [];
  for (const s of secs) { const h = +((P0 && s.dataset.vhm) || s.dataset.vh) / 100 * vh; s.style.height = h + 'px'; starts.push(y); lens.push(h); y += h; }
  resize();
}
layout(); addEventListener('resize', layout);
function scrollToG(g) {
  const i = Math.min(secs.length - 1, Math.floor(g)); const f = g - i;
  return starts[i] + f * (i === secs.length - 1 ? lens[i] - innerHeight : lens[i]);
}
function gFromScroll(y) {
  for (let i = secs.length - 1; i >= 0; i--) {
    if (y >= starts[i]) {
      const L = i === secs.length - 1 ? Math.max(1, lens[i] - innerHeight) : lens[i];
      return i + Math.min(1, (y - starts[i]) / L);
    }
  }
  return 0;
}
history.scrollRestoration = 'manual';
// au doigt : scroll natif du téléphone (plus fluide qu'un scroll lissé) ; à la molette / trackpad : Lenis
const lenis = MOB ? { raf() {}, get scroll() { return scrollY; }, scrollTo(y, o) { scrollTo({ top: y, behavior: o && o.immediate ? 'auto' : 'smooth' }); } }
  : new Lenis({ lerp: 0.075, wheelMultiplier: 0.85, virtualScroll: (d) => window === top || !(d.deltaY > 0 ? lenis.targetScroll >= lenis.limit - 1 : d.deltaY < 0 && lenis.targetScroll <= 0) });

const dotsEl = $('dots');
['Lilo', 'Moelleux', 'Dessous', 'Matière', 'Dimensions', 'Pouf', 'Le tour', 'Chez vous'].forEach((n, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.title = n; b.setAttribute('aria-label', n);
  b.onclick = () => lenis.scrollTo(scrollToG(i + (i ? 0.3 : 0)), { duration: 2.2 });
  dotsEl.appendChild(b);
});

/* ------------------------------------------------------------------ textes pilotés par le scroll */
const tEls = [...document.querySelectorAll('.t')].map(el => { const [a, b] = el.dataset.g.split(',').map(Number); return { el, a, b }; });
function updTexts(g) {
  for (const t of tEls) {
    const fin = 0.09; let o = 0, y = 0;
    if (g >= t.a - fin && g <= t.b + fin) {
      const i = Math.min(1, (g - (t.a - fin)) / fin), out = Math.min(1, ((t.b + fin) - g) / fin);
      o = Math.min(i, out); y = (1 - i) * 40 - (1 - out) * 40;
      if (t.a <= 0.001) { o = out; y = -(1 - out) * 40; }
    }
    o = clamp(o);
    t.el.style.opacity = o.toFixed(3);
    t.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
    t.el.classList.toggle('live', o > 0.6);
  }
}

/* ------------------------------------------------------------------ ciel + mer de nuages (héro) */
const skyEl = $('sky'), cBack = $('cloudsBack'), cFront = $('cloudsFront');
const CLOUDS = [];
{
  let seed = 7; const R = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const add = (par, x, y, w, op, depth) => {
    const im = new Image(); im.className = 'cl'; im.alt = ''; im.src = `nuages/nuage${Math.floor(R(0, 6))}.webp` + V;
    im.style.left = x + 'vw'; im.style.top = y + 'vh'; im.style.width = w + 'vw'; im.style.opacity = op;
    par.appendChild(im); CLOUDS.push({ im, depth, drift: R(-1, 1) });
  };
  for (let i = 0; i < 6; i++) add(cBack, R(-20, 100), R(8, 30), R(30, 46), R(0.45, 0.7), 0.2);   // loin dans le ciel
  for (let i = 0; i < 16; i++) { const d = i / 15; add(cBack, R(-25, 105), 55 + d * 30 + R(-4, 4), 30 + d * 30, R(0.8, 1), 0.4 + d); } // mer de nuages
  add(cFront, -14, 74, 46, 0.6, 2.2); add(cFront, 70, 78, 42, 0.55, 2.4); // premier plan
}
const RB = (a, b) => a + Math.random() * (b - a);
const birdsEl = $('birds');
const AILE = ['M-11 -6 Q-5 -7 0 0 Q5 -7 11 -6', 'M-11 3 Q-5 -1 0 0 Q5 -1 11 3'];
function volee() {
  setTimeout(volee, RB(8000, 14000));
  if (CALME || document.hidden || G > 0.5) return;
  const f = document.createElement('div'); f.className = 'flock' + (Math.random() < 0.35 ? ' rtl' : '');
  f.style.top = RB(9, 30).toFixed(1) + 'vh'; f.style.animationDuration = RB(15, 22).toFixed(1) + 's';
  const n = Math.floor(RB(2, 6)), base = RB(18, 28);
  for (let i = 0; i < n; i++) {
    const b = document.createElement('div'), s = base * RB(0.75, 1.15), d = RB(0.42, 0.62).toFixed(2);
    b.className = 'bird';
    b.style.cssText = `left:${(-i * RB(20, 34)).toFixed(0)}px;top:${(i ? RB(-18, 18) : 0).toFixed(0)}px;animation-duration:${RB(1.6, 2.6).toFixed(1)}s;animation-delay:-${RB(0, 2).toFixed(1)}s`;
    b.innerHTML = `<svg width="${s.toFixed(0)}" height="${(s * 0.45).toFixed(0)}" viewBox="-12 -7 24 11"><path fill="none" stroke="rgba(44,54,68,.62)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${AILE[0]}"><animate attributeName="d" dur="${d}s" begin="-${RB(0, 0.6).toFixed(2)}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" values="${AILE[0]};${AILE[1]};${AILE[0]}"/></path></svg>`;
    f.appendChild(b);
  }
  f.addEventListener('animationend', e => { if (e.target === f) f.remove(); });
  birdsEl.appendChild(f);
}
setTimeout(volee, 1500);
function updSky(g) {
  const o = 1 - sstep(lin(g, 0.5, 0.92));
  skyEl.style.opacity = o.toFixed(3); cFront.style.opacity = (o * (1 - sstep(lin(g, 0.2, 0.6)))).toFixed(3);
  skyEl.style.visibility = o > 0.001 ? '' : 'hidden';
  if (o <= 0.001) return;
  for (const c of CLOUDS) c.im.style.transform = `translate3d(${(c.drift * g * 6).toFixed(2)}vw,${(-g * 10 * c.depth).toFixed(2)}vh,0)`;
}

/* ------------------------------------------------------------------ étiquettes (vue éclatée) et cotes */
const labelsEl = $('labels');
function label(text, cls = '') { const d = document.createElement('div'); d.className = 'lab ' + cls; d.innerHTML = `<span class="lt">${text}</span>`; labelsEl.appendChild(d); return d; }
const LAB_EX = {
  mousse: label(MOB ? '1' : 'Mousse 32 kg/m³ et fibres', MOB ? 'num' : ''), ressorts: label(MOB ? '2' : 'Ressorts Nosag en acier', MOB ? 'num' : ''),
  structure: label(MOB ? '3' : 'Structure en pin et contreplaqué', MOB ? 'num' : ''), pieds: label(MOB ? '4' : 'Pieds en hévéa peint', MOB ? 'num' : ''),
};
const LAB_DIM = { w: label('240 cm', 'dim'), h: label('76 cm', 'dim'), d: label('102 cm', 'dim'), s: label('assise 45 cm', 'dim') };
function hideLabels() { for (const l of [...Object.values(LAB_EX), ...Object.values(LAB_DIM)]) l.style.opacity = 0; }
function place(el, xy, o) { el.style.transform = `translate3d(${xy[0].toFixed(1)}px,${xy[1].toFixed(1)}px,0)`; el.style.opacity = o.toFixed(3); }

function drawOverlays(q, k, g) {
  const pts = q.json && q.json.points; if (!pts) return;
  if (q.name === 'dessous') {
    const e = q.json.eclate ? q.json.eclate[k] : 0, o = sstep((e - 0.6) / 0.4);
    for (const n in LAB_EX) if (pts[n]) place(LAB_EX[n], P(pts[n][k]), o);
    if (PORT()) { const lis = $('mLeg').children; for (let i = 0; i < lis.length; i++) { const on = g > 2.25 + i * 0.13; lis[i].classList.toggle('on', on); LAB_EX[lis[i].dataset.n].classList.toggle('on', on); } }
  }
  if (q.name === 'dims') {
    // image locale 24 = vue de face (arrêt jusqu'à 48), puis la caméra tourne : les cotes suivent, puis s'effacent
    const grow = sstep((k - 20) / 22), o = 1 - sstep((k - 60) / 14);
    if (o <= 0 || grow <= 0) return;
    ox.save(); ox.scale(DPR, DPR); ox.strokeStyle = `rgba(29,29,31,${(0.85 * o).toFixed(3)})`; ox.lineWidth = 1.2;
    const lineTick = (a, b) => {
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const A = [m[0] + (a[0] - m[0]) * grow, m[1] + (a[1] - m[1]) * grow], B = [m[0] + (b[0] - m[0]) * grow, m[1] + (b[1] - m[1]) * grow];
      ox.beginPath(); ox.moveTo(A[0], A[1]); ox.lineTo(B[0], B[1]);
      const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * 6, ny = dx / L * 6;
      for (const p of [A, B]) { ox.moveTo(p[0] - nx, p[1] - ny); ox.lineTo(p[0] + nx, p[1] + ny); }
      ox.stroke(); return m;
    };
    const off = { w: [0, -18], h: [40, 0], d: [54, 22], s: [-62, 0] };
    for (const n of PORT() ? ['w'] : ['w', 'h', 'd', 's']) {
      if (!pts[n + '_a']) continue;
      const m = lineTick(P(pts[n + '_a'][k]), P(pts[n + '_b'][k]));
      place(LAB_DIM[n], [m[0] + off[n][0], m[1] + off[n][1]], o * sstep((k - 34) / 10));
    }
    ox.restore();
  }
}

/* ------------------------------------------------------------------ le tour : on fait glisser pour tourner */
let tourOff = 0, drag = null;
cv.addEventListener('pointerdown', e => { if (!document.body.classList.contains('tour')) return; drag = { x: e.clientX, o: tourOff }; cv.setPointerCapture(e.pointerId); document.body.classList.add('grabbing'); });
let tourV = 0;
cv.addEventListener('pointermove', e => {
  if (!drag) return;
  const n = drag.o - (e.clientX - drag.x) * (MOB ? 0.45 : 0.35); tourV = n - tourOff; tourOff = n; last = '';
  if (Math.abs(e.clientX - drag.x) > 12) document.body.classList.add('tourne');
});
const endDrag = () => { drag = null; document.body.classList.remove('grabbing'); if (!MOB) tourV = 0; };
cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);

/* ------------------------------------------------------------------ fin : coloris (une image fixe par coloris, seq/fin/<id>.webp) */
const FIN = {};
let sofa = SOFAS[0];
const swInt = $('swInt');
function buildSw() {
  swInt.innerHTML = ''; let prev = null;
  for (const s of SOFAS.filter(s => FIN[s.id])) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.title = s.nom;
    b.style.setProperty('--c', s.hex); b.dataset.id = s.id; b.dataset.mat = s.mat;
    if (prev && prev !== s.mat) b.classList.add('sep'); prev = s.mat;
    b.classList.toggle('on', s === sofa);
    b.onclick = e => { e.stopPropagation(); setSofa(s); };
    swInt.appendChild(b);
  }
}
for (const s of SOFAS) { const im = new Image(); im.onload = () => { FIN[s.id] = im; buildSw(); }; im.src = `seq/fin/${s.id}.webp` + V; } // fin en pleine déf même sur mobile : le salon y est zoomé
let finFrom = null, finT = 1;
function setSofa(s) {
  if (s !== sofa) { finFrom = FIN[sofa.id] || null; finT = 0; }
  sofa = s;
  for (const b of swInt.querySelectorAll('.sw')) b.classList.toggle('on', b.dataset.id === s.id);
  $('intColor').textContent = `${MATS[s.mat]} · ${s.nom}`;
  $('intPrice').textContent = eur(s.prix);
  $('intNote').textContent = s.pouf ? '' : 'Pouf non disponible dans ce coloris';
  $('ctaInt').href = MDM + s.url;
  $('topPrice').textContent = eur(s.prix); $('topCta').href = MDM + s.url;
  last = '';
}
$('ctaSofa').href = MDM + SOFAS[0].url; $('ctaPouf').href = MDM + SOFAS[0].pouf;
$('finRating').textContent = `${SOFAS[0].note}/5 · ${SOFAS[0].avis} avis`;
setSofa(SOFAS[0]);
fetch('brand/mdm.svg').then(r => r.text()).then(s => { $('mdmLogo').innerHTML = s; }).catch(() => {});

/* ------------------------------------------------------------------ dessin */
const lisse = t => t * t * t * (t * (t * 6 - 15) + 10);
function invLisse(u) { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (lisse(m) < u) a = m; else b = m; } return (a + b) / 2; }
function tourShift(g) { return -0.12 * sstep(lin(g, 5.86, 6.06)) * (1 - sstep(lin(g, 6.8, 6.98))); }
function tourDrag(g) { return sstep(lin(g, 6.04, 6.16)) * (1 - sstep(lin(g, 6.72, 6.88))); } // le glisser s'efface avant le raccord
const CALME = matchMedia('(prefers-reduced-motion: reduce)').matches;
function floatY(g) { // le canapé nuage flotte doucement avant de se poser
  const amp = CALME ? 0 : 1 - sstep(lin(g, 0.2, 0.75)); if (amp <= 0) return 0;
  const t = performance.now() / 1000;
  return amp * H * (0.010 * Math.sin(t * 2 * Math.PI / 4.8) + 0.003 * Math.sin(t * 2 * Math.PI / 2.3 + 1.1));
}
function draw(g) {
  let F = filmF(g);
  // tour : on ajoute l'angle du glisser, puis on retrouve l'image correspondante (les angles du rendu suivent lisse())
  const td = tourOff * tourDrag(g);
  if (td && F >= TOUR.f0 && F < TOUR.f0 + TOUR.n) {
    const i = F - TOUR.f0, deg = lisse(i / (TOUR.n - 1)) * 360 + td, u = (((deg % 360) + 360) % 360) / 360;
    F = TOUR.f0 + invLisse(u) * (TOUR.n - 1);
  }
  F = Math.round(F);
  const fy = floatY(g);
  const key = F + '|' + fy.toFixed(1) + '|' + g.toFixed(3) + '|' + finT.toFixed(2) + '|' + W + 'x' + H + '|' + sofa.id;
  if (key === last) return; last = key;
  const q = planOf(F); if (!q.ready || !q.n) { last = ''; return; }
  let k = clamp(F - q.f0, 0, q.n - 1);
  if (q.step > 1 && k !== q.n - 1) k = Math.min(q.n - 1, Math.round(k / q.step) * q.step); // version mobile : image présente la plus proche
  let im = q.frames[k];
  if (!im || !im.complete || !im.naturalWidth) { // pas encore là : la plus proche déjà chargée, sans effacer l'écran
    for (let d = 1; d < q.n && !(im && im.complete && im.naturalWidth); d++) im = q.frames[k - d] || q.frames[k + d];
    if (!im || !im.complete || !im.naturalWidth) { last = ''; return; }
    last = '';
  }
  const fin = q.name === 'decor' && k >= q.n - 1 && FIN[sofa.id];
  if (fin) im = FIN[sofa.id];
  const cad = PORT() && q.json && q.json.cadre && q.json.cadre[k];
  if (cad) mobFit(cad, im.naturalWidth, im.naturalHeight, g); else computeFit(im.naturalWidth, im.naturalHeight, tourShift(g));
  fit.y += fy;
  cx.clearRect(0, 0, cv.width, cv.height); ox.clearRect(0, 0, ov.width, ov.height); hideLabels();
  cx.drawImage(im, fit.x * DPR, fit.y * DPR, fit.w * DPR, fit.h * DPR);
  if (fin && finT < 1 && finFrom) { cx.globalAlpha = 1 - sstep(finT); cx.drawImage(finFrom, fit.x * DPR, fit.y * DPR, fit.w * DPR, fit.h * DPR); cx.globalAlpha = 1; }
  if (cad) { // portrait : haut et bas de l'image fondus dans la page (images à fond plein : matière, salon)
    const y0 = fit.y * DPR, hh = fit.h * DPR, e = hh * 0.16;
    cx.save(); cx.globalCompositeOperation = 'destination-out';
    let gr = cx.createLinearGradient(0, y0, 0, y0 + e); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = gr; cx.fillRect(0, y0 - 1, cv.width, e + 1);
    gr = cx.createLinearGradient(0, y0 + hh, 0, y0 + hh - e); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = gr; cx.fillRect(0, y0 + hh - e, cv.width, e + 1);
    cx.restore();
  }
  drawOverlays(q, k, g);
}

/* ------------------------------------------------------------------ boucle */
let G = 0, Gs = 0;
function preload(g) {
  const a = filmF(Math.max(0, g - 0.4)), b = filmF(g + 1.1);
  for (const p of PLANS) { const q = SEQ[p.seq], end = q.n ? p.f0 + q.n : p.f0 + 400; if (end >= a && p.f0 <= b) loadSeq(p.seq); }
}
function frame(t) {
  lenis.raf(t);
  G = gFromScroll(lenis.scroll);
  // mobile : le scroll reste natif, mais le film suit en douceur (pas de saut d'un cran de molette ou d'un coup de pouce)
  Gs = MOB && Math.abs(G - Gs) < 1.5 ? Gs + (G - Gs) * 0.16 : G;
  if (G < 6.0 || G > 6.9) { tourOff = 0; tourV = 0; }
  else if (!drag && Math.abs(tourV) > 0.02) { tourOff += tourV; tourV *= 0.92; last = ''; } // élan après le glisser
  if (finT < 1) { finT = Math.min(1, finT + 0.04); last = ''; }
  document.body.classList.toggle('tour', G > 6.06 && G < 6.86);
  document.body.classList.toggle('revealed', G > 7.66);
  preload(G); updTexts(G); updSky(G);
  try { draw(Gs); } catch (e) { last = ''; console.warn(e); }
  const ch = Math.min(7, Math.floor(G + 0.5));
  [...dotsEl.children].forEach((b, i) => { b.classList.toggle('on', i === ch); b.classList.toggle('past', i < ch); });
  document.body.classList.toggle('cta-off', G > 5.95);
  requestAnimationFrame(frame);
}

// chargement : le plan de départ et ses voisins d'abord, le reste au fil du scroll
const ldBar = $('ldBar');
let g0 = Q.has('g') ? +Q.get('g') : 0;
try { const sg = sessionStorage.getItem('liloG'); if (sg !== null && !Q.has('g')) g0 = +sg; sessionStorage.removeItem('liloG'); } catch (e) {}
const F0 = filmF(g0), p0 = planOf(F0);
const near = PLANS.filter(p => Math.abs(p.f0 - F0) < 180 && p.seq !== p0.name).map(p => loadSeq(p.seq));
Promise.all([loadSeq(p0.name, p => { ldBar.style.width = (p * 100).toFixed(0) + '%'; }), ...near]).then(() => {
  if (g0) { const y = scrollToG(g0); scrollTo(0, y); lenis.scrollTo(y, { immediate: true }); }
  $('loader').classList.add('done');
  requestAnimationFrame(frame);
  // puis tout le reste du film, un chapitre après l'autre, pour que la fin soit prête quand on y arrive
  PLANS.reduce((pr, p) => pr.then(() => loadSeq(p.seq)), Promise.resolve());
});
