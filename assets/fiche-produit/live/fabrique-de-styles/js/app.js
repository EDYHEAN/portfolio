/* Fiche produit de demain · Copenhague · Fabrique de Styles · proposition Rhinov */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mq = matchMedia('(max-width:760px)');
const isM = () => mq.matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const eur = n => n.toFixed(2).replace('.', ',') + ' €';
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const PRICE = 139.90;

/* ---------- données ---------- */
const TISSUS = [
  { id: 'ivoire', l: 'Ivoire', sw: '706995' }, { id: 'taupe', l: 'Taupe', sw: '706996' },
  { id: 'jaune', l: 'Jaune', sw: '706997' }, { id: 'terracotta', l: 'Terracotta', sw: '706998' },
  { id: 'vert', l: 'Vert', sw: '706999' }, { id: 'noir', l: 'Noir marron', sw: '707000' }];
const PIEDS = [{ id: 'chene', l: 'Effet chêne clair', short: 'chêne clair', img: 'pied-chene' }, { id: 'noyer', l: 'Effet noyer foncé', short: 'noyer foncé', img: 'pied-noyer' }];
const SKU = { ivoire: { chene: '706995', noyer: '707001' }, taupe: { chene: '706996', noyer: '707002' }, jaune: { chene: '706997', noyer: '707003' }, terracotta: { chene: '706998', noyer: '707004' }, vert: { chene: '706999' }, noir: { chene: '707000' } };
const PRODUCTS = [
  { id: 'nola', n: 'Table Nola', d: 'Ronde, placage chêne naturel, Ø 120 cm', p: 649, img: 'table-nola-648100', badge: 'Ça part vite' },
  { id: 'tulipe', n: 'Suspension tulipe', d: 'Fer et lin beige, Ø 70 cm', p: 54.90, img: 'suspension-tulipe-lin-beige-75077' },
  { id: 'kolore', n: 'Tapis Kolore', d: 'Coton et jute écru à franges, 200 × 140 cm', p: 74.90, img: 'tapis-kolore-78682' },
  { id: 'baia', n: 'Buffet Baia', d: 'Bois et cannage, 3 portes, L 115 cm', p: 199, img: 'buffet-baia-626809', badge: 'Bientôt épuisé' },
  { id: 'element', n: 'Banc Element', d: 'Bois et tissu kaki', p: 179.90, img: 'banc-element-79747' },
  { id: 'rivage', n: 'Assiette Rivage', d: 'Faïence rayée sauge, Ø 26 cm', p: 6.95, img: 'assiette-rivage-sauge-719703' }];
const AVANT = { desktop: ['desktop-00', 'desktop-01', 'desktop-02'], mobile: ['mobile-00', 'mobile-01', 'mobile-02', 'mobile-03'] };
const LIGHT = [['img/studio/706995-34.webp', 'De trois quarts'], ['img/studio/706995-profil.webp', 'De profil'], ['img/gens/ambiance.webp', 'Ambiance salle à manger'], ['img/gens/a-vivre.webp', 'La chaise à vivre'], ['img/gens/repas.webp', 'Le repas à 4'], ['img/gens/macro.webp', 'Le tissu de près']];

const state = { tissu: 'ivoire', pied: 'chene', qty: 1, cart: [], fav: false };
const sku = () => SKU[state.tissu][state.pied];

/* ---------- toast ---------- */
let toastT;
function toast(msg, ms = 2600) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);
}
document.addEventListener('click', e => { const el = e.target.closest('[data-toast]'); if (el) { e.preventDefault(); toast(el.dataset.toast); } });

/* =========================================================
   AVANT / APRÈS
   ========================================================= */
const avant = $('#avant'), avantPage = $('#avantPage'), refonte = $('#refonte');
let avantMode = '';
function renderAvant() {
  const m = isM() ? 'mobile' : 'desktop'; if (m === avantMode) return; avantMode = m;
  avantPage.innerHTML = AVANT[m].map((f, i) => `<img src="img/avant/${f}.webp" alt="${i ? '' : 'Fiche produit actuelle de la chaise Copenhague sur fabriquedestyles.com'}" ${i ? 'loading="lazy"' : ''} decoding="async">`).join('');
}


