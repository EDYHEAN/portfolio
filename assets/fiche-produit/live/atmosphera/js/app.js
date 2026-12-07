/* Fiche produit de demain · Fauteuil XL Muzi · Atmosphera · proposition Rhinov */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mq = matchMedia('(max-width:760px)');
const isM = () => mq.matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt2 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const fmt0 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 });
const eur2 = n => fmt2.format(n);
const eur = n => Math.abs(n - Math.round(n)) < .001 ? fmt0.format(Math.round(n)) : fmt2.format(n);
let lookReady = false;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const PRICE = 179, POUF = 49.99, FREE = 75;

/* ---------- données ---------- */
const COL = {
  kaki: { l: 'Vert kaki', s34: 'img/gens/kaki-34.webp', profil: 'img/gens/kaki-profil.webp', duo: 'img/gens/duo-kaki.webp', rate: 4.5, n: '2 avis sur le vert kaki', ref: '207360D', pouf: 'img/produits/pouf-kaki-mini.webp', cut: 'img/produits/pouf-kaki-png.webp', poufN: 'Pouf XL Muzi · vert kaki', poufS: '78 × 61 cm · ★ 4,9/5 (9 avis)' },
  blanc: { l: 'Blanc', s34: 'img/gens/blanc-34.webp', profil: 'img/gens/blanc-profil.webp', duo: 'img/gens/duo-blanc.webp', rate: 4.1, n: '12 avis sur le blanc', ref: '207360A', pouf: 'img/produits/pouf-blanc-mini.webp', cut: 'img/produits/pouf-blanc-png.webp', poufN: 'Pouf XL Muzi · blanc', poufS: '78 × 61 cm · assorti au fauteuil' }
};
const P = {
  pouf: { n: 'Pouf XL "Muzi"', d: 'Vert kaki, 78 x 61 cm', p: 49.99, img: 'pouf-kaki', r: '4,9' },
  tapis: { n: 'Tapis "Nyero"', d: 'Vert kaki, 230 x 160 cm', p: 89.99, img: 'tapis-nyero', r: '5' },
  plaid: { n: 'Plaid fausse fourrure "Orana"', d: 'Noir, 160 x 120 cm', p: 24.99, img: 'plaid-orana', r: '5' },
  solka: { n: 'Canapé "Solka"', d: '3 places, vert kaki', p: 399, img: 'canape-solka', r: '5' },
  zephy: { n: 'Coussin "Zephy"', d: 'Vert kaki, 40 x 40 cm', p: 6.99, img: 'coussin-zephy' },
  solaro: { n: 'Fauteuil "Solaro"', d: 'Velours plissé, jaune moutarde', p: 179, img: 'solaro', r: '4,6' },
  naova: { n: 'Fauteuil "Naova"', d: 'Velours, rose terracotta', p: 149, img: 'naova', r: '4,6' },
  olmeto: { n: 'Rocking-chair "Olmeto"', d: 'Bouclette, blanc', p: 149, img: 'olmeto', r: '5' },
  chiara: { n: 'Fauteuil "Chiara"', d: 'Beige et noir', p: 179, img: 'chiara', r: '4,8' },
  stanis: { n: 'Fauteuil club "Stanis"', d: 'Effet cuir marron', p: 199, img: 'stanis', r: '4,6' },
  mblanc: { n: 'Fauteuil XL "Muzi"', d: 'Blanc', p: 179, img: 'muzi-blanc', r: '4,1', col: 'blanc' },
  mkaki: { n: 'Fauteuil XL "Muzi"', d: 'Vert kaki', p: 179, img: 'muzi-kaki', r: '4,5', col: 'kaki' },
  pkaki: { n: 'Pouf XL "Muzi"', d: 'Vert kaki, 78 x 61 cm', p: 49.99, img: 'pouf-kaki', r: '4,9' },
  pcreme: { n: 'Pouf XL "Muzi"', d: 'Blanc, 78 x 61 cm', p: 49.99, img: 'pouf-blanc' },
  enfant: { n: 'Fauteuil enfant "Muzi"', d: 'Blanc', p: 49.99, img: 'muzi-enfant', badge: 'VERSION ENFANT' },
  jardin: { n: 'Fauteuil de jardin "Muzi"', d: 'Beige', p: 149, img: 'muzi-jardin', badge: 'POUR LE JARDIN' }
};
/* le pouf proposé et la gamme suivent le coloris choisi */
const LISTS = { similar: () => ['solaro', 'naova', 'olmeto', 'chiara', 'stanis'], fbt: () => [poufId(), 'tapis', 'plaid', 'solka', 'zephy'], gamme: () => [state.col === 'blanc' ? 'mkaki' : 'mblanc', 'pkaki', 'pcreme', 'enfant', 'jardin'] };
const poufId = (c = state.col) => c === 'blanc' ? 'pcreme' : 'pkaki';
const LIGHT = [['img/gens/kaki-34.webp', 'De trois quarts'], ['img/gens/kaki-profil.webp', 'De profil'], ['img/gens/a-vivre.webp', 'Lovée dedans'], ['img/gens/chambre-blanc.webp', 'En blanc, dans une chambre'], ['img/gens/ambiance.webp', 'Le coin cocooning'], ['img/gens/duo-kaki.webp', 'Le duo fauteuil + pouf']];
/* un même produit = une même ligne de panier, d'où qu'on l'ajoute */
const SAME = { pkaki: ['pouf', 'kaki'], pcreme: ['pouf', 'blanc'], mblanc: ['muzi', 'blanc'], mkaki: ['muzi', 'kaki'] };

