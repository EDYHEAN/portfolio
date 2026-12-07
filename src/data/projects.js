// Projets : la tuile de la home + la page dédiée (une liste de blocs).
// Chemins d'assets relatifs au dossier assets/ (racine du site).
// Textes : { fr, en }. Faits vérifiés uniquement (repos, sites en ligne, kit de marque).
//
// Blocs disponibles (src/blocks.js) :
//   identity  : logo, déclinaisons, couleurs, typos (ou signes pour une marque multi-entités)
//   pages     : captures pleine page qui défilent dans un navigateur (+ mobile)
//   screens   : écrans d'app fixes, en bento
//   features  : features clés en bento (image + titre + une ligne)
//   stack     : écosystème (services) + automatisations
//   slides    : déclinaisons en défilement horizontal
//   outcome   : chiffres clés
// Le bloc d'intro et le "projet suivant" sont ajoutés automatiquement.

const T = (fr, en) => ({ fr, en });

export const PROJECTS = [
  {
    // Rhinov Studio (Johan, 06/11) : les deux landings (retail, immo) et l'app agents réunies en un projet.
    // Sources : Figma « Studio Rhinov » (équipe Rhinov) et les prototypes codés (sources/raw/vibecoded/Rhinov Studio).
    id: 'rhinov-studio',
    card: 'rhinov-studio/card.webp', // le fauteuil du hero actuel, logo en ivoire (scripts/make-cards.mjs)
    name: 'Rhinov Studio',
    year: '2026',
    theme: 'dark',
    colors: { bg: '#3B2A20', fg: '#F4EDE2', accent: '#C9672A', line: 'rgba(244,237,226,.14)', tile: '#4A3629' },
    logo: { src: 'rhinov-studio/logo.svg', invert: true, introScale: 0.55 }, // le lockup est large : réduit dans l'intro
    shot: 'rhinov-studio/versions/v8.webp',
    fonts: ['Poppins:wght@400;600', 'Bodoni+Moda:ital,wght@1,500'],
    type: T('Product design · B2B', 'Product design · B2B'),
    role: T('Lead UI/UX', 'Lead UI/UX'),
    tagline: T("Les landings et l'app de Rhinov Studio, l'offre pro de Rhinov.", "The landing pages and app for Rhinov Studio, Rhinov's pro offer."),
    context: T(
      "Rhinov Studio, c'est l'offre pro de Rhinov : mettre en scène les produits des marques de meubles sans shooting photo, et sublimer les annonces des agents immobiliers par la retouche et le home staging virtuel. J'ai conçu les deux landings, version après version au fil des retours, l'app des agents, et je les ai prototypées en code pour les tester en vrai.",
      "Rhinov Studio is Rhinov's pro offer: staging furniture brands' products without a photo shoot, and lifting real estate listings with retouching and virtual home staging. I designed both landing pages, version after version as feedback came in, the agents' app, and prototyped them in code to test them for real.",
    ),
    blocks: [
      {
        type: 'identity',
        note: T('Une marque fille de Rhinov : le cacao de la maison, une Bodoni en italique pour la promesse.', "A Rhinov sub-brand: the house's cocoa, an italic Bodoni for the promise."),
        alt: { bg: '#F4EDE2', invert: false },
        palette: [
          { c: '#3B2A20', n: T('Cacao', 'Cocoa') },
          { c: '#F4EDE2', n: T('Ivoire', 'Ivory') },
          { c: '#8C6A55', n: T('Brun argile', 'Clay brown') },
          { c: '#C9672A', n: T('Orange', 'Orange') },
          { c: '#12151A', n: T('Noir riche', 'Rich black') },
        ],
        fonts: [
          { family: 'Poppins', weight: 600, role: T('Interface & texte', 'Interface & text') },
          { family: 'Bodoni Moda', italic: true, weight: 500, role: T('La promesse', 'The promise') },
        ],
      },
      {
        // Les vrais prototypes codés, à scroller dans le cadre (assets/rhinov-studio/live, copiés des sources de Johan).
        type: 'live',
        title: T('Les landings codées', 'The coded landing pages'),
        items: [
          { src: 'rhinov-studio/live/retail/index.html', poster: 'rhinov-studio/posters/retail.webp', gallery: [1, 2, 3, 4, 5].map((k) => `rhinov-studio/stills/retail-${k}.webp`), url: T('Rhinov Studio · retail', 'Rhinov Studio · retail'), label: T('Retail', 'Retail') },
          { src: 'rhinov-studio/live/immo/index.html', poster: 'rhinov-studio/posters/immo.webp', gallery: [1, 2, 3, 4].map((k) => `rhinov-studio/stills/immo-${k}.webp`), url: T('Rhinov Studio · immo', 'Rhinov Studio · real estate'), label: T('Immo', 'Real estate') },
        ],
      },
      {
        type: 'showcase',
        title: T("L'app des agents", "The agents' app"),
        items: [
          { img: 'rhinov-studio/app/dashboard.webp', size: 'third', url: 'App agents · Mes biens', t: T('Mes biens', 'My listings'), d: T("Chaque bien, son statut et ses photos retouchées, en un coup d'œil.", 'Every listing, its status and its retouched photos, at a glance.') },
          { img: 'rhinov-studio/app/ajout.webp', size: 'third', url: 'App agents · Ajouter un bien', t: T('Ajouter un bien', 'Add a listing'), d: T('Une adresse, des photos, la prestation : le studio prend le relais.', 'An address, some photos, the service: the studio takes it from there.') },
          { img: 'rhinov-studio/app/suivi.webp', size: 'third', url: 'App agents · Connexion', t: T('La connexion', 'Sign in'), d: T("L'espace agent, aux couleurs de la marque.", "The agent's space, in the brand's colours.") },
        ],
      },
    ],
  },
  {
    // Système Rhinov (09/11) : fichiers Figma « Design System » et « Site Web 2026 » (équipe Rhinov). Exports par l'API Figma.
    // Pas de page de la charte PDF : elle porte la mention « Document confidentiel ».
    id: 'systeme-rhinov',
    card: 'systeme-rhinov/card.webp', // un nuancier sur le brun argile (scripts/make-cards.mjs)
    name: 'Système Rhinov',
    year: '2026',
    theme: 'light',
    colors: { bg: '#FAF9F7', fg: '#12151B', accent: '#8A6B55', line: 'rgba(18,21,27,.14)', tile: '#FFFFFF' },
    logo: { src: 'systeme-rhinov/logo.svg', mark: 'systeme-rhinov/logo-mark-dark.svg', markScale: 0.7, introScale: 0.55 }, // la carte est sur fond ivoire : le R. en noir
    shot: 'systeme-rhinov/modes/rhinov.webp',
    fonts: ['Poppins:wght@400;500;600;700', 'Bodoni+Moda:ital,wght@0,600;1,700'],
    type: T('Design system · Marque', 'Design system · Brand'),
    role: T('Lead UI/UX', 'Lead UI/UX'),
    tagline: T('Le nouveau logo de Rhinov et le système Figma qui va avec.', "Rhinov's new logo, and the Figma system that goes with it."),
    context: T(
      "Rhinov, Rhinov Studio et MDM Business partagent les mêmes écrans, mais pas la même couleur. J'ai dessiné le nouveau logo et construit dans Figma le système qui les tient ensemble : fondations, composants et sections de page.",
      'Rhinov, Rhinov Studio and MDM Business share the same screens, but not the same colour. I drew the new logo and built the Figma system that holds them together: foundations, components and page sections.',
    ),
    blocks: [
      {
        // Logo, couleurs, typographie (Johan, 09/11 : plus de slider de planches). Les couleurs et les textes sont du vrai HTML.
        type: 'foundations',
        title: T('Les fondations', 'The foundations'),
        note: T('Une signature manuscrite et le R. qui la résume.', 'A handwritten signature and the R. that sums it up.'),
        logos: [
          { src: 'systeme-rhinov/logo.svg', bg: '#FFFFFF', fg: '#12151B', w: '58%', span: 'lg', t: T('Complet', 'Full') },
          { src: 'systeme-rhinov/logos/sign-white.svg', bg: '#3B2B1F', fg: '#FAF9F7', w: '56%', t: T('Signature', 'Signature') },
          { src: 'systeme-rhinov/logos/mark-cacao.svg', bg: '#FFF6EC', fg: '#3B2B1F', w: '24%', t: T('Monogramme', 'Monogram') },
          { src: 'systeme-rhinov/logos/logo-white.svg', photo: 'systeme-rhinov/logos/photo.webp', bg: '#8A6B55', fg: '#FAF9F7', w: '34%', span: 'wd', t: T('Sur photo, avec un voile', 'On a photo, with a veil') },
        ],
        cobrandTitle: T('Les versions co-brandées', 'Co-branded versions'),
        cobrands: [
          { src: 'systeme-rhinov/logos/co-fr.svg', bg: '#FFFFFF', fg: '#12151B', t: 'FR' },
          { src: 'systeme-rhinov/logos/co-en.svg', bg: '#3B2B1F', fg: '#FAF9F7', t: 'EN' },
          { src: 'systeme-rhinov/logos/co-it.svg', bg: '#FFF6EC', fg: '#12151B', t: 'IT' },
          { src: 'systeme-rhinov/logos/co-es.svg', bg: '#46604E', fg: '#FAF9F7', t: 'ES' },
          { src: 'systeme-rhinov/logos/co-biz.svg', bg: '#EFEBE7', fg: '#12151B', t: 'Business' },
        ],
        colorsNote: T('Le noir pour les boutons, le cacao pour la marque. Chaque marque garde sa couleur.', 'Black for buttons, cocoa for the brand. Each brand keeps its colour.'),
        colors: [
          { c: '#3B2B1F', g: 840, n: T('Cacao', 'Cocoa'), r: 'Rhinov' },
          { c: '#8A6B55', g: 440, n: T('Brun argile', 'Clay brown'), r: 'Rhinov Studio' },
          { c: '#46604E', g: 320, n: T('Pin', 'Pine'), r: 'MDM Business' },
          { c: '#12151B', g: 320, n: T('Noir riche', 'Rich black'), r: T('Action', 'Action') },
        ],
        swatches: [
          { c: '#3C3C3B', n: T('Anthracite', 'Anthracite') }, { c: '#6B6B6B', n: T('Gris texte', 'Text grey') },
          { c: '#8A8A8A', n: T('Gris doux', 'Soft grey') }, { c: '#D2D2D2', n: T('Filet', 'Hairline') },
          { c: '#EFEBE7', n: T('Lin', 'Linen') }, { c: '#FAF9F7', n: T('Ivoire', 'Ivory') },
          { c: '#FFF6EC', n: T('Ivoire bis', 'Warm ivory') }, { c: '#FFFFFF', n: T('Blanc', 'White') },
          { c: '#534439', n: T('Chocolat', 'Chocolate') }, { c: '#BAA89B', n: T('Sable', 'Sand') },
          { c: '#A08E7E', n: T('Taupe', 'Taupe') }, { c: '#8AAD94', n: T('Sauge', 'Sage') },
          { c: '#C76A31', n: T('Orange', 'Orange') }, { c: '#974E32', n: T('Brique', 'Brick') },
          { c: '#E8EFEA', n: T('Vert tendre', 'Soft green') }, { c: '#F6F3F0', n: T('Crème', 'Cream') },
        ],
        typo: {
          lead: T('Votre intérieur,', 'Votre intérieur,'),
          accent: T('réinventé', 'réinventé'),
          poppins: T('Poppins pour tout ce qui se lit, de Light à Bold.', 'Poppins for everything you read, Light to Bold.'),
          bodoni: T("Bodoni Moda pour un mot qui porte l'émotion, jamais pour une phrase entière.", 'Bodoni Moda for one word that carries the emotion, never a whole sentence.'),
          sample: T('Votre pièce', 'Votre pièce'),
          scale: [
            { n: 'Display', s: 64, l: 72, w: 600 }, { n: 'H1', s: 48, l: 56, w: 600 }, { n: 'H2', s: 32, l: 40, w: 700 },
            { n: 'H3', s: 24, l: 32, w: 600 }, { n: T('Chapô', 'Lead'), s: 18, l: 28, w: 400 }, { n: T('Texte', 'Body'), s: 16, l: 26, w: 400 },
          ],
          figure: '45 000',
          figureLabel: T('Chiffre clé, coupé par le format', 'Key figure, cropped by the format'),
        },
      },
      {
        type: 'showcase',
        title: T('Un mode par marque', 'One mode per brand'),
        items: [
          { img: 'systeme-rhinov/modes/rhinov.webp', size: 'third', url: 'Couleurs · Rôles / Rhinov', t: T('Rhinov', 'Rhinov'), d: T('Le cacao pour signer.', 'Cocoa to sign.') },
          { img: 'systeme-rhinov/modes/studio.webp', size: 'third', url: 'Couleurs · Rôles / Studio', t: T('Rhinov Studio', 'Rhinov Studio'), d: T('Le brun argile, sur le même composant.', 'Clay brown, on the same component.') },
          { img: 'systeme-rhinov/modes/mdm.webp', size: 'third', url: 'Couleurs · Rôles / Business', t: T('MDM Business', 'MDM Business'), d: T('Le pin : on change un mode, fonds, titres et boutons suivent.', 'Pine: switch one mode, backgrounds, titles and buttons follow.') },
        ],
      },
      {
        type: 'features',
        title: T('Les composants', 'The components'),
        tall: true,
        items: [
          { img: 'systeme-rhinov/composants/offre.webp', fit: 'contain', pos: 'center', pad: '4%', size: 'l', t: T("Carte d'offre", 'Offer card'), d: T('Normale, ou mise en avant.', 'Standard, or highlighted.') },
          { img: 'systeme-rhinov/composants/pieces.webp', fit: 'contain', pos: 'center', pad: '4%', size: 'l', t: T('Cartes pièce et décoratrice', 'Room and decorator cards'), d: T("La photo d'abord.", 'The photo comes first.') },
          { img: 'systeme-rhinov/composants/hero.webp', fit: 'cover', pos: 'center', size: 'w', t: T('Hero iA', 'iA hero'), d: T("On décrit sa pièce, l'iA répond.", 'Describe your room, the iA answers.') },
          { img: 'systeme-rhinov/composants/menu.webp', fit: 'contain', pos: 'center', pad: '3%', size: 'w', t: T('Menu', 'Menu'), d: T('Toutes les pièces, à la recherche ou au clic.', 'Every room, by search or by click.') },
          { img: 'systeme-rhinov/composants/bouton.webp', fit: 'contain', pos: 'center', pad: '5%', size: 's', t: T('Bouton', 'Button'), d: T('Quatre variantes, trois tailles, trois états.', 'Four variants, three sizes, three states.') },
          { img: 'systeme-rhinov/composants/option.webp', fit: 'contain', pos: 'center', pad: '5%', size: 's', t: T('Options', 'Add-ons'), d: T('À cocher, avec leur prix.', 'Tick them, price included.') },
          { img: 'systeme-rhinov/composants/avant-apres.webp', fit: 'contain', pos: 'center', pad: '4%', size: 's', t: T('Avant / après', 'Before / after'), d: T('Le curseur qui révèle la pièce.', 'The slider that reveals the room.') },
          { img: 'systeme-rhinov/composants/popin.webp', fit: 'contain', pos: 'center', pad: '4%', size: 's', t: T('Pop-in de sortie', 'Exit pop-in'), d: T('Un avis déco offert, avant de partir.', 'A free decor opinion, before you leave.') },
          { img: 'systeme-rhinov/composants/barre-ia.webp', fit: 'contain', pos: 'center', pad: '4%', size: 'w', t: T('Barre iA', 'iA bar'), d: T('Vide, puis remplie.', 'Empty, then filled.') },
          { img: 'systeme-rhinov/composants/module.webp', fit: 'contain', pos: 'center', pad: '3%', size: 'w', t: T('Modules flottants', 'Floating modules'), d: T('Shopping-list, visio, 360°, direction déco, plan coté.', 'Shopping list, video call, 360°, decor direction, floor plan.') },
          { img: 'systeme-rhinov/composants/comparatif.webp', fit: 'contain', pos: 'center', pad: '6%', size: 't', t: T('Comparatif mobile', 'Mobile comparison'), d: T('Une offre à la fois.', 'One offer at a time.') },
          { img: 'systeme-rhinov/composants/drawer.webp', fit: 'contain', pos: 'center', pad: '6%', size: 't', t: T('Drawer', 'Drawer'), d: T('Les options, sans quitter la page.', 'Add-ons, without leaving the page.') },
          { img: 'systeme-rhinov/composants/formulaire.webp', fit: 'contain', pos: 'center', pad: '6%', size: 't', t: T('Formulaire en étapes', 'Step form'), d: T('Deux étapes, puis la confirmation.', 'Two steps, then the confirmation.') },
          { img: 'systeme-rhinov/composants/footer.webp', fit: 'contain', pos: 'center', pad: '6%', size: 't', t: T('Footer mobile', 'Mobile footer'), d: T('Le cacao pour finir.', 'Cocoa to finish.') },
        ],
      },
      {
        // Fichier Figma « Site Web 2026 », page Optimisations conversion 2026 : Homepage 2026 (Variante B) et la fiche produit mobile.
        type: 'pages',
        title: T('La homepage et la fiche produit', 'The homepage and the product page'),
        pages: [{ src: 'systeme-rhinov/pages/homepage.webp', url: 'Homepage 2026', label: T('Homepage 2026', 'Homepage 2026') }],
        mobile: 'systeme-rhinov/pages/m-fiche.webp',
      },
      {
        type: 'outcome',
        // Comptés dans le fichier Figma le 09/11/2026 : 24 UI + 5 signature + 3 marque + 6 sections ; styles publiés.
        stats: [
          { v: 3, l: T('marques sur les mêmes composants', 'brands on the same components') },
          { v: 38, l: T('composants et sections', 'components and sections') },
          { v: 61, l: T('styles publiés', 'published styles') },
        ],
      },
    ],
  },
  {
    // rhinov.fr 2026 (09/11) : fichier Figma « Site Web 2026 » (pages Dev Ready) et le deck Rhinov Website 2026 (sources/raw/decks).
    // Le tunnel « Order V5 » du fichier porte encore l'ancien logo : pas montré.
    id: 'rhinov-site',
    card: 'rhinov-site/card.webp', // les décoratrices du deck, logo blanc (scripts/make-cards.mjs)
    name: 'rhinov.fr',
    year: '2026',
    url: 'https://www.rhinov.fr',
    theme: 'dark',
    colors: { bg: '#8A6B55', fg: '#FAF9F7', accent: '#FAF9F7', line: 'rgba(250,249,247,.22)', tile: '#FFFFFF', surface: '#FAF9F7', surfaceFg: '#12151B', surfaceLine: 'rgba(18,21,27,.14)' },
    logo: { src: 'rhinov-site/logo.svg', invert: true, mark: 'rhinov-site/logo-mark.svg', markScale: 0.7, introScale: 0.55 },
    shot: 'rhinov-site/deck/p02.webp',
    fonts: ['Poppins:wght@400;600'],
    type: T('Product design · E-commerce', 'Product design · E-commerce'),
    role: T('Lead UI/UX', 'Lead UI/UX'),
    tagline: T('Le site de Rhinov, de la première visite au panier.', "Rhinov's website, from first visit to checkout."),
    context: T(
      "Rhinov met une décoratrice au service de chaque pièce : une visio, des vues 3D, une shopping-list. En 2026, j'ai repensé son site de bout en bout : l'accueil, les offres, les réalisations, les profils des décoratrices, le blog et le panier.",
      'Rhinov puts a decorator on every room: a video call, 3D views, a shopping list. In 2026 I redesigned its website end to end: home, offers, projects, decorator profiles, blog and cart.',
    ),
    blocks: [
      {
        type: 'pages',
        pages: [
          { src: 'rhinov-site/pages/accueil.webp', url: 'rhinov.fr', label: T('Accueil', 'Home') },
          { src: 'rhinov-site/pages/relook.webp', url: 'rhinov.fr · ReLook Déco', label: T('Offre ReLook Déco', 'ReLook Déco offer') },
          { src: 'rhinov-site/pages/realisations.webp', url: 'rhinov.fr · Nos réalisations', label: T('Réalisations', 'Projects') },
          { src: 'rhinov-site/pages/profil.webp', url: 'rhinov.fr · Nos décoratrices', label: T('Profil de décoratrice', 'Decorator profile') },
          { src: 'rhinov-site/pages/article.webp', url: 'rhinov.fr · Le blog déco', label: T('Article de blog', 'Blog article') },
        ],
        mobile: 'rhinov-site/pages/m-accueil.webp',
      },
      {
        type: 'showcase',
        title: T('Du choix au panier', 'From choice to cart'),
        items: [
          { img: 'rhinov-site/parcours/menu.webp', size: 'half', url: 'rhinov.fr · Menu', t: T('Le menu', 'The menu'), d: T("L'espace client, sans quitter la page.", 'The client area, without leaving the page.') },
          { img: 'rhinov-site/parcours/sticky.webp', size: 'half', url: 'rhinov.fr · Nos offres', t: T('Le panier qui suit', 'The cart that follows'), d: T('La pièce et le prix restent à portée pendant toute la lecture.', 'The room and the price stay within reach all along the page.') },
          { img: 'rhinov-site/parcours/m-menu.webp', size: 'phone', url: 'Mobile · Accueil', t: T('Accueil mobile', 'Mobile home'), d: T('La photo, la promesse, un seul bouton.', 'The photo, the promise, one button.') },
          { img: 'rhinov-site/parcours/m-sticky.webp', size: 'phone', url: 'Mobile · Nos offres', t: T('Les offres', 'The offers'), d: T('Le choix de la pièce reste collé en bas.', 'The room picker stays stuck at the bottom.') },
          { img: 'rhinov-site/parcours/m-piece.webp', size: 'phone', url: 'Mobile · Choix de la pièce', t: T('Le choix de la pièce', 'Picking the room'), d: T('Chaque pièce avec son prix, avant de décider.', 'Every room with its price, before deciding.') },
        ],
      },
      {
        // Page Figma « Optimisations conversion 2026 » : les pistes de hero, les essais de photo, la recherche.
        type: 'variants',
        title: T('Les tests et les explorations', 'Tests and explorations'),
        note: T('Comment entrer dans le site : les pistes explorées pour le premier écran.', 'How to enter the site: the routes explored for the first screen.'),
        items: [
          { desk: 'rhinov-site/tests/d1.webp', mobile: 'rhinov-site/tests/m1.webp', url: T('Piste 1', 'Route 1'), label: T('Une phrase', 'A sentence'), t: T('Commencer par une phrase', 'Start with a sentence'), d: T("On écrit son envie, le site répond par l'offre qui va avec.", 'Write what you want, the site answers with the matching offer.') },
          { desk: 'rhinov-site/tests/d2.webp', mobile: 'rhinov-site/tests/m2.webp', url: T('Piste 2', 'Route 2'), label: T('Avant / après', 'Before / after'), t: T('Le résultat d’abord', 'The result first'), d: T("Le curseur avant / après prend le hero, l'offre et le prix se posent dessus.", 'The before / after slider takes the hero, offer and price sit on top.') },
          { desk: 'rhinov-site/tests/d3.webp', mobile: 'rhinov-site/tests/m3.webp', url: T('Piste 3', 'Route 3'), label: T('Formulaire', 'Form'), t: T('Tout décider au même endroit', 'Decide everything in one place'), d: T('La pièce, la formule et le prix, à côté de ce qu’on reçoit.', 'Room, plan and price, next to what you receive.') },
          { desk: 'rhinov-site/tests/d4.webp', mobile: 'rhinov-site/tests/m4.webp', url: T('Piste 4', 'Route 4'), label: T('Deux formules', 'Two plans'), t: T('Deux formules côte à côte', 'Two plans side by side'), d: T('ReLook ou ReFresh, puis la pièce, directement dans le hero.', 'ReLook or ReFresh, then the room, right in the hero.') },
          { desk: 'rhinov-site/tests/d5.webp', url: T('Piste 5', 'Route 5'), label: T('Photo pleine', 'Full photo'), t: T('La pièce en grand', 'The room, large'), d: T('Une photo plein format, et un titre qui parle de la chambre.', 'A full-size photo, and a headline about the bedroom.') },
          { desk: 'rhinov-site/tests/d6.webp', mobile: 'rhinov-site/tests/m6.webp', url: T('Piste 6', 'Route 6'), label: T('Comparer', 'Compare'), t: T('Comparer sans quitter la page', 'Compare without leaving'), d: T('Le même formulaire, avec un lien pour comparer les offres.', 'The same form, with a link to compare offers.') },
          { desk: 'rhinov-site/tests/d7.webp', mobile: 'rhinov-site/tests/m7.webp', url: T('Piste 7', 'Route 7'), label: T('Double barre', 'Double bar'), t: T('Formule et pièce dans une barre', 'Plan and room in one bar'), d: T('La piste qu’on retrouve sur la Homepage 2026.', 'The route that made it to the 2026 homepage.') },
          { desk: 'rhinov-site/tests/d8.webp', mobile: 'rhinov-site/tests/m8.webp', url: T('Le menu', 'The menu'), label: T('Recherche', 'Search'), t: T('La recherche qui comprend', 'Search that understands'), d: T('« Voulez-vous dire : la chambre de ma fille ? », et les offres qui correspondent.', '“Did you mean: my daughter’s bedroom?”, and the matching offers.') },
        ],
        photos: {
          title: T('Neuf photos pour le même hero', 'Nine photos for the same hero'),
          items: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `rhinov-site/tests/photo${n}.webp`),
        },
      },
      {
        // Slides du deck en 16:9 : le cadre est au même format, rien n'est coupé.
        type: 'slides',
        title: T('La présentation', 'The presentation'),
        items: [
          { src: 'rhinov-site/deck/p01.webp', t: T('Le nouveau site', 'The new website') },
          { src: 'rhinov-site/deck/p02.webp', t: T('Les offres', 'The offers') },
          { src: 'rhinov-site/deck/p03.webp', t: T('Les réalisations et la réassurance', 'Projects and reassurance') },
          { src: 'rhinov-site/deck/p05.webp', t: T('Le menu, rubrique par rubrique', 'The menu, section by section') },
          { src: 'rhinov-site/deck/p06.webp', t: T('Le mobile', 'Mobile') },
          { src: 'rhinov-site/deck/p07.webp', t: T('Les tarifs et le panier', 'Pricing and cart') },
          { src: 'rhinov-site/deck/p08.webp', t: T('Les décoratrices', 'The decorators') },
          { src: 'rhinov-site/deck/p09.webp', t: T('Leurs profils', 'Their profiles') },
        ],
      },
    ],
  },
  {
    // iA Déco (09/11) : fichier Figma « iA Déco ». En-têtes des écrans du chat mobile mis au nouveau logo.
    id: 'ia-deco',
    card: 'ia-deco/card.webp', // le couloir bleu des tests de marque, sans logo, puis le logo en blanc (scripts/make-cards.mjs)
    name: 'iA Déco',
    year: '2025',
    url: 'https://ia.rhinov.fr/login/',
    theme: 'dark',
    colors: { bg: '#1C2553', fg: '#F5F3EE', accent: '#F5F3EE', line: 'rgba(245,243,238,.2)', tile: '#FFFFFF', surface: '#F5F3EE', surfaceFg: '#12151B', surfaceLine: 'rgba(18,21,27,.14)' },
    logo: { src: 'ia-deco/logo.svg', invert: true, introScale: 0.55 },
    shot: 'ia-deco/noel/d-london.webp',
    fonts: ['Poppins:wght@400;600'],
    type: T('Product design · IA', 'Product design · AI'),
    role: T('Lead UI/UX', 'Lead UI/UX'),
    tagline: T("L'assistant déco de Rhinov, de la landing au chat.", "Rhinov's decor assistant, from landing page to chat."),
    context: T(
      "L'assistant déco de Rhinov, imaginé avec ses décoratrices et nourri de plus de 45 000 intérieurs décorés. On envoie une photo, il pose quelques questions, puis propose des palettes, des avant / après et des meubles, gratuitement. De la landing au chat, sur mobile et ordinateur, tout est passé par Figma. Le même socle a ensuite donné Mon Salon de Noël, pour Maisons du Monde.",
      "Rhinov's decor assistant, shaped with its decorators and built on more than 45,000 decorated interiors. You send a photo, it asks a few questions, then suggests palettes, before / afters and furniture, for free. From the landing page to the chat on mobile and desktop, everything went through Figma. The same foundation later became My Christmas Living Room, for Maisons du Monde.",
    ),
    blocks: [
      {
        type: 'pages',
        title: T("La landing et l'entrée", 'Landing page and sign-up'),
        pages: [
          { src: 'ia-deco/pages/lp-a.webp', url: 'ia.rhinov.fr', label: T('Landing', 'Landing page') },
          { src: 'ia-deco/pages/lp-b.webp', url: 'ia.rhinov.fr', label: T('Landing, autre piste', 'Landing page, other route') },
          { src: 'ia-deco/pages/entree.webp', url: 'ia.rhinov.fr/login', label: T("L'entrée", 'Sign-up') },
        ],
        mobile: 'ia-deco/pages/lp-m.webp',
      },
      {
        // La conversation jouée en vrai HTML, d'après les maquettes récentes (bloc `chat`, blocks.js). Les choix sont cliquables.
        type: 'chat',
        title: T('Une conversation type', 'A sample conversation'),
        url: 'ia.rhinov.fr',
        logo: 'ia-deco/logo.svg',
        picto: 'ia-deco/sim/picto.svg',
        placeholder: T('Message', 'Message'),
        side: {
          actions: [T('Nouveau chat', 'New chat'), T('Mes produits favoris', 'My favourites'), T('Mes projections', 'My projections')],
          day: T("Aujourd'hui", 'Today'),
          history: [T("Ma chambre n'est pas prête pour l'arrivée du bébé", "My room isn't ready for the baby"), T('Agrandir ma pièce de vie', 'Making my living room feel bigger'), T('Un canapé pour le salon', 'A sofa for the living room')],
        },
        again: T('Rejouer', 'Replay'),
        steps: [
          { from: 'user', label: T('La photo', 'The photo'), photo: 'ia-deco/sim/photo.webp', text: T('Comment décorer et agrandir ma pièce ?', 'How can I decorate my room and make it feel bigger?') },
          { from: 'bot', label: T("L'analyse", 'The analysis'), text: T("Je comprends et je vais vous aider. D'après ce que je constate sur votre photo, il s'agit d'une <b>pièce de vie</b> avec une partie salle à manger et une partie salon. Est-ce bien le cas ?", "I understand, and I'm here to help. From your photo, this looks like a <b>living space</b> with a dining area and a lounge area. Is that right?"), choices: [T('Oui tout à fait', 'Yes, exactly'), T('Pas vraiment', 'Not really')], pick: 0 },
          { from: 'bot', label: T('La question', 'The question'), text: T('Certains de mes conseils peuvent nécessiter des travaux. Il est important pour moi de savoir si vous êtes <b>propriétaire</b> ou <b>locataire</b> ?', 'Some of my advice may involve building work. It matters to know whether you are an <b>owner</b> or a <b>tenant</b>.'), choices: [T('Je suis locataire', "I'm a tenant"), T('Je suis propriétaire', "I'm an owner")], pick: 1 },
          {
            from: 'bot', label: T("L'ambiance", 'The mood'), text: T('<b>Quel salon vous inspire le plus ?</b> Choisissez celui qui se rapproche le plus de vos goûts :', '<b>Which living room inspires you most?</b> Pick the one closest to your taste:'), pick: 1,
            rooms: [
              { img: 'ia-deco/sim/room1.webp', echo: T("J'aime ce côté épuré", 'I like how clean it is') },
              { img: 'ia-deco/sim/room2.webp', echo: T("J'aime le côté cosy", 'I like the cosy feel') },
              { img: 'ia-deco/sim/room3.webp', echo: T("J'aime ce côté végétal", 'I like all the greenery') },
            ],
          },
          {
            from: 'bot', label: T('La palette', 'The palette'), text: T('Très bon choix ! Voici une <b>palette de couleurs</b> pour cette ambiance :', 'Great choice! Here is a <b>colour palette</b> for this mood:'), salon: 'ia-deco/sim/salon.webp',
            palette: [
              { c: '#FAF0CA', n: T('Ivoire vanillé', 'Vanilla ivory'), dark: true },
              { c: '#F4D35E', n: T('Jaune maïs', 'Corn yellow'), dark: true },
              { c: '#F95738', n: T('Orange corail', 'Coral orange') },
              { c: '#0D3B66', n: T('Bleu profond', 'Deep blue') },
            ],
          },
          {
            from: 'bot', label: T('La sélection', 'The selection'), text: T('Voici des <b>canapés</b> qui iraient bien dans votre pièce :', 'Here are some <b>sofas</b> that would suit your room:'),
            products: [
              { img: 'ia-deco/sim/elvis.webp', name: 'Elvis, canapé clic-clac 3 places en velours vert', price: '399,00 €' },
              { img: 'ia-deco/sim/lilo.webp', name: 'Lilo, canapé nuage 3/4 places beige sable', price: '1 199,00 €' },
              { img: 'ia-deco/sim/dorset.webp', name: 'Dorset Business, 3/4 places écru', price: '1 199,00 €' },
            ],
            more: T('En savoir +', 'Learn more'), brand: 'Maisons du Monde',
            rebounds: [T("Découvrir d'autres couleurs", 'Discover other colours'), T('En savoir plus sur Rhinov', 'Learn more about Rhinov'), T('Analyser ma pièce de vie', 'Analyse my living room')],
          },
        ],
      },
      {
        type: 'showcase',
        title: T('Écran par écran', 'Screen by screen'),
        items: [
          { img: 'ia-deco/chat/photos.webp', size: 'phone', t: T('Envoyer sa pièce', 'Send your room'), d: T('Une phrase ou une photo : on commence comme on veut.', 'A sentence or a photo: start however you like.') },
          { img: 'ia-deco/chat/analyse.webp', size: 'phone', t: T("L'iA regarde", 'The AI looks'), d: T("Elle décrit ce qu'elle voit et vérifie qu'elle a bien compris.", 'It describes what it sees and checks it got it right.') },
          { img: 'ia-deco/chat/question.webp', size: 'phone', t: T('Elle demande', 'It asks'), d: T('Propriétaire ou locataire : la réponse change les conseils.', 'Owner or tenant: the answer changes the advice.') },
          { img: 'ia-deco/chat/style.webp', size: 'phone', t: T('Choisir une ambiance', 'Pick a mood'), d: T('Des images plutôt que des mots pour dire ses goûts.', 'Pictures rather than words to say what you like.') },
          { img: 'ia-deco/chat/palette.webp', size: 'phone', t: T('La palette', 'The palette'), d: T('Les couleurs et leur code, à côté d’une pièce qui les porte.', 'Colours and their codes, next to a room wearing them.') },
          { img: 'ia-deco/chat/avap.webp', size: 'phone', t: T('Avant / après', 'Before / after'), d: T('Un exemple réalisé par une décoratrice Rhinov illustre le conseil.', 'An example by a Rhinov decorator illustrates the advice.') },
          { img: 'ia-deco/chat/selection.webp', size: 'phone', t: T('La sélection', 'The selection'), d: T('Des meubles du catalogue, directement dans la conversation.', 'Furniture from the catalogue, right in the conversation.') },
          { img: 'ia-deco/chat/fiche.webp', size: 'phone', t: T('La fiche produit', 'The product sheet'), d: T('Ajouter au panier ou projeter dans sa pièce, sans quitter le chat.', 'Add to cart or project it in your room, without leaving the chat.') },
          { img: 'ia-deco/chat/push.webp', size: 'phone', t: T('Passer à une décoratrice', 'Hand over to a decorator'), d: T('Pour aller plus loin, le chat propose un vrai projet Rhinov.', 'To go further, the chat offers a real Rhinov project.') },
        ],
      },
      {
        // Diag de Noël (fichier Figma « Diag de Noël », page VFinale) : le même socle, pour Maisons du Monde.
        type: 'fan',
        title: T('Mon Salon de Noël', 'My Christmas Living Room'),
        note: T('Le même socle pour Maisons du Monde, une autre mécanique : on choisit une destination, on envoie une photo, on reçoit son salon transformé.', 'The same foundation for Maisons du Monde, a different mechanic: pick a destination, send a photo, get your living room transformed.'),
        items: [
          { img: 'ia-deco/noel/m-london.webp', t: T('Noël à London', 'Christmas in London'), d: T('Le tartan sur le canapé, le thé qui infuse, un Noël feutré.', 'Tartan on the sofa, tea brewing, a hushed Christmas.') },
          { img: 'ia-deco/noel/m-paris.webp', t: T('Noël à Paris', 'Christmas in Paris'), d: T('Un appartement haussmannien, le doré du champagne, un sapin graphique.', 'A Haussmann apartment, champagne gold, a graphic tree.') },
          { img: 'ia-deco/noel/m-quebec.webp', t: T('Noël à Québec', 'Christmas in Quebec'), d: T('Un chalet dans la forêt enneigée, des plaids et des bougies.', 'A chalet in the snowy forest, throws and candles.') },
          { img: 'ia-deco/noel/m-chamonix.webp', t: T('Noël à Chamonix', 'Christmas in Chamonix'), d: T('Bonnets colorés, télésièges et Père Noël surfeur : un Noël décalé.', 'Colourful beanies, chairlifts and a surfing Santa: a quirky Christmas.') },
          { img: 'ia-deco/noel/m-jaipur.webp', t: T('Noël à Jaipur', 'Christmas in Jaipur'), d: T('Guirlandes colorées et broderies perlées, un Noël chatoyant.', 'Colourful garlands and beaded embroidery, a shimmering Christmas.') },
          { img: 'ia-deco/noel/m-mars.webp', t: T('Noël sur Mars', 'Christmas on Mars'), d: T('Boules à facettes et décorations irisées, un Noël d’une autre dimension.', 'Disco balls and iridescent decorations, a Christmas from another dimension.') },
        ],
      },
      {
        type: 'showcase',
        title: T('Le parcours', 'The flow'),
        items: [
          { img: 'ia-deco/noel/f-photo.webp', size: 'phone', t: T('Ajouter sa photo', 'Add your photo'), d: T('Un seul geste, dans le décor de sa destination.', 'One gesture, set in your destination.') },
          { img: 'ia-deco/noel/f-mail.webp', size: 'phone', t: T('Laisser son e-mail', 'Leave your email'), d: T("L'e-mail est demandé juste avant le résultat.", 'The email is asked for right before the result.') },
          { img: 'ia-deco/noel/f-prep.webp', size: 'phone', t: T('Patienter', 'Waiting'), d: T("L'écran d'attente, le temps que le salon de Noël se prépare.", 'The waiting screen, while the Christmas room is being made.') },
          { img: 'ia-deco/noel/f-result.webp', size: 'phone', t: T('Le résultat', 'The result'), d: T('L’avant / après, les partis pris, puis les pépites à acheter.', 'The before / after, the design choices, then the finds to buy.') },
          { img: 'ia-deco/noel/f-rh.webp', size: 'phone', t: T('La version Rhinov', 'The Rhinov version'), d: T('Les mêmes destinations, sous la marque Rhinov.', 'The same destinations, under the Rhinov brand.') },
          { img: 'ia-deco/noel/f-gros.webp', size: 'phone', t: T('Le gros lot', 'The jackpot'), d: T('Un jeu pour revenir, avec un projet déco à gagner.', 'A game to bring people back, with a decor project to win.') },
        ],
      },
      {
        type: 'pages',
        title: T('La page de résultat', 'The result page'),
        pages: [
          { src: 'ia-deco/noel/r-london.webp', url: 'Mon Salon de Noël · London', label: 'London' },
          { src: 'ia-deco/noel/r-mars.webp', url: 'Mon Salon de Noël · Mars', label: 'Mars' },
        ],
        mobile: 'ia-deco/noel/r-mobile.webp',
      },
    ],
  },
  {
    // La fiche produit de demain (07/12) : deux propositions Rhinov codées, réunies en un projet (Johan) : la chaise Copenhague
    // de Fabrique de Styles et le fauteuil XL Muzi d'Atmosphera. Sources : sources/raw/vibecoded/Fiche-* ; copies et captures
    // par scripts/make-protos-rhinov.mjs. Les avis des fiches sont des avis d'exemple (le prototype le dit).
    id: 'fiche-produit',
    // Sur la carte, ma hyène (Johan, 07/12) ; dans l'intro, les logos des deux marques (logo.brands), puis plus rien.
    card: 'fiche-produit/card.webp', // les deux matières en gros plan, la hyène sur la couture (scripts/make-cards.mjs)
    name: 'La fiche produit de demain',
    year: '2026',
    theme: 'light',
    colors: { bg: '#EFEAE4', fg: '#1A1A1A', accent: '#55492B', line: 'rgba(26,26,26,.12)', tile: '#F9F6EF' },
    logo: {
      src: 'brand/hyena.svg', markScale: 0.85,
      brands: [['fiche-produit/logo-fabrique-de-styles.webp', 'Fabrique de Styles'], ['fiche-produit/logo-atmosphera.svg', 'Atmosphera']],
    },
    shot: 'fiche-produit/vues/fabrique-de-styles-details.webp',
    fonts: ['Poppins:wght@400;600'],
    type: T('Product design · E-commerce', 'Product design · E-commerce'),
    role: T('Concept, design & prototype codé', 'Concept, design & coded prototype'),
    tagline: T('Deux fiches produit, repensées puis codées.', 'Two product pages, redesigned then coded.'),
    context: T(
      "Deux propositions de Rhinov à des marques de meubles : la fiche d'un produit phare, repensée puis codée pour la voir en vrai. La chaise Copenhague pour Fabrique de Styles, le fauteuil XL Muzi pour Atmosphera.",
      'Two Rhinov proposals to furniture brands: the page of a flagship product, rethought then coded to be seen for real. The Copenhague chair for Fabrique de Styles, the XL Muzi armchair for Atmosphera.',
    ),
    blocks: [
      {
        // Les deux fiches en vrai (assets/fiche-produit/live), un onglet chacune.
        type: 'live',
        title: T('Les deux fiches codées', 'The two coded product pages'),
        items: [
          {
            src: 'fiche-produit/live/fabrique-de-styles/index.html', poster: 'fiche-produit/posters/fabrique-de-styles.webp', // pas de stills : au téléphone, la carte ouvre la fiche (légère)
            url: T('Fabrique de Styles · Chaise Copenhague', 'Fabrique de Styles · Copenhague chair'), label: T('Fabrique de Styles', 'Fabrique de Styles'), sum: T("La chaise Copenhague, avec ses coloris, sa 3D et l'essai chez soi.", 'The Copenhague chair, with its colours, 3D view and try-at-home.'),
          },
          {
            src: 'fiche-produit/live/atmosphera/index.html', poster: 'fiche-produit/posters/atmosphera.webp',
            url: T('Atmosphera · Fauteuil XL Muzi', 'Atmosphera · XL Muzi armchair'), label: T('Atmosphera', 'Atmosphera'), sum: T('Le fauteuil XL Muzi, livré compressé, et les pièces qui vont avec.', 'The XL Muzi armchair, delivered compressed, and the pieces that go with it.'),          },
        ],
      },
      {
        type: 'showcase',
        title: T('Ce qui change', 'What changes'),
        items: [
          { img: 'fiche-produit/vues/fabrique-de-styles-details.webp', size: 'half', url: 'Fabrique de Styles · Dans le détail', t: T('La 3D et les cotes', '3D and dimensions'), d: T('La chaise à faire pivoter, et toutes les mesures avant de commander.', 'The chair to spin around, and every measurement before ordering.') },
          { img: 'fiche-produit/vues/fabrique-de-styles-tryon.webp', size: 'half', url: 'Fabrique de Styles · Voyez-la chez vous', t: T('Chez vous', 'At home'), d: T('Une photo de sa salle à manger : l’iA déco de Rhinov y installe la chaise.', 'A photo of your dining room: Rhinov’s AI decorator puts the chair in it.') },
          { img: 'fiche-produit/vues/atmosphera-look.webp', size: 'mid', url: 'Atmosphera · Shop the look', t: T('Le look complet', 'The complete look'), d: T('Les trois pièces de la photo, on décoche ce qu’on a déjà, le total suit.', 'The three pieces in the photo: untick what you already own, the total follows.') },
        ],
      },
      {
        type: 'showcase', row: true,
        title: T('Au téléphone', 'On the phone'),
        items: [
          { img: 'fiche-produit/mobile/fabrique-de-styles-hero.webp', size: 'phone', t: T('Copenhague', 'Copenhague'), d: T('La chaise en grand, les coloris juste dessous.', 'The chair, large, the colours right below.') },
          { img: 'fiche-produit/mobile/fabrique-de-styles-details.webp', size: 'phone', t: T('La 3D', '3D'), d: T('On la fait tourner du doigt, les cotes à un onglet.', 'Spin it with a finger, the dimensions one tab away.') },
          { img: 'fiche-produit/mobile/fabrique-de-styles-tryon.webp', size: 'phone', t: T('Chez vous', 'At home'), d: T('La photo de sa pièce, la chaise posée dedans.', 'A photo of your room, the chair placed in it.') },
          { img: 'fiche-produit/mobile/atmosphera-hero.webp', size: 'phone', t: T('Muzi', 'Muzi'), d: T('Vidéo, 360° et essai chez soi, dès la première image.', 'Video, 360° and try-at-home, from the first image.') },
          { img: 'fiche-produit/mobile/atmosphera-look.webp', size: 'phone', t: T('Le look', 'The look'), d: T('Le coin cocooning entier, pièce par pièce.', 'The whole cosy corner, piece by piece.') },
        ],
      },
    ],
  },
  {
    // Maisons du Monde · Labo (Johan, 06/11) : trois prototypes codés réunis en un projet (Pièce Rare, Catalogue Visite,
    // 24 h à la maison). Sources : sources/raw/vibecoded ; copies allégées par scripts/make-mdm-labo.mjs.
    // Décors générés avec Gemini (prompts dans les sources), heures et lumière de « 24 h » calculées dans le code.
    id: 'mdm-labo',
    card: 'mdm-labo/card.webp', // la pièce de nuit de « 24 h » et une vraie carte Pièce Rare (scripts/make-cards.mjs)
    name: 'Maisons du Monde · Labo',
    year: '2026',
    theme: 'dark',
    colors: { bg: '#1F1B16', fg: '#F7F2EA', accent: '#B4613B', line: 'rgba(247,242,234,.14)', tile: '#2B251E' },
    logo: { src: 'mdm-labo/logo.svg', invert: true, introScale: 0.7 },
    shot: 'mdm-labo/live/24h/img/jour.webp',
    fonts: ['DM+Sans:wght@400;600', 'Bodoni+Moda:ital,wght@1,500'],
    type: T('Prototypes · e-commerce', 'Prototypes · e-commerce'),
    role: T('Concept, design & prototype codé', 'Concept, design & coded prototype'),
    tagline: T('Trois prototypes pour sortir du catalogue en grille.', 'Three prototypes to get away from the grid catalogue.'),
    context: T(
      "Une initiative perso pour sortir du catalogue en grille. Trois parcours pensés en UX, maquettés dans Figma puis codés : Pièce Rare, une expérience multimarque aux couleurs de Rhinov, fait collectionner les meubles comme des cartes ; la Visite et 24 h à la maison font acheter Maisons du Monde en visitant une maison ou en vivant une journée.",
      "A personal initiative to break out of the grid catalogue. Three journeys thought through as UX, designed in Figma, then coded: Pièce Rare, a multi-brand experience in Rhinov's colours, turns furniture into collectible cards; the Tour and 24 hours at home sell Maisons du Monde by walking through a house or living through a day.",
    ),
    blocks: [
      {
        // Les trois prototypes en vrai (assets/mdm-labo/live), un onglet chacun.
        type: 'live',
        title: T('Les trois prototypes codés', 'The three coded prototypes'),
        items: [
          {
            src: 'mdm-labo/live/24h/index.html', poster: 'mdm-labo/posters/24h.webp', stills: [1, 2, 3, 4, 5].map((k) => `mdm-labo/stills/24h-${k}.webp`), url: T('Catalogue · 24 h à la maison', 'Catalogue · 24 hours at home'), label: T('24 h à la maison', '24 hours at home'), sum: T("La même pièce d'heure en heure, la lumière passe d'un meuble à l'autre.", 'The same room hour by hour, the light moving from piece to piece.'),
            hint: T('Scrolle dans le cadre pour faire passer les heures.', 'Scroll inside the frame to move through the day.'),
          },
          {
            src: 'mdm-labo/live/visite/index.html', poster: 'mdm-labo/posters/visite.webp', stills: [1, 2, 3, 4, 5].map((k) => `mdm-labo/stills/visite-${k}.webp`), url: T('Catalogue · la visite', 'Catalogue · the tour'), label: T('La visite', 'The tour'), sum: T("On visite la maison pièce par pièce et on achète ce qu'on y voit.", 'Walk through the house room by room and buy what you see.'), mobile: false,
            hint: T('Entre par la porte ou par une fenêtre, puis passe de pièce en pièce.', 'Come in through the door or a window, then go from room to room.'),
          },
          {
            src: 'mdm-labo/live/piece-rare/index.html', poster: 'mdm-labo/posters/piece-rare.webp', stills: [1, 2, 3, 4, 5].map((k) => `mdm-labo/stills/piece-rare-${k}.webp`), url: T('Pièce Rare', 'Pièce Rare'), label: T('Pièce Rare', 'Pièce Rare'), sum: T('Les meubles en cartes à collectionner, à poser dans une pièce en 3D.', 'Furniture as collectible cards, to place in a 3D room.'),
            hint: T('Ouvre un booster, puis pose tes meubles dans ta pièce en 3D.', 'Open a pack, then place your furniture in your 3D room.'),
          },
        ],
      },
      {
        type: 'showcase',
        title: T('Le jour et la nuit', 'Day and night'),
        items: [
          { img: 'mdm-labo/live/24h/img/jour.webp', size: 'half', url: '24 h à la maison · 7 h', t: T('Le jour', 'Day'), d: T('Une seule pièce, quatre coins de vie, les vrais meubles du catalogue.', 'One room, four living corners, the real pieces from the catalogue.') },
          { img: 'mdm-labo/live/24h/img/nuit.webp', size: 'half', url: '24 h à la maison · 23 h', t: T('La nuit', 'Night'), d: T('Entre les deux, les heures, le soleil et les faisceaux sont calculés dans le code.', 'In between, the hours, the sun and the light beams are computed in code.') },
        ],
      },
      {
        type: 'slides',
        title: T('La maison, pièce par pièce', 'The house, room by room'),
        items: [
          { src: 'mdm-labo/rooms/facade.webp', t: T('La façade', 'The front') },
          { src: 'mdm-labo/rooms/entree.webp', t: T("L'entrée", 'The hall') },
          { src: 'mdm-labo/rooms/sejour.webp', t: T('Le séjour', 'The living room') },
          { src: 'mdm-labo/rooms/cuisine.webp', t: T('La cuisine', 'The kitchen') },
          { src: 'mdm-labo/rooms/palier.webp', t: T('Le palier', 'The landing') },
          { src: 'mdm-labo/rooms/chambre.webp', t: T('La chambre', 'The bedroom') },
          { src: 'mdm-labo/rooms/enfant.webp', t: T("La chambre d'enfant", "The kid's room") },
        ],
      },
      {
        // Les meubles 3D de Pièce Rare (ceux qu'on pose dans « Ma pièce »), un par rareté, animés par feature3d.js ;
        // l'affiche le temps du chargement = le détourage de la carte.
        type: 'features',
        title: T('La collection en 3D', 'The collection in 3D'), titleStill: T('La collection', 'The collection'), flatOnTouch: true,
        items: [
          { img: 'mdm-labo/live/piece-rare/cut/mdm-223563.webp', model: 'mdm-labo/live/piece-rare/models/mdm-223563.glb', fit: 'contain', pos: 'center', t: T('Lin lavé', 'Lin lavé'), d: T('Commune · Maisons du Monde. Le coussin en lin.', 'Common · Maisons du Monde. The linen cushion.') },
          { img: 'mdm-labo/live/piece-rare/cut/mdm-214553.webp', model: 'mdm-labo/live/piece-rare/models/mdm-214553.glb', fit: 'contain', pos: 'center', t: T('Kalinda', 'Kalinda'), d: T('Rare · Maisons du Monde. Le tapis rond motif jungle.', 'Rare · Maisons du Monde. The round jungle print rug.') },
          { img: 'mdm-labo/live/piece-rare/cut/fermliving-podo.webp', model: 'mdm-labo/live/piece-rare/models/fermliving-podo.glb', fit: 'contain', pos: 'center', t: T('Podo', 'Podo'), d: T('Rare · Ferm Living. Le tabouret sculptural.', 'Rare · Ferm Living. The sculptural stool.') },
          { img: 'mdm-labo/live/piece-rare/cut/sklum-canape-coco.webp', model: 'mdm-labo/live/piece-rare/models/sklum-canape-coco.glb', fit: 'contain', pos: 'center', t: T('Coco', 'Coco'), d: T('Épique · Sklum. Le canapé en chenille épaisse.', 'Epic · Sklum. The thick chenille sofa.') },
          { img: 'mdm-labo/live/piece-rare/cut/design-tulip.webp', model: 'mdm-labo/live/piece-rare/models/design-tulip.glb', fit: 'contain', pos: 'center', t: T('Table Saarinen', 'Saarinen table'), d: T('Légendaire · Knoll. Une icône du design, la rareté la plus haute.', 'Legendary · Knoll. A design icon, the highest rarity.') },
        ],
      },
    ],
  },
  {
    // Lilo (07/12) : proto Rhinov Studio pour Maisons du Monde, une landing produit en images 3D pré-rendues (Cycles) lues au
    // scroll. Source : sources/raw/vibecoded/Lilo ; copie allégée et captures par scripts/make-protos-rhinov.mjs.
    // Prix, matières et coloris = ceux du prototype (fiches maisonsdumonde.com).
    id: 'lilo',
    card: 'lilo/card.webp', // le héro du prototype : le canapé dans les nuages (scripts/make-cards.mjs)
    name: 'Lilo',
    year: '2026',
    theme: 'light',
    colors: { bg: '#F3F1EE', fg: '#1D1D1F', accent: '#4E6F96', line: 'rgba(29,29,31,.12)', tile: '#FFFFFF' },
    logo: { src: 'lilo/logo.svg', introScale: 0.7 },
    shot: 'lilo/film/01.webp',
    fonts: ['Inter+Tight:wght@400;600'],
    type: T('Landing produit · 3D', 'Product landing · 3D'),
    role: T('Concept, design & prototype codé', 'Concept, design & coded prototype'),
    tagline: T('La page du canapé Lilo, en images 3D qui défilent au scroll.', 'The Lilo sofa page, in 3D frames that play as you scroll.'),
    context: T(
      "Une proposition Rhinov Studio pour Maisons du Monde : montrer ce qu'une marque peut faire de ses produits en 3D, sans shooting. La page du canapé Lilo est un seul plan-séquence en images 3D pré-rendues, que le scroll fait avancer : on s'y enfonce, on voit ce qu'il y a dessous, la bouclette, les cotes, le pouf, le tour complet, puis le salon, dans les huit coloris.",
      "A Rhinov Studio proposal for Maisons du Monde: showing what a brand can do with its products in 3D, without a photo shoot. The Lilo sofa page is a single continuous shot in pre-rendered 3D frames, driven by the scroll: you sink into it, see what's underneath, the bouclé, the dimensions, the ottoman, a full turn, then the living room, in all eight colours.",
    ),
    blocks: [
      {
        type: 'live',
        title: T('La landing codée', 'The coded landing page'),
        items: [
          {
            src: 'lilo/live/index.html', poster: 'lilo/posters/lilo.webp', stills: [1, 2, 3, 4, 5, 6].map((k) => `lilo/stills/lilo-${k}.webp`),
            url: T('Maisons du Monde · Lilo', 'Maisons du Monde · Lilo'), label: T('Lilo', 'Lilo'),
            hint: T('Scrolle dans le cadre pour faire avancer le film.', 'Scroll inside the frame to play the film.'),
          },
        ],
      },
      {
        type: 'slides',
        title: T('Les huit chapitres', 'The eight chapters'),
        items: [
          { src: 'lilo/film/01.webp', t: T('Le canapé nuage', 'The cloud sofa') },
          { src: 'lilo/film/02.webp', t: T('On s’y enfonce', 'You sink into it') },
          { src: 'lilo/film/03.webp', t: T('Tout le confort est dessous', 'All the comfort is underneath') },
          { src: 'lilo/film/04.webp', t: T('La bouclette', 'The bouclé') },
          { src: 'lilo/film/05.webp', t: T('Les cotes', 'The dimensions') },
          { src: 'lilo/film/06.webp', t: T('Le pouf', 'The ottoman') },
          { src: 'lilo/film/07.webp', t: T('Le tour complet', 'A full turn') },
          { src: 'lilo/film/08.webp', t: T('Et chez vous ?', 'And at your place?') },
        ],
      },
      {
        type: 'showcase', row: true, desk: true, // au téléphone, le bloc live montre déjà ces écrans
        title: T('Au téléphone', 'On the phone'),
        items: [
          { img: 'lilo/mobile/1.webp', size: 'phone', t: T('Le canapé nuage', 'The cloud sofa'), d: T('Le film se recadre en portrait, le canapé reste au centre.', 'The film reframes to portrait, the sofa stays centred.') },
          { img: 'lilo/mobile/2.webp', size: 'phone', t: T('Dessous', 'Underneath'), d: T('L’éclaté et sa légende, numérotés.', 'The exploded view and its numbered key.') },
          { img: 'lilo/mobile/3.webp', size: 'phone', t: T('La bouclette', 'The bouclé'), d: T('Au plus près de la matière.', 'As close to the fabric as it gets.') },
          { img: 'lilo/mobile/4.webp', size: 'phone', t: T('Le pouf', 'The ottoman'), d: T('Collé au canapé, il en fait une méridienne.', 'Pushed against the sofa, it makes a chaise longue.') },
          { img: 'lilo/mobile/5.webp', size: 'phone', t: T('Et chez vous ?', 'And at your place?'), d: T('Le salon, et les huit coloris sous le pouce.', 'The living room, and all eight colours under your thumb.') },
        ],
      },
      {
        // Les captures de travail de Johan (sources/raw/vibecoded/Lilo-captures) et le film entier, faits par
        // scripts/make-protos-rhinov.mjs. Deux grandes tuiles (le film, les matières), puis les coloris et le décor (Johan, 07/12).
        type: 'features',
        title: T('L’envers du décor', 'Behind the scenes'),
        items: [
          { video: 'lilo/coulisses/film.mp4', videoPhone: 'lilo/coulisses/film-m.mp4', img: 'lilo/coulisses/film.webp', size: 'l', pos: 'center', t: T('Le film entier', 'The whole film'), d: T('Les 896 images rendues, mises bout à bout.', 'All 896 rendered frames, back to back.') },
          { img: 'lilo/coulisses/matieres.webp', size: 'l', pos: 'center', t: T('Les matières', 'The fabrics'), d: T('Vues de très près, coloris par coloris.', 'Seen up close, colour by colour.') },
          // Les huit coloris en nuancier (item.swatches), noms et pastilles repris du prototype (SOFAS, lilo.js).
          {
            size: 'f', alt: 'Lilo', t: T('Les huit coloris', 'The eight colours'), d: T('Le canapé de face dans chaque coloris, en quatre matières.', 'The sofa from the front in every colour, in four fabrics.'),
            swatches: [
              { img: 'lilo/coulisses/coloris/ecru.webp', name: T('Écru', 'Ecru'), hex: '#e1d9d1', mat: T('Bouclette', 'Bouclé') },
              { img: 'lilo/coulisses/coloris/sable.webp', name: T('Beige sable', 'Sand beige'), hex: '#d2ccc4', mat: T('Tramé', 'Woven') },
              { img: 'lilo/coulisses/coloris/gris.webp', name: T('Gris clair chiné', 'Light grey marl'), hex: '#babab9', mat: T('Tramé', 'Woven') },
              { img: 'lilo/coulisses/coloris/bleu.webp', name: T('Bleu nuit', 'Midnight blue'), hex: '#34404f', mat: T('Bouclette', 'Bouclé') },
              { img: 'lilo/coulisses/coloris/latte.webp', name: T('Beige latte', 'Latte beige'), hex: '#b8a394', mat: T('Velours', 'Velvet') },
              { img: 'lilo/coulisses/coloris/kaki.webp', name: T('Vert kaki', 'Khaki green'), hex: '#55492b', mat: T('Velours', 'Velvet') },
              { img: 'lilo/coulisses/coloris/cognac.webp', name: T('Cognac', 'Cognac'), hex: '#683923', mat: T('Velours', 'Velvet') },
              { img: 'lilo/coulisses/coloris/camel.webp', name: T('Camel', 'Camel'), hex: '#773c18', mat: T('Cuir', 'Leather') },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'vinyl-run',
    card: 'vinyl-run/card.webp', // visuel de carte du booster (3:5, sujet centré)
    name: 'Vinyl Run',
    year: '2026',
    url: 'https://www.vinyl-run.com',
    theme: 'dark',
    colors: { bg: '#111110', fg: '#f0ede6', accent: '#EDF10C', line: 'rgba(240,237,230,.14)', tile: '#1b1b19' },
    logo: { src: 'vinyl-run/logo.svg', invert: true },
    shot: 'vinyl-run/features/map.webp',
    fonts: ['Space+Grotesk:wght@400;700', 'Bodoni+Moda:ital,wght@1,500'],
    type: T('Web design · Commerce local', 'Web design · Local retail'),
    role: T('Design & développement', 'Design & development'),
    tagline: T('Le disquaire de Saint-Pierre, en ligne.', "Saint-Pierre's record store, online."),
    context: T(
      "Disquaire indépendant à Saint-Pierre, à La Réunion, depuis 2017. J'ai conçu et développé son site : vitrine, inventaire en ligne et magazine.",
      'Independent record store in Saint-Pierre, Réunion Island, since 2017. I designed and built its site: storefront, live inventory and magazine.',
    ),
    blocks: [
      {
        type: 'identity',
        note: T('Ambiance « Sonic Volcano » : nuit, néon, éditorial.', '“Sonic Volcano” mood: night, neon, editorial.'),
        alt: { bg: '#EDF10C', invert: false },
        palette: [
          { c: '#111110', n: T('Nuit', 'Night') },
          { c: '#f0ede6', n: T('Pochette', 'Sleeve') },
          { c: '#EDF10C', n: T('Néon', 'Neon') },
        ],
        fonts: [
          { family: 'Space Grotesk', weight: 700, role: T('Interface & texte', 'Interface & text') },
          { family: 'Bodoni Moda', italic: true, weight: 500, role: T('Titres éditoriaux', 'Editorial titles') },
        ],
      },
      {
        type: 'pages',
        pages: [
          { src: 'vinyl-run/pages/home.webp', url: 'vinyl-run.com', label: T('Accueil', 'Home') },
          { src: 'vinyl-run/pages/blog.webp', url: 'vinyl-run.com/blog', label: T('Magazine', 'Magazine') },
        ],
        mobile: 'vinyl-run/pages/m-home.webp',
        titlePhone: T('La page d’accueil', 'The home page'),
        mobileShots: [1, 2, 3, 4].map((k) => `vinyl-run/pages/m/${k}.webp`),
      },
      {
        // Illustrations 3D (scripts/blender/make-features.py) à la place des captures (Johan, 06/11).
        type: 'features',
        items: [
          { img: 'vinyl-run/features3d/map.webp', model: 'vinyl-run/features3d/map.glb', fit: 'contain', pos: 'center', size: 'l', t: T("La carte de l'île", 'The island map'), d: T('La boutique placée sur La Réunion, dessinée en courbes de niveau.', 'The shop pinned on Réunion, drawn in contour lines.') },
          { img: 'vinyl-run/features3d/chat.webp', model: 'vinyl-run/features3d/chat.glb', fit: 'contain', pos: 'center', size: 't', t: T('Chat avec le disquaire', 'Chat with the shop'), d: T('Une question sur un disque ? Réponse en direct, depuis une console admin.', 'A question about a record? Answered live, from an admin console.') },
          { img: 'vinyl-run/features3d/inventory.webp', model: 'vinyl-run/features3d/inventory.glb', fit: 'contain', pos: 'center', size: 'w', t: T('Inventaire Discogs en direct', 'Live Discogs inventory'), d: T('Tout le stock, synchronisé depuis Discogs.', 'The whole stock, synced from Discogs.') },
          { img: 'vinyl-run/features3d/player.webp', model: 'vinyl-run/features3d/player.glb', fit: 'contain', pos: 'center', size: 'w', t: T('Lecteur péi', 'Island player'), d: T('Des morceaux réunionnais pendant la visite.', 'Réunion tracks playing while you browse.') },
          { img: 'vinyl-run/features3d/demande.webp', model: 'vinyl-run/features3d/demande.glb', fit: 'contain', pos: 'center', size: 's', t: T('Demande spéciale', 'Special request'), d: T('Un formulaire pour chercher un vinyle précis.', 'A form to hunt down a specific record.') },
        ],
      },
      {
        type: 'stack',
        nodes: [
          { name: 'Discogs API', d: T('Inventaire & arrivages', 'Inventory & arrivals') },
          { name: 'Supabase', d: T('Chat en direct', 'Live chat') },
          { name: 'Brevo', d: T('Newsletter & alertes', 'Newsletter & alerts') },
          { name: 'Vercel', d: T('Hébergement & API', 'Hosting & API') },
          { name: 'GitHub Actions', d: T('Automatisations', 'Automations') },
          { name: 'Claude', d: T('Routine magazine', 'Magazine routine') },
        ],
        autos: [
          { when: T('Chaque lundi', 'Every Monday'), d: T('Les arrivages Discogs de la semaine alimentent la newsletter.', "The week's Discogs arrivals feed the newsletter.") },
          { when: T('Chaque article', 'Every article'), d: T('Rédigé par une routine Claude, images générées, publié par une Action.', 'Written by a Claude routine, images generated, shipped by an Action.') },
          { when: T('À la publication', 'On publish'), d: T('IndexNow signale les nouvelles pages à Bing.', 'IndexNow pings Bing with the new pages.') },
        ],
      },
      {
        type: 'outcome',
        stats: [
          // Chiffres relevés le 06/11/2026 : inventaire Discogs (vendeur Vinylrun974) et Search Console depuis la mise en ligne (mai 2026).
          { v: 2763, l: T('références en ligne, synchronisées depuis Discogs', 'records online, synced from Discogs'), sep: true },
          { v: 30855, l: T('impressions sur Google en 6 mois', 'Google impressions in 6 months'), sep: true },
          { v: 1983, l: T('visites venues de Google', 'visits from Google'), sep: true },
        ],
      },
    ],
  },

  {
    id: 'nookdex',
    card: 'nookdex/card.webp', // visuel de carte du booster (3:5, sujet centré)
    name: 'NookDex',
    year: '2026',
    url: 'https://nookdex.com',
    theme: 'light',
    colors: { bg: '#f4ecdc', fg: '#2b2230', accent: '#b8433d', line: 'rgba(43,34,48,.14)', tile: '#e9dcc3' },
    logo: { src: 'nookdex/logo.webp', mark: 'nookdex/logo-mark.webp', markScale: 0.72 }, // mark : le « o » Pokéball du logo, réduit comme le coq MFT
    shot: 'nookdex/room.webp',
    fonts: ['Press+Start+2P', 'VT323'],
    type: T('Product design · Jeu', 'Product design · Game'),
    role: T('Design produit & illustration', 'Product design & illustration'),
    tagline: T('Une collection Pokémon rangée dans un bureau peint à la main.', 'A Pokémon card collection, tidied up in a hand painted room.'),
    context: T(
      "Suivre sa collection de cartes Pokémon, c'est souvent un tableur. NookDex en fait un petit bureau cosy qu'on a envie d'ouvrir chaque soir. Projet perso, de l'illustration au code.",
      'Tracking a Pokémon card collection usually means a spreadsheet. NookDex turns it into a cosy little room you want to open every night. Personal project, from illustration to code.',
    ),
    blocks: [
      {
        type: 'identity',
        note: T('Aquarelle pour le décor, pixel pour les écrans.', 'Watercolor for the room, pixels for the screens.'),
        alt: { bg: '#2b2230' },
        palette: [
          { c: '#f4ecdc', n: T('Papier', 'Paper') },
          { c: '#2b2230', n: T('Encre', 'Ink') },
          { c: '#b8433d', n: T('Rouge', 'Red') },
          { c: '#a8701a', n: T('Or', 'Gold') },
          { c: '#3f8a4f', n: T('Vert', 'Green') },
        ],
        fonts: [
          { family: 'Press Start 2P', size: 0.5, role: T('NookDex OS', 'NookDex OS') },
          { family: 'VT323', size: 1.1, role: T("L'écran du vieil ordi", 'The old computer screen') },
        ],
      },
      {
        // Vitrine (Johan, 06/11 : le bento recadrait tout, l'outil ne se voyait pas) : les écrans en grand et entiers.
        type: 'showcase',
        items: [
          { img: 'nookdex/room.webp', url: 'nookdex.com', t: T('Le bureau', 'The room'), d: T("Chaque extension est un classeur sur l'étagère ; la lampe, la radio et le chat sont vivants.", 'Each set is a binder on the shelf; the lamp, the radio and the cat are alive.') },
          { img: 'nookdex/binder.webp', url: 'nookdex.com', t: T('Les classeurs', 'Binders'), d: T('Les cartes se rangent page par page, comme dans le vrai.', 'Cards go in page by page, like the real thing.') },
          { img: 'nookdex/os-home.webp', size: 'half', url: 'nookdex.com · NookDex OS', t: T('NookDex OS', 'NookDex OS'), d: T('Le vieil ordinateur affiche la valeur de la collection.', 'The old computer shows the collection value.') },
          { img: 'nookdex/os-cards.webp', size: 'half', url: 'nookdex.com · NookDex OS', t: T('Toutes les cartes', 'All cards'), d: T('Recherche et filtres par langue, rareté, extension.', 'Search and filters by language, rarity, set.') },
          { img: 'nookdex/sheet.webp', url: 'nookdex.com', t: T('La fiche carte', 'Card sheet'), d: T('Prix du jour et tendance sur 7 et 30 jours.', "Today's price and 7 / 30 day trends.") },
          { video: 'nookdex/game.mp4', img: 'nookdex/game-poster.webp', pixel: true, size: 'half', url: 'nookdex.com · NookBoy', t: T('Nook Survivors', 'Nook Survivors'), d: T('Le jeu caché dans la Game Boy du bureau : vague 300, la finale.', "The game hidden in the room's Game Boy: wave 300, the finale.") },
          { img: 'nookdex/game-ligue.webp', pixel: true, size: 'half', url: 'nookdex.com · NookBoy', t: T('La Ligue', 'The League'), d: T('Après la vague 300, le Conseil 4 attend les meilleurs joueurs.', 'Past wave 300, the Elite Four waits for the best players.') },
        ],
      },
      {
        type: 'screens',
        items: [
          { src: 'nookdex/pages/extensions.webp', url: 'nookdex.com/extensions', label: T('Extensions', 'Sets') },
          { src: 'nookdex/pages/marche.webp', url: 'nookdex.com/marche', label: T('Le marché', 'The market') },
          { src: 'nookdex/pages/calendrier.webp', url: 'nookdex.com/calendrier-des-sorties', label: T('Les sorties', 'Releases') },
        ],
      },
      {
        type: 'stack',
        nodes: [
          { name: 'Next.js', d: T("L'app & la boutique", 'App & shop') },
          { name: 'Supabase', d: T('Comptes & synchro', 'Accounts & sync') },
          { name: 'TCGdex', d: T('Données des cartes', 'Card data') },
          { name: 'Cardmarket', d: T('Prix FR & JAP', 'FR & JP prices') },
          { name: 'TCGplayer', d: T('Prix EN & scans', 'EN prices & scans') },
          { name: 'GitHub Actions', d: T('Automatisations', 'Automations') },
        ],
        autos: [
          { when: T('Chaque jour', 'Every day'), d: T('Les prix Cardmarket du jour, puis les posts sociaux des plus grosses variations.', "Today's Cardmarket prices, then social posts on the biggest moves.") },
          { when: T('Chaque lundi', 'Every Monday'), d: T('Le courrier du lundi et la veille des nouvelles cartes.', 'The Monday mail and the new cards watch.') },
          { when: T('Chaque dimanche', 'Every Sunday'), d: T('Les chiffres de la semaine.', "The week's numbers.") },
        ],
      },
      {
        type: 'outcome',
        stats: [
          { v: 43000, l: T('cartes', 'cards'), sep: true },
          { v: 3, l: T('langues de cartes : FR, EN, JAP', 'card languages: FR, EN, JP') },
          { v: 110, suffix: '+', l: T('dresseurs y rangent leurs cartes', 'trainers keep their cards there') },
        ],
      },
    ],
  },

  {
    id: 'myfrenchtool',
    card: 'myfrenchtool/card.webp', // visuel de carte du booster (3:5, sujet centré)
    name: 'MyFrenchTool',
    year: '2026',
    url: 'https://myfrenchtool.com',
    theme: 'blue',
    colors: { bg: '#0052CC', fg: '#ffffff', accent: '#ffffff', line: 'rgba(255,255,255,.18)', tile: '#ffffff', surface: '#F5F5F7', surfaceFg: '#050505', surfaceLine: 'rgba(5,5,5,.1)' },
    logo: { src: 'myfrenchtool/logo.svg', mark: 'myfrenchtool/logo-mark.svg', markScale: 0.68 }, // mark : le coq seul (cartes du tirage), réduit : plein, il pèse plus que les autres
    shot: 'myfrenchtool/home-hero.webp',
    fonts: ['Geist:wght@700', 'Bodoni+Moda:ital,wght@1,500'],
    type: T('Product & brand design', 'Product & brand design'),
    role: T('Design produit & marque', 'Product & brand design'),
    tagline: T("L'annuaire des meilleurs outils SaaS français.", 'The directory of the best French SaaS tools.'),
    context: T(
      "Indés, TPE et PME cherchent des outils français, conformes RGPD et hébergés en Europe. J'ai créé l'annuaire de A à Z : marque, produit, contenu et automatisations.",
      'Freelancers and small businesses look for French, GDPR compliant, EU hosted tools. I built the directory end to end: brand, product, content and automations.',
    ),
    blocks: [
      {
        type: 'identity',
        note: T('Le coq, en formes pleines, lisible jusqu’au favicon.', 'The rooster, in solid shapes, readable down to the favicon.'),
        logoSurface: '#0052CC',
        alt: { bg: '#ffffff', src: 'myfrenchtool/logo-dark.svg' },
        palette: [
          { c: '#0052CC', n: T('Bleu France', 'French blue') },
          { c: '#1a6fe0', n: T('Bleu clair', 'Light blue') },
          { c: '#050505', n: T('Encre', 'Ink') },
          { c: '#F5F5F7', n: T('Gris doux', 'Soft grey') },
        ],
        fonts: [
          { family: 'Geist', weight: 700, role: T('Titres & interface', 'Titles & interface') },
          { family: 'Bodoni Moda', italic: true, weight: 500, role: T('L’accent « made in France »', 'The “made in France” accent') },
        ],
      },
      {
        type: 'pages',
        pages: [
          { src: 'myfrenchtool/pages/home.webp', url: 'myfrenchtool.com', label: T('Accueil', 'Home') },
          { src: 'myfrenchtool/pages/tool.webp', url: 'myfrenchtool.com/tool/aircall', label: T('Fiche outil', 'Tool page') },
          { src: 'myfrenchtool/pages/brand.webp', url: 'myfrenchtool.com/marque', label: T('Page marque', 'Brand page') },
        ],
        mobile: 'myfrenchtool/pages/m-home.webp',
        titlePhone: T('La page d’accueil', 'The home page'),
        mobileShots: [1, 2, 3, 4].map((k) => `myfrenchtool/pages/m/${k}.webp`),
      },
      {
        type: 'features',
        soft: true, // tuiles blanches : lumière douce pour garder le bleu France (feature3d.js)
        items: [
          { img: 'myfrenchtool/features3d/tool.webp', model: 'myfrenchtool/features3d/tool.glb', fit: 'contain', pos: 'center', size: 'l', t: T('Fiches outil en bento', 'Bento tool pages'), d: T('Prix, avis et alternatives au même endroit.', 'Pricing, reviews and alternatives in one place.') },
          { img: 'myfrenchtool/features3d/quiz.webp', model: 'myfrenchtool/features3d/quiz.glb', fit: 'contain', pos: 'center', size: 'w', t: T('Quiz de recommandation', 'Recommendation quiz'), d: T('Quelques questions, les outils adaptés.', 'A few questions, the right tools.') },
          { img: 'myfrenchtool/features3d/barometre.webp', model: 'myfrenchtool/features3d/barometre.glb', fit: 'contain', pos: 'center', size: 't', t: T('Baromètre du SaaS français', 'French SaaS barometer'), d: T('Les données du catalogue, publiées en open data.', 'Catalog data, published as open data.') },
          { img: 'myfrenchtool/features3d/cover.webp', model: 'myfrenchtool/features3d/cover.glb', fit: 'contain', pos: 'center', size: 's', t: T('Covers générées', 'Generated covers'), d: T('Chaque comparatif a sa cover, aux couleurs des outils.', 'Every comparison gets its cover, in the tools’ colors.') },
          { img: 'myfrenchtool/features3d/blog.webp', model: 'myfrenchtool/features3d/blog.glb', fit: 'contain', pos: 'center', size: 's', t: T('Le blog', 'The blog'), d: T('Écrit pour Google, les lecteurs et les IA.', 'Written for Google, readers and AI.') },
        ],
      },
      {
        type: 'stack',
        nodes: [
          { name: 'Next.js', d: T('Site & contenus MDX', 'Site & MDX content') },
          { name: 'Vercel', d: T('Hébergement & analytics', 'Hosting & analytics') },
          { name: 'Claude', d: T('Routine éditoriale', 'Editorial routine') },
          { name: 'GitHub Actions', d: T('Publication auto', 'Auto publishing') },
          { name: 'Search Console', d: T('Pilotage SEO', 'SEO steering') },
          { name: 'data.gouv.fr', d: T('Open data', 'Open data') },
        ],
        autos: [
          { when: T('2 fois par semaine', 'Twice a week'), d: T('Un agent Claude écrit un article, son post LinkedIn et un mail récap. Une Action le publie.', 'A Claude agent writes an article, its LinkedIn post and a recap email. An Action ships it.') },
          { when: T('Chaque lundi', 'Every Monday'), d: T("L'annuaire officiel des Plateformes Agréées est relu pour mettre les fiches à jour.", 'The official e-invoicing platforms register is checked to keep tool pages current.') },
          { when: T('Chaque jour', 'Every day'), d: T('IndexNow signale les nouvelles pages à Bing.', 'IndexNow pings Bing with the new pages.') },
        ],
      },
      {
        type: 'outcome',
        // Trafic relevé dans le rapport hebdo MFT du 05/11/2026 (Search Console sur 28 jours, Bing Webmaster) ; catalogue à revérifier.
        stats: [
          { v: 60, suffix: '+', l: T('outils SaaS français référencés', 'French SaaS tools listed') },
          { v: 13146, l: T('impressions sur Google en 28 jours', 'Google impressions in 28 days'), sep: true },
          { v: 169, l: T('pages indexées par Bing', 'pages indexed by Bing') },
        ],
      },
    ],
  },

  {
    id: 'mesk',
    card: 'mesk/card.webp', // visuel de carte du booster (3:5, sujet centré)
    name: 'Mesk',
    year: '2026',
    url: null,
    theme: 'dark',
    colors: { bg: '#0E0E0E', fg: '#F2EEE6', accent: '#C2452C', line: 'rgba(242,238,230,.16)', tile: '#E6E0D4', surface: '#F2EEE6', surfaceFg: '#0E0E0E', surfaceLine: 'rgba(14,14,14,.14)' },
    logo: { src: 'mesk/meskal-records-logo.svg', invert: true },
    shot: 'mesk/slides/p11.webp',
    fonts: ['Anton', 'Archivo:wght@400;600'],
    type: T('Identité de marque', 'Brand identity'),
    role: T('Direction artistique', 'Art direction'),
    tagline: T('Un disquaire, une marque et un DJ, avec la même tête.', 'A record store, a brand and a DJ, all with the same face.'),
    context: T(
      'Un disquaire (Meskal Records), une marque (Chez Mesk) et une scène (DJ Mesk). Une seule direction : même lettrage, même trait, même visage.',
      'A record store (Meskal Records), a brand (Chez Mesk) and a stage (DJ Mesk). One direction: same lettering, same line, same face.',
    ),
    blocks: [
      {
        type: 'identity',
        note: T('Le lettrage est dessiné à la main. Le visage circule dans les trois signes.', 'The lettering is hand drawn. The face travels across all three signs.'),
        signs: [
          { src: 'mesk/meskal-records-logo.svg', name: 'Meskal Records', role: T('Le shop', 'The shop'), d: T('Devanture, sacs, étiquettes, tampon.', 'Shopfront, bags, price tags, stamp.') },
          { src: 'mesk/chez-mesk-vertical.svg', name: 'Chez Mesk', role: T('La marque', 'The brand'), d: T('Sticker, tote, casquette, tee.', 'Sticker, tote, cap, tee.') },
          { src: 'mesk/dj-mesk-logo.svg', name: 'DJ Mesk', role: T('La scène', 'The stage'), d: T('Flyers, affiches de set, line-up.', 'Flyers, set posters, line-ups.') },
        ],
        palette: [
          { c: '#0E0E0E', n: T('Noir sillon', 'Groove black') },
          { c: '#F2EEE6', n: T('Blanc pochette', 'Sleeve white') },
          { c: '#C2452C', n: T('Brique', 'Brick') },
          { c: '#E7017F', n: T('Rose Layup', 'Layup pink') },
        ],
        fonts: [
          { family: 'Anton', role: T('Les titres', 'Titles'), upper: true },
          { family: 'Archivo', weight: 400, role: T('Le texte courant', 'Body text') },
        ],
      },
      {
        type: 'slides',
        items: [
          { src: 'mesk/slides/p06.webp', t: T('Le visage', 'The face') },
          { src: 'mesk/slides/p11.webp', t: T('Le shop', 'The shop') },
          { src: 'mesk/slides/p12.webp', t: T('Les caisses', 'The crates') },
          { src: 'mesk/slides/p13.webp', t: T('Les goodies', 'Merch') },
          { src: 'mesk/slides/p09.webp', t: T('Instagram', 'Instagram') },
          { src: 'mesk/slides/p14.webp', t: T('Expo Layup, Toulouse', 'Layup show, Toulouse') },
          { src: 'mesk/slides/p10.webp', t: T('Qui va où', 'What goes where') },
          { src: 'mesk/slides/p16.webp', t: T('Ce qui tient, ce qui casse', 'Dos and don’ts') },
        ],
      },
    ],
  },
];

export const projectById = (id) => PROJECTS.find((p) => p.id === id);
export const nextProject = (id) => PROJECTS[(PROJECTS.findIndex((p) => p.id === id) + 1) % PROJECTS.length];