let busy = false, revealStarted = false;
function animate(dur, fn) { return new Promise(res => { const t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / dur); fn(ease(k)); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); }); }

async function toApres(instant) {
  if (busy) return; busy = true;
  window.scrollTo(0, 0);
  refonte.setAttribute('aria-hidden', 'false');
  setSwitch('apres');
  if (instant || reduce) {
    document.body.classList.remove('is-avant'); document.body.classList.add('shown');
    startReveal(); busy = false; return;
  }
  const io = 'cubic-bezier(.65,0,.35,1)', out = 'cubic-bezier(.22,.8,.24,1)';
  const CARD = { transform: 'scale(.9)', borderRadius: '22px', boxShadow: '0 50px 100px -40px rgba(35,43,49,.5)' };
  $('#transformBtn').classList.add('go');
  document.body.classList.add('tx');
  refonte.style.opacity = 0;
  // 1. la fiche actuelle recule et devient une carte
  const a0 = avant.animate([{ transform: 'none', borderRadius: '0px', boxShadow: '0 0 0 0 rgba(0,0,0,0)' }, CARD], { duration: 700, easing: io, fill: 'forwards' });
  await a0.finished;
  // 2. elle s'efface vers le haut pendant que la refonte se pose
  refonte.classList.add('enter'); startReveal();
  const a1 = avant.animate([{ ...CARD, opacity: 1 }, { transform: 'translateY(-7%) scale(.86)', borderRadius: '22px', boxShadow: '0 50px 100px -40px rgba(35,43,49,0)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.55,0,.8,.2)', fill: 'forwards' });
  const a2 = refonte.animate([{ opacity: 0, transform: 'scale(1.035)', filter: 'blur(14px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 1100, delay: 220, easing: out, fill: 'both' });
  await a2.finished;
  document.body.classList.remove('is-avant', 'tx'); document.body.classList.add('shown');
  [a0, a1, a2].forEach(a => a.cancel()); refonte.style.opacity = '';
  $('#transformBtn').classList.remove('go');
  history.replaceState(null, '', '#refonte');
  setTimeout(() => refonte.classList.remove('enter'), 1600);
  busy = false;
}
async function toAvant() {
  if (busy) return; busy = true; setSwitch('avant');
  $('#avantScroll').scrollTop = 0;
  if (reduce) { document.body.classList.add('is-avant'); busy = false; return; }
  const io = 'cubic-bezier(.65,0,.35,1)';
  const CARD = { transform: 'scale(.9)', borderRadius: '22px', boxShadow: '0 50px 100px -40px rgba(35,43,49,.5)', opacity: 1 };
  document.body.classList.add('tx');
  const r1 = refonte.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'none' }, { opacity: 0, filter: 'blur(10px)', transform: 'scale(.98)' }], { duration: 600, easing: io, fill: 'forwards' });
  document.body.classList.add('is-avant');
  const b1 = avant.animate([{ transform: 'translateY(6%) scale(.86)', borderRadius: '22px', opacity: 0, boxShadow: '0 50px 100px -40px rgba(35,43,49,0)' }, CARD], { duration: 650, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'forwards' });
  await b1.finished;
  const b2 = avant.animate([CARD, { transform: 'none', borderRadius: '0px', boxShadow: '0 0 0 0 rgba(0,0,0,0)', opacity: 1 }], { duration: 600, easing: io, fill: 'forwards' });
  await b2.finished;
  [r1, b1, b2].forEach(a => a.cancel());
  document.body.classList.remove('tx');
  history.replaceState(null, '', location.pathname);
  busy = false;
}
function setSwitch(v) { $$('#baSwitch button').forEach(b => b.classList.toggle('on', b.dataset.view === v)); }
$('#transformBtn').addEventListener('click', () => toApres(false));
$('#baSwitch').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.dataset.view === 'avant' ? (document.body.classList.contains('is-avant') || toAvant()) : (document.body.classList.contains('is-avant') && toApres(false)); });
document.addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowRight' && document.body.classList.contains('is-avant') && !document.querySelector('.drawer.on,.modal.on')) toApres(false); });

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
  }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  $$('.refonte [data-rv]').forEach(el => io.observe(el));
  initSticky();
}
function countUp(el) {
  if (!el || el.dataset.done) return; el.dataset.done = 1; const to = +el.dataset.to;
  animate(1300, k => el.textContent = (to * k).toFixed(1).replace('.', ','));
}
const pxImgs = $$('.why-img img:not(.zoomed)');
let pxTick = false;
function parallax() {
  pxTick = false; if (isM() || reduce) return;
  const vh = innerHeight;
  pxImgs.forEach(img => { const r = img.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const c = (r.top + r.height / 2 - vh / 2) / vh; img.style.setProperty('--py', (-c * 40 - 30) + 'px'); });
}
addEventListener('scroll', () => { if (!pxTick) { pxTick = true; requestAnimationFrame(parallax); } }, { passive: true });

