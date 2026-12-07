// Les prototypes Rhinov de décembre 2026, copiés depuis les sources de Johan (sources/raw/vibecoded, ignoré par git) vers
// assets/, allégés pour le site, puis leurs captures (affiches, captures 4:5 du téléphone, vues des pages projet) :
//   fiche-produit/live/fabrique-de-styles : la fiche de la chaise Copenhague (Fabrique de Styles) ;
//   fiche-produit/live/atmosphera         : la fiche du fauteuil XL Muzi (Atmosphera) ;
//                                           les deux s'ouvrent directement sur la nouvelle fiche (sans la prepage ni la
//                                           fiche actuelle de Fabrique de Styles et son bouton Avant / Après ; Johan, 07/12).
//   lilo/live                             : Lilo, le canapé nuage (Maisons du Monde), images pré-rendues lues au scroll :
//                                           1920 → 1600 px pour le bureau, réencodées (111 → ~45 Mo), nuages en WebP.
// `node scripts/make-protos-rhinov.mjs` (ffmpeg dans le PATH) ; `--shots` refait seulement les captures.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { patchHtml } from './patch-live.mjs';
import { launch } from './make-booster.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'sources/raw/vibecoded');
const A = (...p) => path.join(ROOT, 'assets', ...p);
const SHOTS_ONLY = process.argv.includes('--shots');
const COULISSES_ONLY = process.argv.includes('--coulisses');

const ff = (...args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]);
const copy = (from, to) => fs.cpSync(from, to, { recursive: true });
const write = (f, s) => (fs.mkdirSync(path.dirname(f), { recursive: true }), fs.writeFileSync(f, s));
const swap = (s, from, to, label) => {
  if (!s.includes(from)) throw new Error(`motif introuvable : ${label}`);
  return s.split(from).join(to);
};
const size = (d) => fs.readdirSync(d, { recursive: true }).reduce((t, f) => t + (fs.statSync(path.join(d, f)).isFile() ? fs.statSync(path.join(d, f)).size : 0), 0);
/** Réencode en parallèle (ffmpeg est mono-tâche sur une petite image). */
async function pool(jobs, n = 8) {
  const { execFile } = await import('node:child_process');
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < jobs.length) {
      const args = jobs[i++];
      await new Promise((ok, ko) => execFile('ffmpeg', ['-y', '-loglevel', 'error', ...args], (e) => (e ? ko(e) : ok())));
    }
  }));
}

// ---------- Lilo, l'envers du décor : les captures de travail de Johan (sources/raw/vibecoded/Lilo-captures, 07/12) ----------
if (!SHOTS_ONLY) {
  const from = path.join(SRC, 'Lilo-captures/captures'), out = A('lilo/coulisses');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const img = (f, name, vf = 'scale=min(1600\\,iw):-2') => ff('-i', path.join(from, f), '-vf', vf, '-c:v', 'libwebp', '-quality', '82', path.join(out, name));
  // Le film entier, en vrai : les 896 images rendues du prototype (seq/, 1920 × 1080) mises bout à bout à 30 images/s,
  // en 1600 px (la prévisu de Johan n'existe qu'en 480 × 270 : trop floue en grand).
  const seq = path.join(SRC, 'Lilo/seq'), list = path.join(out, 'film.txt');
  fs.writeFileSync(list, ['hero', 'enfonce', 'dessous', 'matiere', 'dims', 'pouf', 'tour', 'decor']
    .flatMap((d) => fs.readdirSync(path.join(seq, d)).filter((f) => /^f\d+\.webp$/.test(f)).sort()
      .map((f) => `file '${path.join(seq, d, f).replace(/\\/g, '/')}'\nduration 0.0333333`)).join('\n'));
  // Les images sont détourées (la page les pose sur son décor) : posées ici sur le fond de la page (--bg), sinon noir.
  ff('-f', 'concat', '-safe', '0', '-i', list, '-f', 'lavfi', '-i', 'color=c=0xF3F1EE:s=1600x900:r=30',
    '-filter_complex', '[0]fps=30,scale=1600:900,format=rgba[f];[1][f]overlay=shortest=1,format=yuv420p', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, 'film.mp4'));
  // au téléphone (tuile de ~360 px) : la même en 720 px (item videoPhone)
  ff('-i', path.join(out, 'film.mp4'), '-vf', 'scale=720:-2', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, 'film-m.mp4'));
  fs.rmSync(list);
  ff('-i', path.join(out, 'film.mp4'), '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', path.join(out, 'film.webp')); // l'affiche
  img('macro-v2.jpg', 'matieres.webp');
  // Les huit coloris : le canapé de face, en entier, recadré dans les vues du héros (g0.4-<id>-f ; le sable, ancien coloris
  // par défaut, est g0.4-f). Montrés en nuancier dans « L'envers du décor » (Johan, 07/12 : plus de vue studio recadrée ni de décor).
  for (const id of ['ecru', 'sable', 'gris', 'bleu', 'latte', 'kaki', 'cognac', 'camel']) {
    fs.mkdirSync(path.join(out, 'coloris'), { recursive: true });
    img(id === 'sable' ? 'g0.4-f.jpg' : `g0.4-${id}-f.jpg`, `coloris/${id}.webp`, 'crop=1100:460:160:200,scale=880:-2');
  }
  console.log(`lilo/coulisses ${(size(out) / 1e6).toFixed(1)} Mo`);
}
if (COULISSES_ONLY) process.exit(0);