const state = { col: 'kaki', qty: 1, duo: false, cart: [], fav: false, look: [true, true, true] };

/* ---------- toast ---------- */
let toastT;
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
document.addEventListener('click', e => { const el = e.target.closest('[data-toast]'); if (el) { e.preventDefault(); toast(el.dataset.toast); } });

/* =========================================================
   PRÉPAGE → FICHE
   ========================================================= */
const avant = $('#avant'), refonte = $('#refonte');
let busy = false, revealStarted = false;
function animate(dur, fn) { return new Promise(res => { const t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / dur); fn(ease(k)); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); }); }
async function toApres(instant) {
  if (busy) return; busy = true;
  window.scrollTo(0, 0); refonte.setAttribute('aria-hidden', 'false');
  if (instant || reduce) { document.body.classList.remove('is-avant'); document.body.classList.add('shown'); startReveal(); busy = false; return; }
  document.body.classList.add('tx'); refonte.style.opacity = 0;
  refonte.classList.add('enter'); startReveal();
  const a1 = avant.animate([{ opacity: 1, transform: 'none', filter: 'blur(0px)' }, { opacity: 0, transform: 'scale(1.04)', filter: 'blur(10px)' }], { duration: 750, easing: 'cubic-bezier(.55,0,.8,.2)', fill: 'forwards' });
  const a2 = refonte.animate([{ opacity: 0, transform: 'scale(1.03)', filter: 'blur(12px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 1100, delay: 300, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'both' });
  await a2.finished;
  document.body.classList.remove('is-avant', 'tx'); document.body.classList.add('shown');
  [a1, a2].forEach(a => a.cancel()); refonte.style.opacity = '';
  history.replaceState(null, '', '#refonte');
  setTimeout(() => refonte.classList.remove('enter'), 1600); busy = false;
}
$('#transformBtn').addEventListener('click', () => toApres(false));
document.addEventListener('keydown', e => { if (e.key === 'Enter' && document.body.classList.contains('is-avant') && e.target === document.body) toApres(false); });

/* =========================================================
   APPARITIONS / PARALLAX / COMPTEURS
   ========================================================= */
function startReveal() {
  if (revealStarted) return; revealStarted = true;
  $$('.panel [data-rv]').forEach((el, i) => el.style.setProperty('--i', i));
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in'); io.unobserve(en.target);
    if (en.target.classList.contains('rev-sum')) countUp($('.countup'));
    if (en.target.id === 'baMain') sweep(baMain);
    if (en.target.classList.contains('inf-steps')) $('#tl').classList.add('go');
  }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  $$('.refonte [data-rv]').forEach(el => io.observe(el));
  initSticky();
}
function countUp(el) { if (!el || el.dataset.done) return; el.dataset.done = 1; const to = +el.dataset.to; animate(1300, k => el.textContent = (to * k).toFixed(1).replace('.', ',')); }
const pxImgs = $$('.why-img img');
let pxTick = false;
function parallax() { pxTick = false; if (isM() || reduce) return; const vh = innerHeight; pxImgs.forEach(img => { const r = img.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const c = (r.top + r.height / 2 - vh / 2) / vh; img.style.setProperty('--py', (-c * 40 - 30) + 'px'); }); }
addEventListener('scroll', () => { if (!pxTick) { pxTick = true; requestAnimationFrame(parallax); } }, { passive: true });

/* =========================================================
   COLORIS / DUO / QUANTITÉ
   ========================================================= */
function swapImg(img, src) { if (!img || img.getAttribute('src') === src) return; const pre = new Image(); pre.onload = () => { img.classList.add('swap'); setTimeout(() => { img.src = src; img.classList.remove('swap'); }, 220); }; pre.src = src; }
function setCol(c, user) {
  state.col = c; const d = COL[c];
  $$('#swatches .sw').forEach(b => b.setAttribute('aria-checked', b.dataset.c === c));
  $$('.sb-sw').forEach(b => b.classList.toggle('on', b.dataset.c === c));
  $('#colLbl').textContent = d.l; $('#sbCol').textContent = d.l;
  swapImg($('#studio34'), d.s34); swapImg($('#studioProfil'), d.profil); swapImg($('#sbThumb'), d.s34); swapImg($('#galDuo'), d.duo);
  LIGHT[0][0] = d.s34; LIGHT[1][0] = d.profil; LIGHT[5][0] = d.duo;
  $('#tryCol').textContent = d.l; $$('#trySw .sb-sw').forEach(b => b.classList.toggle('on', b.dataset.c === c));
  const after = c === 'blanc' ? 'img/gens/apres-blanc.webp' : 'img/gens/apres.webp';
  $('#baModalAfter').src = after; if ($('#baMainAfter').getAttribute('src') !== after) swapImg($('#baMainAfter'), after);
  $('#lookAlt').hidden = c === 'blanc';
  renderRails();
  $('#pStars').style.setProperty('--v', d.rate); $('#pRate').textContent = String(d.rate).replace('.', ',') + '/5'; $('#pRateN').textContent = d.n;
  $('#ref').textContent = 'Réf : ' + d.ref;
  $('#duoImg').src = d.cut; $('#sbDuoImg').src = d.cut; $('#duoName').textContent = d.poufN; $('.duo-t small').textContent = d.poufS;
  if (user && isM()) $('#gTrack').scrollTo({ left: 0, behavior: 'smooth' });
  if (user) toast(`Coloris ${d.l.toLowerCase()} sélectionné`, 1600);
}
$('#swatches').addEventListener('click', e => { const b = e.target.closest('.sw'); if (b) setCol(b.dataset.c, true); });
$$('.sb-sw').forEach(b => b.addEventListener('click', () => setCol(b.dataset.c, true)));
function total() { return state.qty * PRICE + (state.duo ? POUF : 0); }
function alma(p) { const base = Math.floor(p / 3 * 100) / 100; const first = p - 2 * base + p * 0.01726; return `${eur2(first)} puis 2 × ${eur2(base)}`; }
let lastTot = 0;
function refresh() {
  const t = total(), lbl = state.duo ? 'Ajouter le duo' : 'Ajouter au panier';
  $('#qtyVal').textContent = $('#sbQtyVal').textContent = state.qty;
  $$('#ctaMain .cta-l>span:first-child, #sbCta .cta-l>span:first-child').forEach(s => s.textContent = lbl);
  $('#ctaTot').textContent = $('#sbTot').textContent = '· ' + eur(t);
  /* le prix de la barre collante suit le pouf coché et la quantité */
  $('#sbPrice').textContent = $('#sbPriceM').textContent = eur(t);
  $('#sbPriceS').textContent = state.duo ? `${state.qty > 1 ? state.qty + ' fauteuils' : 'fauteuil'} + pouf ${eur(POUF)}` : state.qty > 1 ? `${state.qty} × ${eur(PRICE)} · dont ${eur2(5.42 * state.qty)} d'éco-part` : "dont 5,42 € d'éco-part";
  if (lastTot && lastTot !== t) $$('.cta-tot, #sbPrice, #sbPriceM').forEach(s => { s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash'); });
  lastTot = t;
  $('#ppLine').textContent = `4 × ${eur2(t / 4)}`; $('#payInfo').dataset.toast = `Avec alma : ${alma(t)}. Avec PayPal : 4 × ${eur2(t / 4)} sans frais.`;
  $('#duoCard').classList.toggle('on', state.duo); $('#duoCard').setAttribute('aria-pressed', state.duo);
  $$('#sbDuo, #sbDuoM').forEach(b => { b.classList.toggle('on', state.duo); b.setAttribute('aria-pressed', state.duo); });
}
function setDuo(v) { state.duo = v; refresh(); }
$('#duoCard').addEventListener('click', () => setDuo(!state.duo));
$$('#sbDuo, #sbDuoM').forEach(b => b.addEventListener('click', () => setDuo(!state.duo)));
function setQty(q) { state.qty = Math.max(1, Math.min(10, q)); refresh(); }
$('#qty').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) setQty(state.qty + +b.dataset.q); });
$('#sbQty').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) setQty(state.qty + +b.dataset.q); });
refresh();
/* wishlist */
function toggleFav() { state.fav = !state.fav; ['#favBtn', '#hdrFav', '#gFav'].forEach(s => $(s) && $(s).classList.toggle('on', state.fav)); toast(state.fav ? 'Ajouté à votre wishlist' : 'Retiré de votre wishlist', 1800); }
['#favBtn', '#hdrFav', '#gFav'].forEach(s => $(s) && $(s).addEventListener('click', toggleFav));
/* précharge le coloris blanc */
addEventListener('load', () => setTimeout(() => ['blanc-34', 'blanc-profil'].forEach(k => { const i = new Image(); i.src = `img/gens/${k}.webp`; }), 1500));