/* =========================================================
   COLORIS / QUANTITÉ
   ========================================================= */
const tissuBox = $('#tissus'), piedBox = $('#pieds');
tissuBox.innerHTML = TISSUS.map(t => `<button class="sw" type="button" role="radio" data-t="${t.id}" aria-label="${t.l}" title="${t.l}"><img src="img/swatch/tissu-${t.sw}.webp" alt=""></button>`).join('');
piedBox.innerHTML = PIEDS.map(p => `<button class="sw" type="button" role="radio" data-p="${p.id}" aria-label="${p.l}" title="${p.l}"><img src="img/swatch/${p.img}.webp" alt=""></button>`).join('');
tissuBox.addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; state.tissu = b.dataset.t;
  if (!SKU[state.tissu][state.pied]) { state.pied = 'chene'; toast(`Le tissu ${b.title.toLowerCase()} existe avec les pieds effet chêne clair.`); }
  applyVariant(true); });
piedBox.addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b || b.getAttribute('aria-disabled') === 'true') { if (b) toast('Ce tissu existe uniquement avec les pieds effet chêne clair.'); return; } state.pied = b.dataset.p; applyVariant(true); });

/* vues studio : le rendu du coloris s'il existe, sinon le packshot FDS posé sur le fond studio */
function setStudio(img, s, view, li) {
  const src = `img/studio/${s}-${view}.webp`, tile = img.closest('.g-tile');
  if (img.dataset.src === src) return; img.dataset.src = src;
  const show = (u, fds) => { const pre = new Image(); pre.onload = () => { img.classList.add('swap'); setTimeout(() => { img.src = u; tile.classList.toggle('fds', fds); img.classList.remove('swap'); }, 220); LIGHT[li][0] = u; }; pre.onerror = () => { if (!fds) show(view === '34' ? `img/coloris/${s}.webp` : `img/coloris/${s}-profil.webp`, true); else if (view !== '34') show(`img/coloris/${s}.webp`, true); }; pre.src = u; };
  show(src, false);
}
/* précharge les rendus studio des autres coloris une fois la page posée */
addEventListener('load', () => setTimeout(() => Object.values(SKU).forEach(o => Object.values(o).forEach(k => ['34', 'profil'].forEach(v => { const i = new Image(); i.src = `img/studio/${k}-${v}.webp`; }))), 1500));
function variantLabel() { const t = TISSUS.find(x => x.id === state.tissu), p = PIEDS.find(x => x.id === state.pied); return { t, p }; }
function applyVariant(user) {
  const { t, p } = variantLabel(), s = sku();
  $$('.sw', tissuBox).forEach(b => b.setAttribute('aria-checked', b.dataset.t === state.tissu));
  $$('.sw', piedBox).forEach(b => { b.setAttribute('aria-checked', b.dataset.p === state.pied); b.setAttribute('aria-disabled', !SKU[state.tissu][b.dataset.p]); });
  $('#tissuLbl').textContent = t.l; $('#piedLbl').textContent = p.l;
  const sub = $('#pSub'); sub.style.opacity = 0; setTimeout(() => { sub.textContent = `Tissu ${t.l.toLowerCase()}, pieds en métal ${p.l.toLowerCase()}`; sub.style.opacity = 1; }, 180);
  setStudio($('#studio34'), s, '34', 0); setStudio($('#studioProfil'), s, 'profil', 1);
  $('#stockBadge').classList.toggle('hide', s !== '706995');
  $('#sbThumb').src = `img/coloris/${s}.webp`;
  $('#sbVar').textContent = `Tissu ${t.l.toLowerCase()} · pieds ${p.l.toLowerCase()}`;
  if (user && isM()) $('#gTrack').scrollTo({ left: 0, behavior: 'smooth' });
}
function setQty(q) {
  state.qty = Math.max(1, Math.min(10, q)); $('#qtyVal').value = $('#qtyVal').textContent = state.qty;
  const tot = state.qty * PRICE;
  $('#ctaMain .cta-l').textContent = state.qty > 1 ? `Ajouter ${state.qty} chaises · ${eur(tot)}` : 'Ajouter au panier';
  $('#payLine').textContent = `ou 4 × ${eur(tot / 4)} sans frais avec PayPal`;
  $('#sbPrice').textContent = eur(tot);
}
$('#qty').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) setQty(state.qty + +b.dataset.q); });
applyVariant(false); setQty(1);