if (!SHOTS_ONLY) {
  // ---------- Les deux fiches produit : copiées telles quelles (déjà en WebP), patchées pour le cadre ----------
  for (const [from, to] of [['Fiche-Fabrique-de-Styles', 'fabrique-de-styles'], ['Fiche-Atmosphera', 'atmosphera']]) {
    const out = A('fiche-produit/live', to);
    fs.rmSync(out, { recursive: true, force: true });
    copy(path.join(SRC, from), out);
    let html = fs.readFileSync(path.join(SRC, from, 'index.html'), 'utf8');
    html = swap(html, '<body class="is-avant">', '<body class="shown">', 'classe de départ');
    html = swap(html, '</head>', '<style>#avant,#baSwitch{display:none!important}</style></head>', 'prepage masquée');
    write(path.join(out, 'index.html'), patchHtml(html));
    // le prototype sait déjà démarrer sur la nouvelle fiche (#refonte) : on le fait toujours
    let js = fs.readFileSync(path.join(SRC, from, 'js/app.js'), 'utf8');
    js = swap(js, "if (location.hash === '#refonte' || /[?&]apres\\b/.test(location.search)) toApres(true);", 'toApres(true);', 'départ sur la fiche');
    if (to === 'fabrique-de-styles') {
      js = swap(js, "renderAvant(); mq.addEventListener('change', renderAvant);", '', 'fiche actuelle');
      fs.rmSync(path.join(out, 'img/avant'), { recursive: true, force: true });
    }
    write(path.join(out, 'js/app.js'), js);
  }

  // ---------- Lilo ----------
  {
    const from = path.join(SRC, 'Lilo'), out = A('lilo/live');
    fs.rmSync(out, { recursive: true, force: true });
    for (const f of ['style.css', 'brand']) copy(path.join(from, f), path.join(out, f));
    let js = fs.readFileSync(path.join(from, 'lilo.js'), 'utf8');
    fs.mkdirSync(path.join(out, 'nuages'), { recursive: true });
    for (const f of fs.readdirSync(path.join(from, 'nuages'))) ff('-i', path.join(from, 'nuages', f), '-c:v', 'libwebp', '-quality', '80', path.join(out, 'nuages', f.replace('.png', '.webp')));
    js = swap(js, '`nuages/nuage${Math.floor(R(0, 6))}.png`', '`nuages/nuage${Math.floor(R(0, 6))}.webp`', 'nuages');
    // Dans le cadre de la page projet (affiché réduit, et deux fois : bureau + téléphone), le film léger du téléphone
    // (seq-m, 1280 px, une image sur deux) : 19 Mo partagés par les deux cadres au lieu de 51 + 19. Ouvert dans un onglet,
    // le prototype garde ses images en 1600 px.
    js = swap(js, "const DIR = MOB ? 'seq-m' : 'seq';", "const DIR = MOB || window !== top ? 'seq-m' : 'seq';", 'images du cadre');
    // Lenis garde la molette même au bout du film : dans le cadre, en butée, on la lui laisse pas (virtualScroll → false,
    // pas de preventDefault), et la page projet reprend le défilement (tameFrame, src/blocks.js).
    js = swap(js, 'new Lenis({ lerp: 0.075, wheelMultiplier: 0.85 })',
      'new Lenis({ lerp: 0.075, wheelMultiplier: 0.85, virtualScroll: (d) => window === top || !(d.deltaY > 0 ? lenis.targetScroll >= lenis.limit - 1 : d.deltaY < 0 && lenis.targetScroll <= 0) })', 'molette en butée');
    write(path.join(out, 'lilo.js'), js);
    write(path.join(out, 'index.html'), patchHtml(fs.readFileSync(path.join(from, 'index.html'), 'utf8')));
    // Les images du film : seq (bureau) en 1600 px, seq-m (téléphone, déjà en 1280) réencodé ; les coloris de la fin en pleine
    // définition (le salon y est zoomé, même au téléphone). Les points des seq.json sont normalisés : rien à recalculer.
    const jobs = [];
    for (const dir of ['seq', 'seq-m']) {
      for (const chap of fs.readdirSync(path.join(from, dir))) {
        const a = path.join(from, dir, chap), b = path.join(out, dir, chap);
        fs.mkdirSync(b, { recursive: true });
        for (const f of fs.readdirSync(a)) {
          if (!f.endsWith('.webp') || chap === 'fin') { copy(path.join(a, f), path.join(b, f)); continue; }
          jobs.push(['-i', path.join(a, f), ...(dir === 'seq' ? ['-vf', 'scale=1600:-2'] : []), '-c:v', 'libwebp', '-quality', '70', path.join(b, f)]);
        }
      }
    }
    await pool(jobs);
  }
  // Les images des cartes du tirage (scripts/make-cards.mjs) : les deux matières des fiches, et le canapé du film.
  const cards = (id) => (fs.mkdirSync(path.join(ROOT, 'sources/cards', id), { recursive: true }), path.join(ROOT, 'sources/cards', id));
  copy(path.join(SRC, 'Fiche-Fabrique-de-Styles/img/gens/macro.webp'), path.join(cards('fiche-produit'), 'copenhague.webp'));
  copy(path.join(SRC, 'Fiche-Atmosphera/img/gens/macro-cotes.webp'), path.join(cards('fiche-produit'), 'muzi.webp'));
  for (const d of [A('fiche-produit/live/fabrique-de-styles'), A('fiche-produit/live/atmosphera'), A('lilo/live')]) console.log(`${path.relative(A(), d).padEnd(36)} ${(size(d) / 1e6).toFixed(1)} Mo`);
}