/* =========================================================
   PANIER
   ========================================================= */
const cartDrawer = $('#cartDrawer');
const muziItem = (q = state.qty, c = state.col) => ({ key: 'muzi-' + c, n: 'Fauteuil XL Muzi', v: COL[c].l, p: PRICE, q, img: COL[c].s34 });
const poufItem = (c = state.col) => ({ key: 'pouf-' + c, n: 'Pouf XL Muzi', v: COL[c].l, p: POUF, q: 1, img: COL[c].pouf });
const prodItem = id => { const s = SAME[id]; if (s) return s[0] === 'muzi' ? muziItem(1, s[1]) : poufItem(s[1]); const p = P[id]; return { key: id, n: p.n.replace(/"/g, ''), v: p.d, p: p.p, q: 1, img: `img/produits/${p.img}.webp` }; };
const inCart = key => state.cart.some(x => x.key === key);
function addItem(it) {
  /* un Muzi ou un pouf blanc au panier : on ne coche plus leur version kaki dans le shop the look */
  if (it.key === 'muzi-blanc') state.look[0] = false; if (it.key === 'pouf-blanc') state.look[1] = false;
  const ex = state.cart.find(x => x.key === it.key); ex ? ex.q += it.q : state.cart.push({ ...it }); renderCart(); const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
function renderCart() {
  const n = state.cart.reduce((a, b) => a + b.q, 0), c = $('#cartCount'), tot = state.cart.reduce((a, b) => a + b.p * b.q, 0);
  c.textContent = n; c.classList.toggle('has', n > 0);
  $('#cartItems').innerHTML = state.cart.length ? state.cart.map(i => `<li><img src="${i.img}" alt=""><div class="ci-t"><b>${i.n}</b><span>${i.v}</span><span>Quantité ${i.q}</span></div><div class="ci-p">${eur2(i.p * i.q)}</div></li>`).join('') : '<li class="cart-empty">Votre panier est vide.</li>';
  $('#cartTotal').textContent = eur2(tot);
  const left = FREE - tot; $('#freeTxt').innerHTML = left > 0 ? `Plus que <b>${eur2(left)}</b> pour la livraison offerte en point relais` : '<b>Livraison offerte</b> en point relais';
  $('#freeBar').style.width = Math.min(100, tot / FREE * 100) + '%'; $('#freeShip').classList.toggle('done', left <= 0);
  /* le pouf proposé est celui du coloris du fauteuil déjà au panier */
  const mc = state.cart.find(x => x.key.startsWith('muzi-')), pid = poufId(mc ? mc.key.slice(5) : state.col);
  const ups = ['plaid', 'zephy', 'tapis', pid].filter(id => !inCart(prodItem(id).key)).slice(0, 3);
  if (lookReady) lookUpd();
  $('#cartUp').innerHTML = ups.map(id => `<li><div class="up-img"><img src="img/produits/${P[id].img}.webp" alt=""><button class="quick" type="button" data-up="${id}" aria-label="Ajouter ${P[id].n}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div><b>${P[id].n.replace(/"/g, '')}</b><span>${eur2(P[id].p)}</span></li>`).join('');
  $('.cart-up').style.display = ups.length ? '' : 'none';
}
$('#cartUp').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (!b) return; addItem(prodItem(b.dataset.up)); okMsg(`${P[b.dataset.up].n.replace(/"/g, '')} ajouté`); });
function okMsg(txt) { const ok = $('#cartOk'); $('#cartOkTxt').textContent = txt; ok.classList.remove('on'); void ok.offsetWidth; ok.classList.add('on'); }
function openDrawer(d) { d.classList.add('on'); d.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; }
function closeDrawer(d) { d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); if (!$('.drawer.on,.modal.on,.lightbox.on')) document.documentElement.style.overflow = ''; }
$$('.drawer,.modal').forEach(d => d.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDrawer(d); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.drawer.on,.modal.on').forEach(closeDrawer); closeLight(); } });
$('#cartBtn').addEventListener('click', () => { $('#cartOk').classList.remove('on'); renderCart(); openDrawer(cartDrawer); });
function buyFlow(btn, items, label) {
  if (btn.classList.contains('loading') || btn.classList.contains('done')) return;
  btn.classList.add('loading');
  setTimeout(() => { btn.classList.remove('loading'); btn.classList.add('done'); items.forEach(addItem); setTimeout(() => { okMsg(label); openDrawer(cartDrawer); }, 450); setTimeout(() => btn.classList.remove('done'), 2200); }, 520);
}
const mainItems = () => state.duo ? [muziItem(), poufItem()] : [muziItem()];
const mainLabel = () => state.duo ? (state.qty > 1 ? `${state.qty} fauteuils et 1 pouf Muzi ajoutés` : 'Le duo Muzi est dans votre panier') : (state.qty > 1 ? `${state.qty} fauteuils Muzi ajoutés` : 'Fauteuil XL Muzi ajouté');
$('#ctaMain').addEventListener('click', e => buyFlow(e.currentTarget, mainItems(), mainLabel()));
$('#sbCta').addEventListener('click', e => buyFlow(e.currentTarget, mainItems(), mainLabel()));
renderCart();

/* =========================================================
   BARRE D'ACHAT / HEADER
   ========================================================= */
(() => {
  const hdr = $('.hdr'), root = document.documentElement;
  const setH = () => root.style.setProperty('--hdrH', hdr.offsetHeight + 'px');
  new ResizeObserver(setH).observe(hdr); setH();
  const upd = () => hdr.classList.toggle('mini', scrollY > 40 && !isM());
  addEventListener('scroll', upd, { passive: true }); mq.addEventListener('change', upd); upd();
  /* panneau collé sans scroll interne (comme FDS). S'il est plus haut que l'écran, il défile
     avec la page jusqu'à ce que son bas soit visible, puis il colle */
  const panel = $('#panel');
  const setTop = () => { if (isM()) { panel.style.top = ''; return; } panel.style.top = Math.min(hdr.offsetHeight + 20, innerHeight - panel.offsetHeight - 16) + 'px'; };
  new ResizeObserver(setTop).observe(hdr); new ResizeObserver(setTop).observe(panel);
  addEventListener('resize', setTop); mq.addEventListener('change', setTop); setTop();
})();
/* la barre arrive quand le bouton du panneau est passé, et s'efface là où la page a déjà son propre bouton d'achat */
function initSticky() {
  const bar = $('#stickybar'); let ctaVis = true, ctaAbove = false, ftrVis = false; const quiet = new Set();
  const upd = () => { const show = !document.body.classList.contains('is-avant') && !ftrVis && !ctaVis && ctaAbove && !quiet.size; bar.classList.toggle('on', show); bar.setAttribute('aria-hidden', !show); document.body.classList.toggle('sb-on', show); };
  new IntersectionObserver(([en]) => { ctaVis = en.isIntersecting; ctaAbove = en.boundingClientRect.top < 0; upd(); }).observe($('#ctaMain'));
  new IntersectionObserver(([en]) => { ftrVis = en.isIntersecting; upd(); }).observe($('#ftr'));
  const qio = new IntersectionObserver(es => { es.forEach(en => en.isIntersecting ? quiet.add(en.target.id) : quiet.delete(en.target.id)); upd(); }, { threshold: .25 });
  ['look', 'tryon'].forEach(id => qio.observe($('#' + id)));
  mq.addEventListener('change', upd);
}

/* =========================================================
   GALERIE (carrousel mobile, lightbox desktop, vidéo)
   ========================================================= */
const gTrack = $('#gTrack'), nSlides = $$('.g-tile', gTrack).length;
function gUpd() { const i = Math.round(gTrack.scrollLeft / (gTrack.clientWidth || 1)); $('#gCount').textContent = `${Math.min(i + 1, nSlides)}/${nSlides}`; $('#gProg').style.width = (100 / nSlides) + '%'; $('#gProg').style.transform = `translateX(${i * 100}%)`; }
gTrack.addEventListener('scroll', () => requestAnimationFrame(gUpd), { passive: true }); gUpd();
$$('[data-goto]').forEach(a => a.addEventListener('click', e => { if (!isM()) return; e.preventDefault(); gTrack.scrollTo({ left: gTrack.clientWidth * +a.dataset.goto, behavior: 'smooth' }); }));
let lbI = 0;
function openLight(i) { if (isM()) return; lbI = (i + LIGHT.length) % LIGHT.length; const img = $('#lbImg'); img.style.opacity = 0; img.onload = () => img.style.opacity = 1; img.src = LIGHT[lbI][0]; $('#lbC').textContent = `${LIGHT[lbI][1]} · ${lbI + 1}/${LIGHT.length}`; $('#lightbox').classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
function closeLight() { if (!$('#lightbox').classList.contains('on')) return; $('#lightbox').classList.remove('on'); if (!$('.drawer.on,.modal.on')) document.documentElement.style.overflow = ''; }
gTrack.addEventListener('click', e => { const f = e.target.closest('[data-light]'); if (f) openLight(+f.dataset.light); });
$('#lightbox').addEventListener('click', e => { if (e.target.closest('.prev')) openLight(lbI - 1); else if (e.target.closest('.next')) openLight(lbI + 1); else if (e.target.closest('[data-close]') || e.target.id === 'lightbox') closeLight(); });
document.addEventListener('keydown', e => { if (!$('#lightbox').classList.contains('on')) return; if (e.key === 'ArrowRight') openLight(lbI + 1); if (e.key === 'ArrowLeft') openLight(lbI - 1); });
const vid = $('#vid'), vidBtn = $('#vidBtn'); let vidUser = null;
const vPlay = () => { const p = vid.play(); if (p) p.catch(() => {}); $('#gVideo').classList.add('playing'); };
const vPause = () => { vid.pause(); $('#gVideo').classList.remove('playing'); };
vidBtn.addEventListener('click', () => { vidUser = vid.paused; vid.paused ? vPlay() : vPause(); });
new IntersectionObserver(([en]) => { if (reduce || vidUser === false) return; en.isIntersecting ? vPlay() : vPause(); }, { threshold: .5 }).observe($('#gVideo'));

/* =========================================================
   VISIONNEUSE 3D (64 images de la vidéo 360°)
   ========================================================= */
const viewer = $('#viewer'), stage = $('#vStage'), frameImg = $('#vFrame'), N = 64;
const frames = []; let loaded = 0, vVisible = false, lastTouch = 0, vel = 0, dragging = false;
function preload() { if (frames.length) return; for (let i = 1; i <= N; i++) { const im = new Image(); im.decoding = 'async'; im.onload = () => loaded++; im.src = `img/360/f${String(i).padStart(3, '0')}.webp`; frames.push(im); } }
function show(i) { const k = ((Math.round(i) % N) + N) % N; const im = frames[k]; if (im && im.complete) frameImg.src = im.src; }
new IntersectionObserver(([en]) => { vVisible = en.isIntersecting; if (vVisible) preload(); }, { rootMargin: '500px' }).observe(stage);
let accF = 0, lastT = 0;
function loop(t) {
  const dt = lastT ? t - lastT : 16; lastT = t;
  if (vVisible && !viewer.classList.contains('cotes-on') && !dragging) {
    if (Math.abs(vel) > .02) { accF += vel * dt / 16; vel *= .94; }
    else if (!reduce && t - lastTouch > 3000 && loaded > N * .8) accF += dt / 90;
    show(accF);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
let px = 0, pStart = 0, lastX = 0, lastMove = 0;
stage.addEventListener('pointerdown', e => { if (viewer.classList.contains('cotes-on')) return; dragging = true; stage.classList.add('grab'); stage.setPointerCapture(e.pointerId); px = lastX = e.clientX; pStart = accF; vel = 0; lastMove = performance.now(); lastTouch = performance.now(); viewer.classList.add('touched'); });
stage.addEventListener('pointermove', e => { if (!dragging) return; const now = performance.now(); accF = pStart - (e.clientX - px) / (isM() ? 4 : 6); vel = -(e.clientX - lastX) / (isM() ? 4 : 6) / Math.max(1, (now - lastMove) / 16); lastX = e.clientX; lastMove = now; show(accF); lastTouch = now; });
const endDrag = () => { if (!dragging) return; dragging = false; stage.classList.remove('grab'); lastTouch = performance.now(); };
stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
stage.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { accF -= 2; vel = 0; lastTouch = performance.now(); show(accF); } if (e.key === 'ArrowRight') { accF += 2; vel = 0; lastTouch = performance.now(); show(accF); } });
$$('[data-vtab]').forEach(b => b.addEventListener('click', () => { $$('[data-vtab]').forEach(x => x.classList.toggle('on', x === b)); viewer.classList.toggle('cotes-on', b.dataset.vtab === 'cotes'); }));
$('#specMore').addEventListener('click', e => { const dl = $('.spec'); dl.classList.toggle('all'); e.currentTarget.classList.toggle('open', dl.classList.contains('all')); e.currentTarget.firstChild.textContent = dl.classList.contains('all') ? 'MOINS DE DÉTAILS ' : 'TOUTE LA FICHE TECHNIQUE (10) '; });

/* =========================================================
   AVANT / APRÈS (curseur)
   ========================================================= */
function baInit(el) {
  let on = false; el._touched = false;
  const set = p => { p = Math.max(0, Math.min(100, p)); el.style.setProperty('--p', p + '%'); $('.ba-knob', el).setAttribute('aria-valuenow', Math.round(p)); el._p = p; };
  const at = x => { const r = el.getBoundingClientRect(); set((x - r.left) / r.width * 100); };
  el.addEventListener('pointerdown', e => { on = true; el._touched = true; el.setPointerCapture(e.pointerId); at(e.clientX); });
  el.addEventListener('pointermove', e => { if (on) at(e.clientX); });
  el.addEventListener('pointerup', () => on = false); el.addEventListener('pointercancel', () => on = false);
  $('.ba-knob', el).addEventListener('keydown', e => { if (e.key === 'ArrowLeft') set(el._p - 5); if (e.key === 'ArrowRight') set(el._p + 5); });
  el._set = set; set(50);
}
const baMain = $('#baMain'), baModal = $('#baModal'); baInit(baMain); baInit(baModal);
function sweep(el) { if (reduce || el._touched) return; const pts = [50, 16, 84, 50]; let i = 0; const next = () => { if (i >= pts.length - 1 || el._touched) return; const a = pts[i], b = pts[i + 1]; i++; animate(i === 1 ? 900 : 1200, k => el._set(a + (b - a) * k)).then(() => setTimeout(next, 140)); }; setTimeout(next, 500); }

/* =========================================================
   SHOP THE LOOK
   ========================================================= */
const LOOK = [{ key: 'muzi-kaki', n: 'Fauteuil XL Muzi', d: 'Vert kaki · l.119 × P.110 cm', r: '★ 4,5/5', p: PRICE, img: 'img/gens/kaki-34.webp', cover: true }, { key: 'pouf-kaki', n: 'Pouf XL Muzi', d: 'Vert kaki · 78 × 61 cm', r: '★ 4,9/5', p: POUF, img: 'img/produits/pouf-kaki.webp' }, { key: 'tapis', n: 'Tapis Nyero', d: 'Vert kaki · 230 × 160 cm', r: '★ 5/5', p: 89.99, img: 'img/produits/tapis-nyero.webp' }];
$('#lookList').innerHTML = LOOK.map((l, i) => `<li><button type="button" class="look-row on" data-look="${i}" aria-pressed="true"><i class="num">${i + 1}</i><span class="lv${l.cover ? ' cover' : ''}"><img src="${l.img}" alt=""></span><span class="lt"><b>${l.n}</b><small>${l.d}</small><small>${l.r}</small></span><b class="lp">${eur(l.p)}</b><span class="cbx"><svg viewBox="0 0 24 24"><path d="M5 12.5 9.5 17 19 7"/></svg></span></button></li>`).join('');
const lookOn = i => state.look[i] && !inCart(LOOK[i].key);
function lookUpd() {
  const sel = LOOK.map((l, i) => lookOn(i)), n = sel.filter(Boolean).length, t = LOOK.reduce((a, l, i) => a + (sel[i] ? l.p : 0), 0), all = LOOK.every((l, i) => sel[i] || inCart(l.key));
  $('#lookTot').textContent = eur2(t);
  $('#lookN').textContent = n ? `${n} pièce${n > 1 ? 's' : ''}${t >= FREE ? ' · livraison offerte en point relais' : ''}` : (LOOK.every(l => inCart(l.key)) ? 'Tout le look est déjà dans votre panier' : 'Cochez au moins une pièce');
  $('#lookCta').disabled = !n;
  $('#lookCta .cta-l').textContent = n === 3 ? 'Ajouter le look au panier' : n && all ? 'Compléter le look' : n ? `Ajouter ${n} pièce${n > 1 ? 's' : ''} au panier` : 'Ajouter au panier';
  $$('.look-row').forEach((b, i) => { const done = inCart(LOOK[i].key); b.classList.toggle('on', sel[i]); b.classList.toggle('done', done); b.setAttribute('aria-pressed', sel[i]); b.disabled = done; $('.lp', b).textContent = done ? 'Déjà dans votre panier' : eur(LOOK[i].p); });
  $$('.spot').forEach((s, i) => s.classList.toggle('off', !sel[i] && !inCart(LOOK[i].key)));
}
$('#lookList').addEventListener('click', e => { const b = e.target.closest('[data-look]'); if (!b || b.disabled) return; const i = +b.dataset.look; state.look[i] = !state.look[i]; lookUpd(); });
$$('.spot').forEach(s => { s.addEventListener('mouseenter', () => $$('.look-row')[+s.dataset.spot].classList.add('hl')); s.addEventListener('mouseleave', () => $$('.look-row')[+s.dataset.spot].classList.remove('hl')); s.addEventListener('click', () => { const r = $$('.look-row')[+s.dataset.spot]; r.classList.add('hl'); r.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => r.classList.remove('hl'), 1400); }); });
$('#lookAlt').addEventListener('click', () => { setCol('blanc', false); $('#hero').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => toast('Le Muzi en blanc : cochez le pouf assorti pour le duo.', 2800), 500); });
$('#lookCta').addEventListener('click', e => { const its = []; if (lookOn(0)) its.push(muziItem(1, 'kaki')); if (lookOn(1)) its.push(poufItem('kaki')); if (lookOn(2)) its.push(prodItem('tapis')); if (its.length) buyFlow(e.currentTarget, its, its.length === 3 ? 'Le coin cocooning est dans votre panier' : `${its.length} pièce${its.length > 1 ? 's' : ''} ajoutée${its.length > 1 ? 's' : ''}`); });
lookReady = true; lookUpd();

/* =========================================================
   CARROUSELS
   ========================================================= */
const cardHTML = id => { const p = P[id]; return `<article class="card"${p.col ? ` data-col="${p.col}"` : ''}><div class="card-img"><img src="img/produits/${p.img}.webp" alt="${p.n.replace(/"/g, '')}" loading="lazy">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}<button class="quick" type="button" data-add="${id}" aria-label="Ajouter ${p.n.replace(/"/g, '')} au panier"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></button></div><div class="card-t"><h3>${p.n.replace(/"/g, '')}</h3><b>${eur(p.p)}</b></div><div class="card-s"><p>${p.d}</p>${p.r ? `<span>★ ${p.r}/5</span>` : ''}</div></article>`; };
function renderRails() { $$('[data-list]').forEach(rail => { const ids = LISTS[rail.dataset.list](); if (rail.dataset.ids === ids.join()) return; rail.dataset.ids = ids.join(); rail.innerHTML = ids.map(cardHTML).join(''); }); }
renderRails();
$$('[data-list]').forEach(rail => {
  const sec = rail.closest('section'), prog = $('.rail-prog i', sec), nav = $$('[data-rail]', sec);
  const upd = () => { const max = rail.scrollWidth - rail.clientWidth, r = rail.clientWidth / rail.scrollWidth; if (prog) { prog.style.width = Math.min(100, r * 100) + '%'; prog.style.transform = `translateX(${max > 0 ? rail.scrollLeft / max * (1 / r - 1) * 100 : 0}%)`; } if (nav[0]) { nav[0].disabled = rail.scrollLeft < 8; nav[1].disabled = rail.scrollLeft > max - 8; } };
  rail.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); setTimeout(upd, 300);
  nav.forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * 340, behavior: 'smooth' })));
  rail.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (b) { const id = b.dataset.add; addItem(prodItem(id)); b.classList.add('added'); toast(`${P[id].n.replace(/"/g, '')} ajouté au panier`); setTimeout(() => b.classList.remove('added'), 1800); return; }
    const c = e.target.closest('[data-col]'); if (c) { setCol(c.dataset.col, false); $('#hero').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => toast(`Le Muzi en ${COL[c.dataset.col].l.toLowerCase()}, c'est ici : même prix, même douceur.`, 2600), 500); }
  });
});