/* favoris */
function toggleFav() { state.fav = !state.fav; $('#favBtn').classList.toggle('on', state.fav); $('#hdrFav').classList.toggle('on', state.fav); toast(state.fav ? 'Ajoutée à vos favoris' : 'Retirée de vos favoris', 1800); }
$('#favBtn').addEventListener('click', toggleFav); $('#hdrFav').addEventListener('click', toggleFav);

/* =========================================================
   PANIER
   ========================================================= */
const cartDrawer = $('#cartDrawer');
function mainItem(qty = state.qty, t0 = state.tissu, p0 = state.pied) {
  const t = TISSUS.find(x => x.id === t0), p = PIEDS.find(x => x.id === p0), s = SKU[t0][p0];
  return { key: 'cop-' + s, n: 'Chaise Copenhague', v: `${t.l} · pieds ${p.short}`, p: PRICE, q: qty, img: `img/coloris/${s}.webp` };
}
function prodItem(id) { const p = PRODUCTS.find(x => x.id === id); return { key: p.id, n: p.n, v: p.d, p: p.p, q: 1, img: `img/produits/${p.img}.webp` }; }
function addItem(it) { const ex = state.cart.find(x => x.key === it.key); ex ? ex.q += it.q : state.cart.push({ ...it }); renderCart(); const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
function renderCart() {
  const n = state.cart.reduce((a, b) => a + b.q, 0), c = $('#cartCount');
  c.textContent = n; c.classList.toggle('has', n > 0);
  $('#cartItems').innerHTML = state.cart.length ? state.cart.map(i => `<li><img src="${i.img}" alt=""><div class="ci-t"><b>${i.n}</b><span>${i.v}</span><span>Quantité ${i.q}</span></div><div class="ci-p">${eur(i.p * i.q)}${i.q > 1 ? `<small>${eur(i.p)} l'unité</small>` : ''}</div></li>`).join('') : '<li class="cart-empty">Votre panier est vide.</li>';
  $('#cartTotal').textContent = eur(state.cart.reduce((a, b) => a + b.p * b.q, 0));
  const ups = PRODUCTS.filter(p => ['nola', 'tulipe', 'rivage', 'kolore'].includes(p.id) && !state.cart.some(c => c.key === p.id)).slice(0, 3);
  $('#cartUp').innerHTML = ups.map(p => `<li><div class="up-img"><img src="img/produits/${p.img}.webp" alt=""><button class="quick" type="button" data-up="${p.id}" aria-label="Ajouter ${p.n}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div><b>${p.n}</b><span>${eur(p.p)}</span></li>`).join('');
  $('.cart-up').style.display = ups.length ? '' : 'none';
}
$('#cartUp').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (!b) return; addItem(prodItem(b.dataset.up)); okMsg(`${PRODUCTS.find(p => p.id === b.dataset.up).n} ajouté`); });
function okMsg(txt) { const ok = $('#cartOk'); $('#cartOkTxt').textContent = txt; ok.classList.remove('on'); void ok.offsetWidth; ok.classList.add('on'); }
function openDrawer(d) { d.classList.add('on'); d.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; }
function closeDrawer(d) { d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); if (!$('.drawer.on,.modal.on,.lightbox.on')) document.documentElement.style.overflow = ''; }
$$('.drawer,.modal').forEach(d => d.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDrawer(d); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.drawer.on,.modal.on').forEach(closeDrawer); closeLight(); } });
$('#cartBtn').addEventListener('click', () => { $('#cartOk').classList.remove('on'); renderCart(); openDrawer(cartDrawer); });

function buyFlow(btn, item, label) {
  if (btn.classList.contains('loading') || btn.classList.contains('done')) return;
  btn.classList.add('loading');
  setTimeout(() => {
    btn.classList.remove('loading'); btn.classList.add('done');
    addItem(item);
    setTimeout(() => { okMsg(label); openDrawer(cartDrawer); }, 450);
    setTimeout(() => btn.classList.remove('done'), 2200);
  }, 520);
}
$('#ctaMain').addEventListener('click', e => buyFlow(e.currentTarget, mainItem(), state.qty > 1 ? `${state.qty} chaises Copenhague ajoutées` : 'Chaise Copenhague ajoutée'));
$('#sbCta').addEventListener('click', e => buyFlow(e.currentTarget, mainItem(), state.qty > 1 ? `${state.qty} chaises Copenhague ajoutées` : 'Chaise Copenhague ajoutée'));
renderCart();

/* =========================================================
   BARRE D'ACHAT AU SCROLL
   ========================================================= */
/* header sticky : se resserre au scroll, sa hauteur cale le panneau d'achat */
(() => {
  const hdr = $('.hdr'), root = document.documentElement;
  const setH = () => root.style.setProperty('--hdrH', hdr.offsetHeight + 'px');
  new ResizeObserver(setH).observe(hdr); setH();
  const upd = () => hdr.classList.toggle('mini', scrollY > 40 && !isM());
  addEventListener('scroll', upd, { passive: true }); mq.addEventListener('change', upd); upd();
})();

function initSticky() {
  const bar = $('#stickybar'); let ctaVis = true, ctaAbove = false, ftrVis = false;
  const upd = () => { const show = !document.body.classList.contains('is-avant') && !ftrVis && !ctaVis && (isM() ? true : ctaAbove); bar.classList.toggle('on', show); bar.setAttribute('aria-hidden', !show); document.body.classList.toggle('sb-on', show && !isM()); };
  new IntersectionObserver(([en]) => { ctaVis = en.isIntersecting; ctaAbove = en.boundingClientRect.top < 0; upd(); }).observe($('#ctaMain'));
  new IntersectionObserver(([en]) => { ftrVis = en.isIntersecting; upd(); }).observe($('#ftr'));
  mq.addEventListener('change', upd);
}

/* =========================================================
   GALERIE (carrousel mobile, lightbox desktop)
   ========================================================= */
const gTrack = $('#gTrack'), nSlides = 7;
$('#gSeg').innerHTML = Array.from({ length: nSlides }, () => '<i></i>').join('');
function gUpd() { const i = Math.round(gTrack.scrollLeft / (gTrack.clientWidth || 1)); $('#gCount').textContent = `${Math.min(i + 1, nSlides)}/${nSlides}`; $$('#gSeg i').forEach((s, k) => s.classList.toggle('on', k === i)); }
gTrack.addEventListener('scroll', () => requestAnimationFrame(gUpd), { passive: true }); gUpd();
let lbI = 0;
function openLight(i) { if (isM()) return; lbI = (i + LIGHT.length) % LIGHT.length; const img = $('#lbImg'); img.style.opacity = 0; img.onload = () => img.style.opacity = 1; img.src = LIGHT[lbI][0]; $('#lbC').textContent = `${LIGHT[lbI][1]} · ${lbI + 1}/${LIGHT.length}`; $('#lightbox').classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
function closeLight() { if (!$('#lightbox').classList.contains('on')) return; $('#lightbox').classList.remove('on'); if (!$('.drawer.on,.modal.on')) document.documentElement.style.overflow = ''; }
gTrack.addEventListener('click', e => { const f = e.target.closest('[data-light]'); if (f) openLight(+f.dataset.light); });
$('#lightbox').addEventListener('click', e => { if (e.target.closest('.prev')) openLight(lbI - 1); else if (e.target.closest('.next')) openLight(lbI + 1); else if (e.target.closest('[data-close]') || e.target.id === 'lightbox') closeLight(); });
document.addEventListener('keydown', e => { if (!$('#lightbox').classList.contains('on')) return; if (e.key === 'ArrowRight') openLight(lbI + 1); if (e.key === 'ArrowLeft') openLight(lbI - 1); });

/* =========================================================
   VISIONNEUSE 3D (images de la vidéo 360°)
   ========================================================= */
const viewer = $('#viewer'), stage = $('#vStage'), frameImg = $('#vFrame'), N = 64;
const frames = []; let fi = 0, loaded = 0, vVisible = false, lastTouch = 0, vel = 0, dragging = false;
function preload() { if (frames.length) return; for (let i = 1; i <= N; i++) { const im = new Image(); im.decoding = 'async'; im.onload = () => loaded++; im.src = `img/360/f${String(i).padStart(3, '0')}.webp`; frames.push(im); } }
function show(i) { fi = ((Math.round(i) % N) + N) % N; const im = frames[fi]; if (im && im.complete) frameImg.src = im.src; }
new IntersectionObserver(([en]) => { vVisible = en.isIntersecting; if (vVisible) preload(); }, { rootMargin: '400px' }).observe(stage);
let accF = 0, lastT = 0;
function loop(t) {
  const dt = lastT ? t - lastT : 16; lastT = t;
  if (vVisible && !viewer.classList.contains('cotes-on') && !dragging) {
    if (Math.abs(vel) > .02) { accF += vel * dt / 16; vel *= .94; }
    else if (!reduce && t - lastTouch > 3500 && loaded > N * .8) accF += dt / 70;
    show(accF);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
let px = 0, pStart = 0, lastX = 0, lastMove = 0;
stage.addEventListener('pointerdown', e => { if (viewer.classList.contains('cotes-on')) return; dragging = true; stage.classList.add('grab'); stage.setPointerCapture(e.pointerId); px = lastX = e.clientX; pStart = accF; vel = 0; lastMove = performance.now(); lastTouch = performance.now(); });
stage.addEventListener('pointermove', e => { if (!dragging) return; const now = performance.now(); accF = pStart - (e.clientX - px) / (isM() ? 5 : 7); vel = -(e.clientX - lastX) / (isM() ? 5 : 7) / Math.max(1, (now - lastMove) / 16); lastX = e.clientX; lastMove = now; show(accF); lastTouch = now; });
const endDrag = () => { if (!dragging) return; dragging = false; stage.classList.remove('grab'); lastTouch = performance.now(); };
stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
stage.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { accF -= 2; vel = 0; lastTouch = performance.now(); show(accF); } if (e.key === 'ArrowRight') { accF += 2; vel = 0; lastTouch = performance.now(); show(accF); } });
$$('[data-vtab]').forEach(b => b.addEventListener('click', () => { $$('[data-vtab]').forEach(x => x.classList.toggle('on', x === b)); viewer.classList.toggle('cotes-on', b.dataset.vtab === 'cotes'); }));

/* =========================================================
   AVANT / APRÈS (curseur)
   ========================================================= */
function baInit(el) {
  let on = false; el._touched = false;
  const set = p => { p = Math.max(0, Math.min(100, p)); el.style.setProperty('--p', p + '%'); const k = $('.ba-knob', el); k.setAttribute('aria-valuenow', Math.round(p)); el._p = p; };
  const at = x => { const r = el.getBoundingClientRect(); set((x - r.left) / r.width * 100); };
  el.addEventListener('pointerdown', e => { on = true; el._touched = true; el.setPointerCapture(e.pointerId); at(e.clientX); });
  el.addEventListener('pointermove', e => { if (on) at(e.clientX); });
  el.addEventListener('pointerup', () => on = false); el.addEventListener('pointercancel', () => on = false);
  $('.ba-knob', el).addEventListener('keydown', e => { if (e.key === 'ArrowLeft') set(el._p - 5); if (e.key === 'ArrowRight') set(el._p + 5); });
  el._set = set; set(50);
}
const baMain = $('#baMain'), baModal = $('#baModal'); baInit(baMain); baInit(baModal);
function sweep(el) {
  if (reduce || el._touched) return; const pts = [50, 18, 82, 50];
  let i = 0; const next = () => { if (i >= pts.length - 1 || el._touched) return; const a = pts[i], b = pts[i + 1]; i++; animate(i === 1 ? 900 : 1100, k => el._set(a + (b - a) * k)).then(() => setTimeout(next, 120)); };
  setTimeout(next, 500);
}

/* =========================================================
   CARROUSELS
   ========================================================= */
const rail = $('#relRail');
rail.innerHTML = PRODUCTS.map(p => `<article class="card"><div class="card-img"><img src="img/produits/${p.img}.webp" alt="${p.n}" loading="lazy">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}<button class="quick" type="button" data-add="${p.id}" aria-label="Ajouter ${p.n} au panier"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div><h3>${p.n}</h3><p>${p.d}</p><b>${eur(p.p)}</b></article>`).join('');
rail.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; addItem(prodItem(b.dataset.add)); b.classList.add('added'); toast(`${PRODUCTS.find(p => p.id === b.dataset.add).n} ajouté au panier`); setTimeout(() => b.classList.remove('added'), 1800); });
function railUpd() { const max = rail.scrollWidth - rail.clientWidth, r = rail.clientWidth / rail.scrollWidth, bar = $('#relProg'); bar.style.width = (r * 100) + '%'; bar.style.transform = `translateX(${max > 0 ? rail.scrollLeft / max * (1 / r - 1) * 100 : 0}%)`; const [pv, nx] = $$('[data-rail]'); if (pv) { pv.disabled = rail.scrollLeft < 8; nx.disabled = rail.scrollLeft > max - 8; } }
rail.addEventListener('scroll', () => requestAnimationFrame(railUpd), { passive: true }); addEventListener('resize', railUpd); setTimeout(railUpd, 300);
$$('[data-rail]').forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * 332, behavior: 'smooth' })));