// ---------- Les captures ----------
// Un petit serveur sur assets/ (même chemin que sur le site), Chromium de Playwright.
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(A(), p);
  if (!f.startsWith(A()) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const BASE = `http://127.0.0.1:${server.address().port}/`;
const browser = await launch();
const toWebp = (png, out, { w, h, q = 82 } = {}) => {
  const tmp = out + '.png';
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(tmp, png);
  ff('-i', tmp, ...(w ? ['-vf', `scale=${w}:${h || -2}`] : []), '-c:v', 'libwebp', '-quality', String(q), out);
  fs.rmSync(tmp);
};
async function open(url, { w, h, scale = 1, touch = false }) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale, isMobile: touch, hasTouch: touch });
  page.on('pageerror', (e) => console.log('  erreur dans la page :', e.message));
  await page.goto(BASE + url, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(2500);
  return page;
}
const scrollTo = async (page, sel, offset = 0) => {
  await page.evaluate(([s, o]) => {
    const el = document.querySelector(s);
    const y = el ? el.getBoundingClientRect().top + scrollY + o : 0;
    scrollTo(0, y);
  }, [sel, offset]);
  await page.waitForTimeout(1400);
};

// Les deux fiches (plus de captures 4:5 : au téléphone, la carte ouvre la fiche, 07/12). [nom, sélecteur] pour
// les vues de bureau (la section entière à 1440 px, sans l'en-tête ni la barre d'achat collants) et les écrans mobiles
// (390 × 845, le format du téléphone de la page projet ; cinq en tout, Johan 07/12).
const FICHES = [
  {
    id: 'fabrique-de-styles',
    views: [['details', '#details'], ['tryon', '#tryon']],
    mobile: [['hero', 'body'], ['details', '#details'], ['tryon', '#tryon']],
  },
  {
    id: 'atmosphera',
    views: [['look', '#look']],
    mobile: [['hero', 'body'], ['look', '#look']],
  },
];
const BARE = '.hdr,.hellobar,.stickybar,.toast{display:none!important}'; // pour les vues de bureau
for (const d of ['posters', 'stills', 'vues', 'mobile']) fs.rmSync(A('fiche-produit', d), { recursive: true, force: true });
for (const f of FICHES) {
  const url = `fiche-produit/live/${f.id}/index.html`;
  // L'affiche (carte « lancer le prototype » au téléphone) : l'écran du téléphone, en 2x.
  let page = await open(url, { w: 390, h: 844, scale: 2, touch: true });
  toWebp(await page.screenshot(), A('fiche-produit/posters', `${f.id}.webp`), { w: 780 });
  await page.close();
  page = await open(url, { w: 390, h: 845, scale: 2, touch: true });
  for (const [name, sel] of f.mobile) {
    await scrollTo(page, sel, sel === 'body' ? 0 : -60);
    toWebp(await page.screenshot(), A('fiche-produit/mobile', `${f.id}-${name}.webp`), { w: 780 });
  }
  await page.close();
  page = await open(url, { w: 1440, h: 900, scale: 2 });
  // Le logo de la marque, pour l'intro de la page projet : celui d'Atmosphera est un SVG, celui de Fabrique de Styles
  // un bloc HTML (titre en Barlow Condensed sur fond encre), capturé tel quel en 4x.
  if (f.id === 'atmosphera') copy(path.join(SRC, 'Fiche-Atmosphera/img/logo/atmosphera.svg'), A('fiche-produit/logo-atmosphera.svg'));
  else {
    const shot = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 4 });
    await shot.goto(BASE + url, { waitUntil: 'load' });
    await shot.waitForTimeout(1500);
    toWebp(await shot.locator('.hdr .logo').screenshot(), A('fiche-produit/logo-fabrique-de-styles.webp'), { q: 95 });
    await shot.close();
  }
  await page.addStyleTag({ content: BARE });
  for (const [name, sel] of f.views) {
    // Toute la page d'abord, pour que les apparitions au scroll (data-rv) soient jouées, puis la section seule.
    for (let y = 0; y < 12000; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(120); }
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    toWebp(await page.locator(sel).screenshot(), A('fiche-produit/vues', `${f.id}-${name}.webp`), { w: 2000 });
  }
  await page.close();
  console.log('captures :', f.id);
}