/* =========================================================
   ACCORDÉONS
   ========================================================= */
document.addEventListener('click', e => {
  const h = e.target.closest('.acc-h'); if (h) h.parentElement.classList.toggle('open');
  const f = e.target.closest('.ftr-h'); if (f && isM()) f.parentElement.classList.toggle('open');
});

/* =========================================================
   ESSAI iA
   ========================================================= */
const tryModal = $('#tryModal'); let scanTimer;
function tryStep(n) { $$('.mo-step', tryModal).forEach(s => s.classList.toggle('on', +s.dataset.step === n)); $$('#moSteps i').forEach((d, i) => d.classList.toggle('on', i < Math.min(n, 3))); }
document.addEventListener('click', e => { if (e.target.closest('[data-open-try]')) { tryStep(1); openDrawer(tryModal); } });
$('#trySample').addEventListener('click', () => tryStep(2));
$('#tryFile').addEventListener('change', () => { toast('Pour la démonstration, on part de la pièce d’exemple.', 3000); tryStep(2); });
$('#trySw').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) setCol(b.dataset.c, false); });
$('#tryGo').addEventListener('click', () => {
  tryStep(3); const msgs = ['On mesure la pièce…', 'On repère le coin libre près de la fenêtre…', `On pose le Muzi ${COL[state.col].l.toLowerCase()} et son pouf…`, 'On ajuste la lumière et les ombres…', 'C’est prêt.'];
  const t = $('#scanT'), p = $('#scanProg'); let i = 0; t.textContent = msgs[0]; p.style.width = '0%';
  clearInterval(scanTimer); const t0 = performance.now();
  scanTimer = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / 4200); p.style.width = (k * 100) + '%'; const j = Math.min(msgs.length - 1, Math.floor(k * (msgs.length - .01))); if (j !== i) { i = j; t.style.opacity = 0; setTimeout(() => { t.textContent = msgs[i]; t.style.opacity = 1; }, 150); }
    if (k >= 1) { clearInterval(scanTimer); setTimeout(() => { $('#tryAddDuo').textContent = `Ajouter le duo · ${eur2(PRICE + POUF)}`; $('#tryAddOne').textContent = `Le fauteuil seul · ${eur2(PRICE)}`; baModal._touched = false; tryStep(4); baModal._set(50); sweep(baModal); }, 400); } }, 60);
});
/* deux boutons explicites, rien de pré-sélectionné */
function tryAdd(duo) {
  const c = state.col, its = (duo ? [muziItem(1, c), poufItem(c)] : [muziItem(1, c)]).filter(it => !inCart(it.key));
  its.forEach(addItem); closeDrawer(tryModal);
  setTimeout(() => { okMsg(!its.length ? 'Déjà dans votre panier' : duo && its.length === 2 ? 'Le duo Muzi est dans votre panier' : its[0].n + ' ajouté'); openDrawer(cartDrawer); }, 350);
}
$('#tryAddDuo').addEventListener('click', () => tryAdd(true));
$('#tryAddOne').addEventListener('click', () => tryAdd(false));
$('#tryAgain').addEventListener('click', () => tryStep(1));