/* =========================================================
   ACCORDÉONS / DIVERS
   ========================================================= */
document.addEventListener('click', e => {
  const h = e.target.closest('.acc-h'); if (h) h.parentElement.classList.toggle('open');
  const f = e.target.closest('.ftr-h'); if (f && isM()) f.parentElement.classList.toggle('open');
  const s = e.target.closest('.spec-g.acc-m'); if (s && isM()) s.classList.toggle('open');
});
$$('.spec-g').forEach(g => g.dataset.t = $('.kick', g).textContent);
$('#descMore').addEventListener('click', e => { const p = $('#descTxt'); p.classList.toggle('clamp'); e.currentTarget.textContent = p.classList.contains('clamp') ? 'Lire la suite' : 'Réduire'; });

/* =========================================================
   ESSAI iA
   ========================================================= */
const tryModal = $('#tryModal'); let tryN = 4, scanTimer;
function tryStep(n) { $$('.mo-step', tryModal).forEach(s => s.classList.toggle('on', +s.dataset.step === n)); $$('#moSteps i').forEach((d, i) => d.classList.toggle('on', i < Math.min(n, 3))); }
document.addEventListener('click', e => { if (e.target.closest('[data-open-try]')) { tryStep(1); openDrawer(tryModal); } });
$('#trySample').addEventListener('click', () => tryStep(2));
$('#tryFile').addEventListener('change', () => { toast('Pour la démonstration, on part de la pièce d’exemple.', 3000); tryStep(2); });
$('#tryN').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; tryN = +b.dataset.n; $$('#tryN button').forEach(x => x.classList.toggle('on', x === b)); });
$('#tryGo').addEventListener('click', () => {
  tryStep(3); const msgs = ['On mesure la pièce…', `On place ${tryN} chaises autour de la table…`, 'On ajuste la lumière et les ombres…', 'C’est prêt.'];
  const t = $('#scanT'), p = $('#scanProg'); let i = 0; t.textContent = msgs[0]; p.style.width = '0%';
  clearInterval(scanTimer); const t0 = performance.now();
  scanTimer = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / 3800); p.style.width = (k * 100) + '%'; const j = Math.min(msgs.length - 1, Math.floor(k * (msgs.length - .01))); if (j !== i) { i = j; t.style.opacity = 0; setTimeout(() => { t.textContent = msgs[i]; t.style.opacity = 1; }, 150); }
    if (k >= 1) { clearInterval(scanTimer); setTimeout(() => { $('#tryAdd').textContent = `Ajouter ${tryN} chaises au panier · ${eur(tryN * PRICE)}`; baModal._touched = false; tryStep(4); baModal._set(50); sweep(baModal); }, 400); } }, 60);
});
$('#tryAdd').addEventListener('click', () => { addItem(mainItem(tryN, 'ivoire', 'chene')); closeDrawer(tryModal); setTimeout(() => { okMsg(`${tryN} chaises Copenhague ajoutées`); openDrawer(cartDrawer); }, 350); });
$('#tryAgain').addEventListener('click', () => tryStep(1));