// Lilo : l'affiche du téléphone, les chapitres en 16:9 pour le diaporama, la fin en 4:5 pour le téléphone.
{
  const url = 'lilo/live/index.html?clean';
  let page = await open('lilo/live/index.html', { w: 390, h: 844, scale: 2, touch: true });
  await page.waitForTimeout(2500);
  toWebp(await page.screenshot(), A('lilo/posters/lilo.webp'), { w: 780 });
  await page.close();
  // Pour la carte : le héro au format de la carte (3:5), sans textes ni grain (?clean).
  page = await open(url, { w: 450, h: 750, scale: 2, touch: true });
  await page.waitForTimeout(2500);
  toWebp(await page.screenshot(), path.join(ROOT, 'sources/cards/lilo/ciel.webp'), { w: 900, q: 90 });
  await page.close();
  // Chapitres : la position du scroll pour chacun (la page fait ~20 600 px de haut à 1600 × 900).
  page = await open(url.replace('?clean', ''), { w: 1600, h: 900 });
  const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  // le ciel, on s'y enfonce, l'éclaté, la bouclette, les cotes, le pouf, le tour, le salon
  const CH = [0, 0.215, 0.33, 0.455, 0.56, 0.7, 0.81, 1];
  fs.rmSync(A('lilo/film'), { recursive: true, force: true });
  for (const [k, r] of CH.entries()) {
    await page.evaluate((y) => scrollTo(0, y), Math.round(H * r));
    await page.waitForTimeout(2600);
    toWebp(await page.screenshot(), A('lilo/film', `${String(k + 1).padStart(2, '0')}.webp`), { w: 1600, q: 80 });
  }
  await page.close();
  page = await open('lilo/live/index.html', { w: 432, h: 540, scale: 2, touch: true });
  const Hm = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const [k, r] of [0, 0.12, 0.34, 0.5, 0.72, 1].entries()) {
    await page.evaluate((y) => scrollTo(0, y), Math.round(Hm * r));
    await page.waitForTimeout(2600);
    toWebp(await page.screenshot(), A('lilo/stills', `lilo-${k + 1}.webp`), { w: 864 });
  }
  await page.close();
  // Les écrans mobiles (390 × 845), cinq (Johan, 07/12) : le ciel, l'éclaté, la bouclette, le pouf, le salon.
  fs.rmSync(A('lilo/mobile'), { recursive: true, force: true });
  page = await open('lilo/live/index.html', { w: 390, h: 845, scale: 2, touch: true });
  const Hp = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const [k, r] of [0, 0.34, 0.5, 0.72, 1].entries()) {
    await page.evaluate((y) => scrollTo(0, y), Math.round(Hp * r));
    await page.waitForTimeout(2600);
    toWebp(await page.screenshot(), A('lilo/mobile', `${k + 1}.webp`), { w: 780 });
  }
  await page.close();
  console.log('captures : lilo');
}
await browser.close();
server.close();