/* =========================================================
   CHAT iA
   ========================================================= */
const chat = $('#chatDrawer'), log = $('#chatLog'), sugg = $('#chatSugg');
const QA = [
  { q: 'Combien de temps pour qu’il gonfle ?', a: 'Il voyage compressé sous vide. Comptez 72 heures en moyenne pour qu’il reprenne sa forme, parfois un peu plus : nos clients parlent d’une petite semaine pour le volume final. Le conseil : asseyez-vous dedans et tapotez-le, ça l’aide.' },
  { q: 'Il passe dans un escalier étroit ?', a: 'Il arrive compressé dans un colis bien plus compact que le fauteuil, donc beaucoup plus simple à monter chez vous. Pensez quand même à vérifier que portes, escalier et ascenseur laissent passer le colis. Une fois déballé, il mesure 119 cm de large, 110 cm de profondeur et 75 cm de haut.' },
  { q: 'Kaki ou blanc avec un parquet clair ?', a: 'Les deux marchent très bien. Le vert kaki réchauffe un parquet clair et apporte la touche de couleur du moment, le blanc garde la pièce lumineuse et douce. Le mieux, c’est encore de le voir chez vous.', act: ['Le voir chez moi avec l’iA', 'try'] },
  { q: 'Il est déhoussable ?', a: 'Non, il n’est pas déhoussable. Pour l’entretien, un chiffon doux pour le dépoussiérer, et en cas de tache, une éponge légèrement humide avec un peu de savon, en frottant doucement.' }];