/* =========================================================
   CHAT iA
   ========================================================= */
const chat = $('#chatDrawer'), log = $('#chatLog'), sugg = $('#chatSugg');
const QA = [
  { q: 'Combien de chaises autour d’une table de 160 cm ?', a: 'Comptez 60 cm par personne. Autour d’une table de 160 cm, vous pouvez installer 6 chaises Copenhague : 3 de chaque côté, ou 2 de chaque côté et 1 à chaque bout. Avec ses 49 cm de large, elle laisse un peu d’air entre chaque convive.' },
  { q: 'Quel coloris avec un parquet en chêne ?', a: 'Avec un parquet chêne, l’ivoire ou le terracotta avec les pieds effet chêne clair donnent un ensemble chaleureux et lumineux. Pour plus de contraste, le vert avec les pieds chêne clair marche très bien. Le mieux, c’est encore de la voir dans votre pièce.', act: ['Voir chez moi avec l’iA', 'try'] },
  { q: 'Est-elle disponible en magasin ?', a: 'Oui, la Copenhague ivoire est en stock dans 8 magasins Fabrique de Styles, et le retrait est gratuit. Dites-moi votre ville et je vous indique le magasin le plus proche.' },
  { q: 'Elle est en bois massif ?', a: 'Non, et c’est son petit secret : la structure est en métal, avec une finition qui imite le chêne clair (ou le noyer foncé). Vous avez l’allure du bois avec la solidité du métal, pour 11 kg seulement.' }];
let chatInit = false;
function addMsg(who, html) { const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
function botSay(text, act) {
  return new Promise(res => {
    const ty = addMsg('bot', '<span class="typing"><i></i><i></i><i></i></span>'); ty.style.padding = '0';
    setTimeout(() => {
      ty.style.padding = ''; ty.textContent = ''; const words = text.split(' '); let i = 0;
      const tick = () => { ty.textContent = words.slice(0, ++i).join(' '); log.scrollTop = log.scrollHeight; if (i < words.length) setTimeout(tick, reduce ? 0 : 28); else { if (act) { const b = document.createElement('button'); b.className = 'btn btn-cta act'; b.textContent = act[0]; b.onclick = () => { closeDrawer(chat); setTimeout(() => { tryStep(1); openDrawer(tryModal); }, 300); }; ty.appendChild(b); } res(); } };
      tick();
    }, 700 + Math.random() * 400);
  });
}
function renderSugg() { sugg.innerHTML = QA.filter(x => !x.done).map(x => `<button type="button">${x.q}</button>`).join(''); }
async function ask(q) {
  sugg.innerHTML = ''; addMsg('me', q.replace(/</g, '&lt;'));
  const hit = QA.find(x => x.q === q || x.q.toLowerCase().includes(q.toLowerCase().slice(0, 18)));
  if (hit) { hit.done = true; await botSay(hit.a, hit.act); }
  else await botSay('Bonne question. Dans la version finale, je réponds à partir de la fiche produit, des avis clients et du stock de votre magasin. Pour la démonstration, essayez une des questions proposées.');
  renderSugg();
}
async function openChat(q) {
  openDrawer(chat);
  if (!chatInit) { chatInit = true; await botSay('Bonjour ! Je connais la chaise Copenhague par cœur : dimensions, coloris, stock en magasin. Une question ?'); renderSugg(); }
  if (q) ask(q);
}
document.addEventListener('click', e => { if (e.target.closest('[data-open-chat]')) openChat(); const a = e.target.closest('[data-ask]'); if (a) openChat(a.dataset.ask); });
sugg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatInput').value.trim(); if (!v) return; $('#chatInput').value = ''; ask(v); });

/* =========================================================
   DÉMARRAGE
   ========================================================= */
toApres(true);
})();