let chatInit = false;
function addMsg(who, html) { const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
function botSay(text, act) {
  return new Promise(res => {
    const ty = addMsg('bot', '<span class="typing"><i></i><i></i><i></i></span>'); ty.style.padding = '0';
    setTimeout(() => { ty.style.padding = ''; ty.textContent = ''; const words = text.split(' '); let i = 0;
      const tick = () => { ty.textContent = words.slice(0, ++i).join(' '); log.scrollTop = log.scrollHeight; if (i < words.length) setTimeout(tick, reduce ? 0 : 28); else { if (act) { const b = document.createElement('button'); b.className = 'btn btn-cta act'; b.textContent = act[0]; b.onclick = () => { closeDrawer(chat); setTimeout(() => { tryStep(1); openDrawer(tryModal); }, 300); }; ty.appendChild(b); } res(); } };
      tick(); }, 700 + Math.random() * 400);
  });
}
function renderSugg() { sugg.innerHTML = QA.filter(x => !x.done).map(x => `<button type="button">${x.q}</button>`).join(''); }
async function ask(q) {
  sugg.innerHTML = ''; addMsg('me', q.replace(/</g, '&lt;'));
  const hit = QA.find(x => x.q === q || x.q.toLowerCase().includes(q.toLowerCase().slice(0, 16)));
  if (hit) { hit.done = true; await botSay(hit.a, hit.act); }
  else await botSay('Bonne question. Dans la version finale, je réponds à partir de la fiche produit, des avis clients et du stock. Pour la démonstration, essayez une des questions proposées.');
  renderSugg();
}
async function openChat(q) { openDrawer(chat); if (!chatInit) { chatInit = true; await botSay('Bonjour ! Je connais le fauteuil XL Muzi par cœur : dimensions, livraison compressée, entretien. Une question ?'); renderSugg(); } if (q) ask(q); }
document.addEventListener('click', e => { if (e.target.closest('[data-open-chat]')) openChat(); });
sugg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatInput').value.trim(); if (!v) return; $('#chatInput').value = ''; ask(v); });

/* ---------- démarrage ---------- */
if (/[?&]qa/.test(location.search)) document.documentElement.classList.add('qa');
toApres(true);
})();
