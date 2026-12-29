// Builds the static ColdSnap pages:
//   tools/coldsnap-site/index.html    ->  coldsnap/index.html (French, served at /)
//                                     ->  coldsnap/en/index.html (English, served at /en/)
//   tools/coldsnap-site/project.html  ->  coldsnap/projets/index.html and coldsnap/projets/<id>/index.html (French)
//                                     ->  coldsnap/en/projects/index.html and coldsnap/en/projects/<id>/index.html (English)
//   and coldsnap/sitemap.xml with every page and its hreflang twin.
// The homepage template carries the English text plus data-i18n keys; French comes from
// coldsnap/js/i18n-strings.js, the same file the browser uses for script-made text.
// Project pages reuse the homepage's header, footer and language redirect (the
// <!-- partial:name --> blocks) and take their text from coldsnap/data/projects.js.
// It also minifies coldsnap/css/coldsnap.css into coldsnap.min.css, js/coldsnap.js and
// data/projects.js into .min.js copies (esbuild, via npx) and versions them by content, so
// pages (404 and legal included) never need a manual ?v= bump for those.
// Run after editing a template, the strings, the CSS, coldsnap.js or the projects:  node tools/coldsnap-build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(root, 'coldsnap');
const SITE_URL = 'https://coldsnap.fr';
const read = path => readFileSync(join(root, path), 'utf8');

const template = read('tools/coldsnap-site/index.html');
const projectTemplate = read('tools/coldsnap-site/project.html');
const sandbox = { window: {} };
vm.runInNewContext(read('coldsnap/js/i18n-strings.js'), sandbox);
const { FR, TITLES } = sandbox.window.CS_STRINGS;
const data = {};
vm.runInNewContext(read('coldsnap/data/projects.js') + '\nthis.projects = COLDSNAP_ALL_PROJECTS;', data);
// hidden: true only keeps a project out of what visitors browse (cards, lists, services, related,
// noscript list). Everything else uses ALL_PROJECTS: its pages, sitemap, structured data, llms.txt.
const ALL_PROJECTS = data.projects.filter(p => p.id && p.id !== 'unique-id');
const PROJECTS = ALL_PROJECTS.filter(p => !p.hidden);

const escapeAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Shared blocks of the homepage template, reused by the project pages.
const partials = {};
for (const [, name, body] of template.matchAll(/<!-- partial:(\w+)[^>]*-->([\s\S]*?)<!-- \/partial:\1 -->/g)) {
  partials[name] = body.trim();
}
for (const name of ['redirect', 'header', 'footer']) {
  if (!partials[name]) throw new Error(`Missing <!-- partial:${name} --> block in the homepage template`);
}
// Project pages load the same CSS and string files as the homepage, at the same ?v= version.
const versionOf = file => {
  const match = template.match(new RegExp(file.replace(/[./]/g, '\\$&') + '\\?v=(\\w+)'));
  if (!match) throw new Error(`No ?v= version for ${file} in the homepage template`);
  return match[1];
};

// ── CSS and JS ───────────────────────────────────────────────
// Edit coldsnap.css; pages load coldsnap.min.css?v=<hash of its content>. Same for the two
// big homepage scripts: edit js/coldsnap.js and data/projects.js, pages load the .min.js copies.
const minify = (source, loader) => {
  try {
    return execSync(`npx -y esbuild@0.24.0 --loader=${loader} --minify --log-level=error`, { input: source, cwd: root, encoding: 'utf8', maxBuffer: 16 << 20 });
  } catch (e) {
    console.warn(`esbuild unavailable, ${loader} is not minified:`, e.message.split('\n')[0]);
    return source;
  }
};
const hashOf = text => createHash('sha256').update(text).digest('hex').slice(0, 10);
const minifyJs = (src, out) => {
  const min = minify(read(src), 'js');
  writeFileSync(join(root, out), min);
  return hashOf(min);
};
const COLDSNAP_JS_VERSION = minifyJs('coldsnap/js/coldsnap.js', 'coldsnap/js/coldsnap.min.js');
const PROJECTS_JS_VERSION = minifyJs('coldsnap/data/projects.js', 'coldsnap/data/projects.min.js');

const cssSource = read('coldsnap/css/coldsnap.css');
const cssMin = minify(cssSource, 'css');
writeFileSync(join(site, 'css', 'coldsnap.min.css'), cssMin);
const CSS_VERSION = hashOf(cssMin);
// 404 and legal pages are written by hand; keep their stylesheet link on the same version.
for (const page of ['404.html', 'legal/index.html', 'legal/cgv/index.html', 'legal/confidentialite/index.html', 'legal/charte/index.html']) {
  const file = join(site, page);
  const html = readFileSync(file, 'utf8');
  const next = html.replace(/coldsnap(\.min)?\.css\?v=\w+/g, `coldsnap.min.css?v=${CSS_VERSION}`);
  if (next !== html) writeFileSync(file, next);
}

const LANGS = {
  fr: { home: '/', projects: '/projets/', ogLocale: 'fr_FR', ogLocaleAlt: 'en_GB' },
  en: { home: '/en/', projects: '/en/projects/', ogLocale: 'en_GB', ogLocaleAlt: 'fr_FR' },
};
const HOME = {
  fr: { description: FR['meta.description'], ogDescription: FR['meta.ogDescription'] },
  en: {
    description: 'Gamification studio on the French Riviera, working worldwide: interactive museum installations, educational games and cross-platform apps.',
    ogDescription: 'Interactive installations, educational games and cross-platform apps. Based on the French Riviera, working worldwide.',
  },
};
// English for the strings the project pages use; French is in i18n-strings.js.
const EN = {
  'project.home': 'Home',
  'project.viewer': 'Open in the viewer',
  'projects.description': 'All ColdSnap projects: interactive installations, games, Flutter apps, web platforms and open-source tools.',
  'footer.projects': 'All projects',
  'work.title': 'Projects',
  'nav.cta': 'Start a project',
  'modal.features': 'Features',
  'modal.tech': 'Technologies',
  'filter.Interactive Installations': 'Installations',
  'filter.Games': 'Games',
  'filter.Flutter Apps': 'Apps',
  'filter.Web Platforms': 'Web platforms',
  'filter.Open Source': 'Open source',
  'project.related': 'Related projects',
  'project.seeAll': 'All our {service}',
};
const say = (lang, key) => (lang === 'fr' && key in FR ? FR[key] : EN[key]);
const field = (project, name, lang) =>
  lang === 'fr' && project.fr && project.fr[name] !== undefined ? project.fr[name] : project[name];

const missing = new Set();
function translate(html) {
  const fr = key => {
    if (key in FR) return FR[key];
    missing.add(key);
    return null;
  };
  // <tag data-i18n="key">text</tag> and <tag data-i18n-html="key">markup</tag> (leaf elements)
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-i18n(-html)?="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (all, open, tag, isHtml, key, inner, close) => {
      const value = fr(key);
      return value === null ? all : open + (isHtml ? value : escapeText(value)) + close;
    });
  // data-i18n-attr="attr:key, attr2:key2"
  html = html.replace(/<[a-z0-9]+\b[^>]*\sdata-i18n-attr="([^"]+)"[^>]*>/g, (tag, spec) => {
    for (const pair of spec.split(',')) {
      const [attr, key] = pair.split(':').map(s => s.trim());
      const value = fr(key);
      if (value !== null) tag = tag.replace(new RegExp(`(\s${attr}=")[^"]*"`), `$1${escapeAttr(value)}"`);
    }
    return tag;
  });
  // the legal pages pick their language from ?lang=fr
  html = html.replace(/(data-legal-href="([^"]+)"[^>]*?\shref=")[^"]*"/g, '$1$2?lang=fr"');
  return html;
}

function fill(html, vars) {
  for (const [key, value] of Object.entries(vars)) html = html.replaceAll(`{{${key}}}`, value);
  return html;
}

const written = [];
function write(path, html, lang) {
  if (lang === 'fr') html = translate(html);
  const leftover = html.match(/\{\{[a-z_:]+\}\}/);
  if (leftover) throw new Error(`Unfilled placeholder ${leftover[0]} in ${path}`);
  mkdirSync(dirname(join(site, path)), { recursive: true });
  writeFileSync(join(site, path), html);
  written.push(`${path}  ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
}

const BANNER = 'Generated by tools/coldsnap-build.mjs from tools/coldsnap-site/. Do not edit by hand.';
const BOOT_VERSION = '20261210a';
const shared = (lang, pathFr, pathEn) => ({
  banner: BANNER,
  // js/boot.js, relative to the page so it also loads on nathandecastro.com/coldsnap/.
  boot_src: '../'.repeat((lang === 'fr' ? pathFr : pathEn).split('/').filter(Boolean).length) + `js/boot.js?v=${BOOT_VERSION}`,
  viewer_data_version: VIEWER_DATA_VERSION,
  lang,
  og_locale: LANGS[lang].ogLocale,
  og_locale_alt: LANGS[lang].ogLocaleAlt,
  path_fr: pathFr,
  path_en: pathEn,
  projects_index: LANGS[lang].projects,
  ...Object.fromEntries(SERVICES.map(sv => [`svc_${sv.id.replace('-', '_')}`, sv.path[lang]])),
  current_fr: lang === 'fr' ? ' aria-current="page"' : '',
  current_en: lang === 'en' ? ' aria-current="page"' : '',
});

// ── Media ────────────────────────────────────────────────────
// Light copies made by tools/coldsnap-media.py, same naming as mediaVariant() in js/coldsnap.js.
const isVideo = src => /\.(mp4|webm)(\?|$)/i.test(src);
const variant = (src, suffix) => src.replace(/\.[a-z0-9]+(\?.*)?$/i, (_, query) => '-' + suffix + (query || ''));

// Width and height of a WebP file, so images reserve their space before loading.
function webpSize(src) {
  const file = join(site, src.split('?')[0]);
  if (!existsSync(file)) return null;
  const b = readFileSync(file);
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (chunk === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}
const sizeAttrs = src => {
  const size = webpSize(src);
  return size ? ` width="${size.w}" height="${size.h}"` : '';
};

// Half-size copies (tools/coldsnap-media.py) that phones pick through srcset.
const small = src => variant(src, 'sm.webp');
const srcsetAttr = (src, sizes) => {
  const big = webpSize(src);
  const sm = webpSize(small(src));
  return big && sm ? ` srcset="${escapeAttr(small(src))} ${sm.w}w, ${escapeAttr(src)} ${big.w}w" sizes="${sizes}"` : '';
};

// Width and height of every viewer image and card thumbnail (and their -sm copies), for the
// script-made viewer and project cards: written to data/viewer-data.js further down.
const mediaSizes = {};
const addSize = src => {
  const key = src.split('?')[0];
  const size = webpSize(key);
  if (size) mediaSizes[key] = [size.w, size.h];
};
for (const p of ALL_PROJECTS) {
  for (const lang of ['en', 'fr']) {
    const thumb = field(p, 'thumbnail', lang);
    if (thumb) [thumb, small(thumb)].forEach(addSize);
    for (const src of field(p, 'media', lang) || []) {
      const view = variant(src, 'view.webp');
      [view, small(view)].forEach(addSize);
    }
  }
}

// Landscape shots take two gallery columns, phone screenshots one.
const shotClass = src => {
  const size = webpSize(src);
  return size && size.w > size.h ? 'sub-shot sub-shot--wide' : 'sub-shot';
};

function projectMedia(project, lang) {
  const media = field(project, 'media', lang) || [];
  const alts = field(project, 'alt', lang) || [];
  const items = media.map((src, i) => ({
    video: isVideo(src),
    alt: alts[i] || project.title,
    full: src,
    view: isVideo(src) ? variant(src, 'view.mp4') : variant(src, 'view.webp'),
    poster: variant(src, 'view.webp'),
  }));
  const thumbnail = field(project, 'thumbnail', lang);
  if (!items.length && thumbnail) items.push({ alt: project.title, full: thumbnail, view: thumbnail, poster: thumbnail });
  return items;
}

const absolute = path => SITE_URL + path.split('?')[0];
// 1200×630 share card for pages without a screenshot of their own.
const ogImage = lang => `${SITE_URL}/assets/og-coldsnap${lang === 'en' ? '-en' : ''}.png`;
const shareImage = (project, lang) => {
  const thumbnail = field(project, 'thumbnail', lang);
  if (thumbnail) return absolute(thumbnail);
  const first = projectMedia(project, lang)[0];
  return first ? absolute(first.poster) : ogImage(lang);
};

// ≤155 characters, cut on a word.
function metaDescription(text) {
  text = String(text || '').replace(/\s+/g, ' ').trim();
  if (text.length <= 155) return text;
  return text.slice(0, 154).replace(/[\s,;:.]+\S*$/, '') + '…';
}

// ── Pages ────────────────────────────────────────────────────
const projectPath = (lang, id) => `${LANGS[lang].projects}${id}/`;
const icon = name => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${String(name).replace(/^fa-/, '')}"/></svg>`;
const CATEGORY_ICONS = {
  'Interactive Installations': 'desktop',
  'Games': 'gamepad',
  'Flutter Apps': 'mobile',
  'Web Platforms': 'globe',
  'Open Source': 'code',
};
const APP_CATEGORY = {
  'Games': 'GameApplication',
  'Flutter Apps': 'MobileApplication',
  'Web Platforms': 'WebApplication',
  'Open Source': 'DeveloperApplication',
};
const resolveHref = href => (href.startsWith('/apps/') ? 'https://nathandecastro.com' + href : href);
// Same id as the full Organization block on the homepage.
const ORGANIZATION = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'ColdSnap', url: `${SITE_URL}/` };

const crumbs = items => items.map(([label, href]) => href
  ? `          <li><a href="${href}">${escapeText(label)}</a></li>`
  : `          <li aria-current="page">${escapeText(label)}</li>`).join('\n');
const breadcrumbLd = items => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, href, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url || SITE_URL + href })),
});
// ── Service pages ────────────────────────────────────────────
// One page per kind of work, for people searching "interactive installation", "serious game"...
// Each lists the matching projects (ids, in this order) under a short factual intro.
const SERVICES = [
  {
    id: 'installations',
    path: { fr: '/installations-interactives/', en: '/en/interactive-installations/' },
    projects: ['cpps-exhibit', 'sdana-installation', 'prismo', 'exploreum'],
    fr: {
      name: 'installations interactives',
      title: 'Installations interactives pour musées et lieux de visite',
      intro: 'Bornes et grands écrans tactiles, mini-jeux, escape games et réalité virtuelle pour les musées, les centres de formation et les lieux de visite. Nos installations accueillent environ 30 000 visiteurs par an.',
    },
    en: {
      name: 'interactive installations',
      title: 'Interactive installations for museums and visitor sites',
      intro: 'Touchscreen kiosks and large screens, mini-games, escape games and virtual reality for museums, training centres and visitor sites. Our installations welcome about 30,000 visitors a year.',
    },
  },
  {
    id: 'serious-games',
    path: { fr: '/jeux-educatifs/', en: '/en/educational-games/' },
    projects: ['cpps-exhibit', 'prismo', 'sdana-installation', 'exploreum', 'seba'],
    fr: {
      name: 'jeux éducatifs',
      title: 'Jeux éducatifs et serious games',
      intro: 'Des jeux qui font apprendre : quiz, défis, escape games, réalité virtuelle et cartes à collectionner, pour les musées, la formation professionnelle et le grand public.',
    },
    en: {
      name: 'educational games',
      title: 'Educational games and serious games',
      intro: 'Games that teach: quizzes, challenges, escape games, virtual reality and collectible cards, for museums, professional training and the general public.',
    },
  },
  {
    id: 'mobile-apps',
    path: { fr: '/applications-mobiles/', en: '/en/mobile-apps/' },
    projects: ['exploreum', 'maya', 'spinlab', 'seba', 'badalone', 'pygmak', 'vidanim', 'propos', 'sandlog', 'badger', 'colismarket', 'patoune'],
    fr: {
      name: 'applications mobiles',
      title: 'Applications mobiles iOS et Android',
      intro: "Applications sur mesure pour iPhone et Android, développées avec Flutter : une seule base de code pour les deux plateformes, publiée sur l'App Store et Google Play, avec un espace d'administration web quand il en faut un.",
    },
    en: {
      name: 'mobile apps',
      title: 'iOS and Android mobile apps',
      intro: 'Custom apps for iPhone and Android, built with Flutter: one codebase for both platforms, published on the App Store and Google Play, with a web admin space when one is needed.',
    },
  },
  {
    id: 'web-apps',
    path: { fr: '/applications-web/', en: '/en/web-apps/' },
    projects: ['winston', 'maya', 'exploreum', 'propos', 'coldsnap-arcade', 'vidanim'],
    fr: {
      name: 'applications web',
      title: 'Applications et plateformes web',
      intro: "Plateformes web, tableaux de bord et espaces d'administration : la partie web des applications que nous livrons, ou un outil web à part entière.",
    },
    en: {
      name: 'web apps',
      title: 'Web apps and platforms',
      intro: 'Web platforms, dashboards and admin spaces: the web side of the apps we deliver, or a web tool in its own right.',
    },
  },
];
// Projects marked hidden: true (unlisted) never appear in a service list; drop them here, with a note.
for (const service of SERVICES) {
  for (const id of service.projects) {
    if (!PROJECTS.some(p => p.id === id)) console.warn(`Service ${service.id}: project ${id} is unlisted (hidden) or unknown, left out`);
  }
  service.projects = service.projects.filter(id => PROJECTS.some(p => p.id === id));
}
const servicesOf = project => SERVICES.filter(sv => sv.projects.includes(project.id));

// Service page content (2026-12-17, after studying digiworks.fr): what the service is, what we
// make, then the projects, then common questions (also sent to search engines as FAQPage).
// Facts only from published projects; no prices or delays we can't promise.
const SERVICE_LABELS = {
  fr: { makes: 'Ce que nous réalisons', projects: 'Projets', faq: 'Questions fréquentes', free: 'Le premier échange est gratuit et sans engagement.' },
  en: { makes: 'What we make', projects: 'Projects', faq: 'Common questions', free: 'The first conversation is free and commits you to nothing.' },
};
const SERVICE_CONTENT = {
  installations: {
    fr: {
      body: [
        "Une installation interactive transforme ce que le visiteur regarde en quelque chose qu'il fait : retrouver l'épicentre d'un séisme sur une carte, comprendre un danger naturel sur un grand écran tactile, se mettre à la place d'un soignant en réalité virtuelle.",
        "Nous concevons les jeux avec vos experts, nous développons le logiciel des bornes et nous préparons ce qui les fait vivre après l'ouverture : plusieurs langues, textes modifiables, mises à jour à distance.",
      ],
      makes: [
        'Bornes et grands écrans tactiles avec mini-jeux pédagogiques',
        'Tablettes murales en mode kiosque, pilotées et mises à jour à distance',
        'Escape games et parcours qui relient toute une exposition',
        'Expériences en réalité virtuelle autonomes sur Meta Quest',
        'Plateformes de réservation et de paiement pour les groupes',
      ],
      faq: [
        { q: 'Pour quels lieux concevez-vous des installations ?', a: "Musées, centres de formation et lieux de visite. Nos installations au CPPS, à Sion, accueillent environ 30 000 visiteurs par an." },
        { q: 'Qui écrit le contenu ?', a: "Vous, ou les experts avec qui vous travaillez : nous en faisons des jeux. Au CPPS, les jeux ont été conçus avec des sismologues et des professeurs d'université." },
        { q: "Peut-on modifier les textes après l'ouverture ?", a: "Nous le prévoyons dès le départ. Au CPPS, l'équipe modifie un texte une fois, dans les quatre langues, et chaque écran suit." },
        { q: "Que se passe-t-il après l'ouverture ?", a: "Nous restons disponibles pour les corrections, les mises à jour et les nouveaux contenus. Les tablettes du CPPS se mettent à jour à distance, sans intervention sur place." },
        { q: 'Quel est votre lien avec Valbilon ?', a: "ColdSnap est le studio de gamification de Valbilon. Le CPPS et l'écran tactile du SDANA ont été réalisés ensemble." },
        { q: 'Combien coûte une installation ?', a: "Cela dépend du nombre de postes, des jeux et du matériel. Le premier échange est gratuit ; ensuite, nous envoyons un devis clair." },
      ],
    },
    en: {
      body: [
        "An interactive installation turns what visitors look at into something they do: find the epicentre of an earthquake on a map, understand a natural hazard on a large touchscreen, step into a carer's shoes in virtual reality.",
        'We design the games with your experts, build the kiosk software and prepare what keeps it running after opening day: several languages, editable texts, remote updates.',
      ],
      makes: [
        'Touchscreen kiosks and large screens with educational mini-games',
        'Wall tablets in kiosk mode, managed and updated remotely',
        'Escape games and trails that tie a whole exhibition together',
        'Standalone virtual reality on Meta Quest',
        'Booking and payment platforms for groups',
      ],
      faq: [
        { q: 'What kind of places do you work for?', a: 'Museums, training centres and visitor sites. Our installations at the CPPS in Sion welcome about 30,000 visitors a year.' },
        { q: 'Who writes the content?', a: 'You, or the experts you work with: we turn it into games. At the CPPS, the games were designed with seismologists and university professors.' },
        { q: 'Can the texts be changed after opening?', a: 'We plan for it from the start. At the CPPS, the team edits a text once, in all four languages, and every screen follows.' },
        { q: 'What happens after opening?', a: "We stay on hand for fixes, updates and new content. The CPPS tablets update remotely, with no one on site." },
        { q: 'How do you work with Valbilon?', a: "ColdSnap is Valbilon's gamification studio. The CPPS and the SDANA touchscreen were made together." },
        { q: 'How much does an installation cost?', a: 'It depends on the number of stations, the games and the hardware. The first conversation is free; after it, we send a clear quote.' },
      ],
    },
  },
  'serious-games': {
    fr: {
      body: [
        "Un bon jeu éducatif fait faire quelque chose : chercher, choisir, se tromper et recommencer. Nous partons de ce que votre public doit retenir, puis nous choisissons la forme qui le sert le mieux.",
        "Au CPPS, Escape With Wallis suit les quatre piliers de l'apprentissage issus des sciences cognitives : l'attention, l'engagement actif, le retour immédiat et la consolidation. Il a été joué plus de 3 000 fois.",
      ],
      makes: [
        'Escape games et parcours guidés dans un musée ou une ville',
        'Mini-jeux tactiles qui expliquent une notion scientifique',
        'Formations en réalité virtuelle : scènes à 360°, simulateurs, ateliers de scénarios',
        "Jeux de cartes à collectionner qui font découvrir des œuvres d'art ou des inventions",
        'Tableaux de bord pour suivre la participation',
      ],
      faq: [
        { q: 'Quelle différence entre un jeu éducatif et la gamification ?', a: "Un jeu éducatif est un jeu à part entière, conçu pour faire apprendre. La gamification ajoute des mécaniques de jeu (défis, points, récompenses, classements) à une activité qui existe déjà, comme une visite ou une formation. Nous faisons les deux." },
        { q: 'Pour quel public ?', a: "Des classes, des visiteurs de musée, des professionnels en formation et le grand public. Avec Escape With Wallis, une classe peut visiter tout le CPPS en autonomie." },
        { q: 'Comment savoir si le jeu fait vraiment apprendre ?', a: "Chaque étape demande une action et donne un retour immédiat, et la participation se suit : classement partagé au CPPS, tableau de bord dans Exploreum avec les parties terminées et le moment où l'attention baisse." },
        { q: 'Le jeu peut-il se jouer sur le téléphone des visiteurs ?', a: "Oui. Exploreum transforme musées, villes et balades en histoires à jouer sur son téléphone, à partir de QR codes." },
        { q: 'Faites-vous de la réalité virtuelle ?', a: "Oui, en autonome sur Meta Quest. Prismo fait découvrir les métiers du soin avec des scènes à 360°, un simulateur de handicap à deux et un atelier de scénarios." },
        { q: 'Quel budget prévoir ?', a: "Cela dépend de la forme et du contenu. Le premier échange est gratuit ; ensuite, nous envoyons un devis clair, et vous avez vite un prototype à tester." },
      ],
    },
    en: {
      body: [
        'A good educational game makes people do something: search, choose, get it wrong and try again. We start from what your audience should remember, then pick the form that serves it best.',
        'At the CPPS, Escape With Wallis follows the four pillars of learning from cognitive science: attention, active engagement, immediate feedback and consolidation. It has been played more than 3,000 times.',
      ],
      makes: [
        'Escape games and guided trails through a museum or a town',
        'Touchscreen mini-games that explain a scientific idea',
        'Virtual reality training: 360° scenes, simulators, scenario workshops',
        'Collectible card games that introduce artworks or inventions',
        'Dashboards to follow participation',
      ],
      faq: [
        { q: 'What is the difference between an educational game and gamification?', a: 'An educational game is a game in its own right, made to teach. Gamification adds game mechanics (challenges, points, rewards, leaderboards) to an activity that already exists, such as a visit or a training course. We do both.' },
        { q: 'Who is it for?', a: 'School classes, museum visitors, professionals in training and the general public. With Escape With Wallis, a class can visit the whole CPPS on its own.' },
        { q: 'How do you know the game actually teaches?', a: 'Every step asks for an action and gives immediate feedback, and participation can be followed: a shared leaderboard at the CPPS, an Exploreum dashboard showing completed games and where attention drops.' },
        { q: "Can visitors play on their own phones?", a: 'Yes. Exploreum turns museums, towns and walks into stories to play on a phone, starting from QR codes.' },
        { q: 'Do you make virtual reality?', a: 'Yes, standalone on Meta Quest. Prismo introduces care jobs with 360° scenes, an impairment simulator for two and a scenario workshop.' },
        { q: 'What budget should we plan?', a: 'It depends on the format and the content. The first conversation is free; after it, we send a clear quote, and you soon have a prototype to try.' },
      ],
    },
  },
  'mobile-apps': {
    fr: {
      body: [
        "Nous développons des applications sur mesure pour iPhone et Android avec Flutter : une seule base de code, publiée sur l'App Store et Google Play. Quand l'application doit être gérée, nous livrons aussi l'espace d'administration web.",
        "Nos applications servent des communes, des clubs de sport, des musées et des joueurs : actualités et signalements pour les habitants avec Maya, réservation de cours de tennis avec SpinLab, cartes à collectionner avec Seba et Badalone.",
      ],
      makes: [
        "Applications iOS et Android publiées sur les stores",
        'Comptes, notifications, paiements et achats intégrés',
        'Cartes et géolocalisation',
        "Espaces d'administration web pour gérer contenus et utilisateurs",
        'Mises à jour et suivi après la mise en ligne',
      ],
      faq: [
        { q: 'Pourquoi Flutter ?', a: "Une seule base de code pour iPhone, Android et le web : moins de développement à financer, et les deux versions restent identiques." },
        { q: 'Vous occupez-vous de la publication sur les stores ?', a: "Oui : fiches, captures d'écran, déclarations et envoi en validation sur l'App Store et Google Play." },
        { q: 'Faut-il un serveur ?', a: "La plupart de nos applications s'appuient sur Firebase : comptes, base de données, notifications et fonctions côté serveur, sans machine à entretenir." },
        { q: 'Et après la mise en ligne ?', a: "Nous restons disponibles pour les corrections, les nouvelles versions d'iOS et d'Android et les nouvelles fonctionnalités." },
        { q: 'Combien coûte une application ?', a: "Cela dépend des écrans, des fonctions et de l'espace d'administration. Le premier échange est gratuit ; ensuite, nous envoyons un devis clair." },
      ],
    },
    en: {
      body: [
        'We build custom apps for iPhone and Android with Flutter: one codebase, published on the App Store and Google Play. When the app needs managing, we also deliver the web admin space.',
        'Our apps serve towns, sports clubs, museums and players: news and problem reports for residents with Maya, tennis lesson bookings with SpinLab, collectible cards with Seba and Badalone.',
      ],
      makes: [
        'iOS and Android apps published on the stores',
        'Accounts, notifications, payments and in-app purchases',
        'Maps and location',
        'Web admin spaces to manage content and users',
        'Updates and follow-up after launch',
      ],
      faq: [
        { q: 'Why Flutter?', a: 'One codebase for iPhone, Android and the web: less development to pay for, and both versions stay the same.' },
        { q: 'Do you handle publishing on the stores?', a: 'Yes: listings, screenshots, declarations and submission for review on the App Store and Google Play.' },
        { q: 'Do we need a server?', a: 'Most of our apps run on Firebase: accounts, database, notifications and server functions, with no machine to maintain.' },
        { q: 'What happens after launch?', a: 'We stay on hand for fixes, new iOS and Android versions and new features.' },
        { q: 'How much does an app cost?', a: 'It depends on the screens, the features and the admin space. The first conversation is free; after it, we send a clear quote.' },
      ],
    },
  },
  'web-apps': {
    fr: {
      body: [
        "Plateformes, tableaux de bord et espaces d'administration : souvent la partie web des applications que nous livrons, parfois un outil à part entière.",
        "Winston gère les factures, devis, dépenses et contrats d'un groupe de sociétés. PropOS pilote en direct de faux écrans de téléphone sur les tournages. L'Arcade fait jouer dans le navigateur à des jeux écrits pour de vraies consoles rétro, avec un classement partagé.",
      ],
      makes: [
        "Espaces d'administration pour les applications mobiles",
        'Outils internes : factures, devis, projets, contrats',
        'Tableaux de bord et statistiques',
        'Plateformes de réservation et de paiement',
        'Jeux jouables dans le navigateur',
      ],
      faq: [
        { q: 'Avec quelles technologies ?', a: "Flutter Web ou Next.js, avec Firebase ou Cloudflare côté serveur, selon le projet." },
        { q: 'Une application web peut-elle remplacer une application mobile ?', a: "Souvent, pour un outil interne ou un tableau de bord. Pour les notifications ou une présence sur les stores, une application mobile reste plus adaptée, et le même code Flutter peut servir aux deux." },
        { q: 'Pouvez-vous connecter nos outils existants ?', a: "Quand ils ont une API, oui. Winston, par exemple, publie sur LinkedIn et s'appuie sur l'IA Gemini." },
        { q: 'Où la plateforme est-elle hébergée ?', a: "Sur Firebase (Google Cloud) ou sur Cloudflare, selon le projet." },
        { q: 'Combien coûte une plateforme web ?', a: "Cela dépend des fonctions et des utilisateurs. Le premier échange est gratuit ; ensuite, nous envoyons un devis clair." },
      ],
    },
    en: {
      body: [
        'Platforms, dashboards and admin spaces: often the web side of the apps we deliver, sometimes a tool in its own right.',
        'Winston runs the invoices, quotes, expenses and contracts of a group of companies. PropOS drives fake phone screens live on film sets. The Arcade lets people play, in the browser, games written for real retro consoles, with a shared leaderboard.',
      ],
      makes: [
        'Admin spaces for mobile apps',
        'Internal tools: invoices, quotes, projects, contracts',
        'Dashboards and statistics',
        'Booking and payment platforms',
        'Games playable in the browser',
      ],
      faq: [
        { q: 'Which technologies?', a: 'Flutter Web or Next.js, with Firebase or Cloudflare on the server side, depending on the project.' },
        { q: 'Can a web app replace a mobile app?', a: 'Often, for an internal tool or a dashboard. For notifications or a place on the stores, a mobile app fits better, and the same Flutter code can serve both.' },
        { q: 'Can you connect our existing tools?', a: 'When they have an API, yes. Winston, for example, posts to LinkedIn and uses Gemini AI.' },
        { q: 'Where is the platform hosted?', a: 'On Firebase (Google Cloud) or Cloudflare, depending on the project.' },
        { q: 'How much does a web platform cost?', a: 'It depends on the features and the users. The first conversation is free; after it, we send a clear quote.' },
      ],
    },
  },
};

// A project in a list: thumbnail, title, type, one-line description.
function projectItem(p, lang) {
  const thumb = field(p, 'thumbnail', lang);
  return `          <li>
            <a href="${projectPath(lang, p.id)}">
              ${thumb ? `<img src="${escapeAttr(thumb)}" alt=""${sizeAttrs(thumb)} loading="lazy" decoding="async">` : `<span class="sub-list__icon" aria-hidden="true">${p.icon || '✦'}</span>`}
              <span><strong>${escapeText(p.title)}</strong> <em>${escapeText(field(p, 'type', lang) || '')}</em><span>${escapeText(field(p, 'shortDescription', lang) || '')}</span></span>
            </a>
          </li>`;
}

// Up to three projects: the ones it names in `related` first (its other half, say), then those
// that share a service with it (else its category), in list order.
function relatedProjects(project) {
  const linked = (project.related || []).map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  const pool = [...linked, ...servicesOf(project).flatMap(sv => sv.projects).map(id => PROJECTS.find(p => p.id === id))];
  const sameCategory = PROJECTS.filter(p => p.category === project.category);
  const picked = [];
  for (const p of [...pool, ...sameCategory]) {
    if (p.id !== project.id && !picked.includes(p)) picked.push(p);
    if (picked.length === 3) break;
  }
  return picked;
}

// Data for the home page viewer (js/coldsnap.js): image sizes, and the same related projects
// as the project pages, so the viewer and the pages always suggest the same ones.
const viewerDataJs = `// ${BANNER}
window.CS_MEDIA_SIZES = ${JSON.stringify(mediaSizes)};
window.CS_RELATED = ${JSON.stringify(Object.fromEntries(ALL_PROJECTS.map(p => [p.id, relatedProjects(p).map(r => r.id)])))};
`;
writeFileSync(join(site, 'data', 'viewer-data.js'), viewerDataJs);
const VIEWER_DATA_VERSION = createHash('sha256').update(viewerDataJs).digest('hex').slice(0, 10);

const jsonld = graph => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
  .replace(/</g, '\\u003c').replace(/^/gm, '  ');

function related(project, lang) {
  const list = relatedProjects(project);
  if (!list.length) return '';
  const seeAll = servicesOf(project).map(sv =>
    `<a href="${sv.path[lang]}">${escapeText(say(lang, 'project.seeAll').replace('{service}', sv[lang].name))} ${icon('arrow-right')}</a>`).join(' ');
  return `
        <section class="sub-related" aria-labelledby="related-title">
          <h2 id="related-title">${escapeText(say(lang, 'project.related'))}</h2>
          <ul class="sub-list">
${list.map(p => projectItem(p, lang)).join('\n')}
          </ul>${seeAll ? `
          <p class="sub-related__more">${seeAll}</p>` : ''}
        </section>`;
}

function projectPage(project, lang) {
  const path = projectPath(lang, project.id);
  const url = SITE_URL + path;
  const type = field(project, 'type', lang) || '';
  const short = field(project, 'shortDescription', lang) || '';
  const description = field(project, 'description', lang) || short;
  const features = field(project, 'features', lang) || [];
  const media = projectMedia(project, lang);
  const home = LANGS[lang].home;

  const stats = (project.stats || []).map(s => `
          <div class="viewer__stat"><strong>${escapeText(s.value)}</strong><span>${escapeText(lang === 'fr' && s.fr ? s.fr : s.label)}</span></div>`).join('');
  const gallery = media.map((m, i) => m.video
    ? `
        <figure class="${shotClass(m.poster)}">
          <video src="${escapeAttr(m.view)}" poster="${escapeAttr(m.poster)}" controls playsinline preload="${i ? 'none' : 'metadata'}" aria-label="${escapeAttr(m.alt)}"${sizeAttrs(m.poster)}></video>
        </figure>`
    : `
        <figure class="${shotClass(m.view)}">
          <a href="${escapeAttr(m.full)}" target="_blank" rel="noopener"><img src="${escapeAttr(m.view)}"${srcsetAttr(m.view, shotClass(m.view).includes('wide') ? '(max-width: 600px) 100vw, 560px' : '(max-width: 600px) 100vw, 280px')} alt="${escapeAttr(m.alt)}"${sizeAttrs(m.view)}${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"></a>
        </figure>`).join('');
  const links = (project.links || []).map(link => {
    // A file (.exe, .apk) downloads in place: a new tab would only flash open and close.
    const external = !link.copy && !/^mailto:|\.(exe|apk)$/.test(link.href);
    const label = lang === 'fr' && link.labelFr ? link.labelFr : link.label;
    if (link.copy) return `
          <button type="button" class="modal-link ${link.style || (link.secondary ? 'secondary' : '')}" data-copy="${escapeAttr(link.copy)}" data-copied="${escapeAttr(lang === 'fr' && link.copiedFr ? link.copiedFr : (link.copied || ''))}" title="${escapeAttr(link.copy)}"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg> ${escapeText(label)}</button>`;
    if (link.soon) return `
          <span class="modal-link ${link.style || ''} soon" aria-disabled="true">${link.icon ? icon(link.icon) + ' ' : ''}${escapeText(label)} <small class="soon-tag">${lang === 'fr' ? 'bientôt' : 'soon'}</small></span>`;
    return `
          <a href="${escapeAttr(resolveHref(link.href))}" class="modal-link ${link.style || (link.secondary ? 'secondary' : '')}"${external ? ' target="_blank" rel="noopener"' : ''}>${link.icon ? icon(link.icon) + ' ' : ''}${escapeText(label)}</a>`;
  }).join('');

  // Case study (optional): key facts, then chapters (challenge, what we built, result), then
  // quotes, the way a client reads a project before calling (2026-12-17).
  const cs = field(project, 'caseStudy', lang);
  const caseStudy = cs ? `${cs.facts && cs.facts.length ? `
        <dl class="case__facts">
${cs.facts.map(f => `          <div><dt>${escapeText(f.label)}</dt><dd>${escapeText(f.value)}</dd></div>`).join('\n')}
        </dl>` : ''}${(cs.chapters || []).map(c => `
        <section class="case__chapter">
          <h2>${escapeText(c.title)}</h2>${(c.body ? [].concat(c.body) : []).map(b => `
          <p>${escapeText(b)}</p>`).join('')}${c.points && c.points.length ? `
          <ul class="viewer__features">
${c.points.map(p => `            <li>${escapeText(p)}</li>`).join('\n')}
          </ul>` : ''}
        </section>`).join('')}${cs.quotes && cs.quotes.length ? `
        <section class="case__quotes">
          <h2>${escapeText(cs.quotesTitle || '')}</h2>
          <div class="case__quote-list">
${cs.quotes.map(q => `            <figure class="case__quote">
              <blockquote><p>${escapeText(q.text)}</p></blockquote>
              <figcaption>${escapeText(q.who)}</figcaption>
            </figure>`).join('\n')}
          </div>
        </section>` : ''}` : '';

  const content = `
      <article class="sub-project">
        <header class="sub-head">
          <p class="viewer__type">${icon(CATEGORY_ICONS[project.category] || 'folder')} ${escapeText(type)}</p>
          <h1>${escapeText(project.title)}</h1>
          <p class="sub-lead">${escapeText(cs && cs.lead ? cs.lead : description)}</p>
        </header>${stats ? `
        <div class="viewer__stats">${stats}
        </div>` : ''}${caseStudy}${gallery ? `
        <div class="sub-gallery">${gallery}
        </div>` : ''}${features.length ? `
        <h2>${escapeText(say(lang, 'modal.features'))}</h2>
        <ul class="viewer__features">
${features.map(f => `          <li>${escapeText(f)}</li>`).join('\n')}
        </ul>` : ''}${project.tech && project.tech.length ? `
        <h2>${escapeText(say(lang, 'modal.tech'))}</h2>
        <div class="viewer__tech">
          ${project.tech.map(t => `<span class="tech-tag">${escapeText(t)}</span>`).join(' ')}
        </div>` : ''}${links ? `
        <div class="modal-links sub-links">${links}
        </div>` : ''}
${related(project, lang)}
        <p class="sub-actions">
          <a class="btn btn--ghost" href="${home}?project=${project.id}#work">${icon('arrow-left')} ${escapeText(say(lang, 'project.viewer'))}</a>
          <a class="btn btn--primary" href="${home}#contact">${escapeText(say(lang, 'nav.cta'))} ${icon('arrow-right')}</a>
        </p>
      </article>`;

  const trail = [
    [say(lang, 'project.home'), home],
    [say(lang, 'work.title'), LANGS[lang].projects],
    [project.title, null, url],
  ];
  const work = {
    '@type': project.category === 'Interactive Installations' ? 'CreativeWork' : 'SoftwareApplication',
    '@id': url + '#project',
    name: project.title,
    description: metaDescription(description),
    url,
    image: media.filter(m => !m.video).map(m => absolute(m.view)).slice(0, 6),
    inLanguage: lang,
    creator: ORGANIZATION,
    keywords: (project.tech || []).join(', '),
  };
  if (APP_CATEGORY[project.category]) work.applicationCategory = APP_CATEGORY[project.category];
  if (!work.image.length) work.image = shareImage(project, lang);

  return { path, html: renderSub(lang, {
    title: escapeAttr(`${project.title} — ${type} | ColdSnap`),
    description: escapeAttr(metaDescription(short || description)),
    url,
    url_fr: SITE_URL + projectPath('fr', project.id),
    url_en: SITE_URL + projectPath('en', project.id),
    image: escapeAttr(shareImage(project, lang)),
    crumbs: crumbs(trail),
    content,
    jsonld: jsonld([work, breadcrumbLd(trail)]),
  }, projectPath('fr', project.id), projectPath('en', project.id)) };
}

function indexPage(lang) {
  const path = LANGS[lang].projects;
  const url = SITE_URL + path;
  const groups = [...new Set(PROJECTS.map(p => p.category))].map(category => `
      <section class="sub-group" aria-labelledby="cat-${category.toLowerCase().replace(/\W+/g, '-')}">
        <h2 id="cat-${category.toLowerCase().replace(/\W+/g, '-')}">${icon(CATEGORY_ICONS[category] || 'folder')} ${escapeText(say(lang, 'filter.' + category))}</h2>
        <ul class="sub-list">
${PROJECTS.filter(p => p.category === category).map(p => projectItem(p, lang)).join('\n')}
        </ul>
      </section>`).join('');
  const content = `
      <header class="sub-head">
        <h1>${escapeText(say(lang, 'work.title'))}</h1>
      </header>${groups}`;
  const trail = [[say(lang, 'project.home'), LANGS[lang].home], [say(lang, 'work.title'), null, url]];
  const list = {
    '@type': 'CollectionPage',
    '@id': url,
    name: say(lang, 'work.title'),
    url,
    inLanguage: lang,
    publisher: ORGANIZATION,
    hasPart: ALL_PROJECTS.map(p => ({ '@type': 'CreativeWork', name: p.title, url: SITE_URL + projectPath(lang, p.id) })),
  };
  return { path, html: renderSub(lang, {
    title: escapeAttr(`${say(lang, 'work.title')} | ColdSnap`),
    description: escapeAttr(say(lang, 'projects.description')),
    url,
    url_fr: SITE_URL + LANGS.fr.projects,
    url_en: SITE_URL + LANGS.en.projects,
    image: ogImage(lang),
    crumbs: crumbs(trail),
    content,
    jsonld: jsonld([list, breadcrumbLd(trail)]),
  }, LANGS.fr.projects, LANGS.en.projects) };
}

function servicePage(service, lang) {
  const text = service[lang];
  const path = service.path[lang];
  const url = SITE_URL + path;
  const projects = service.projects.map(id => PROJECTS.find(p => p.id === id));
  const others = SERVICES.filter(sv => sv !== service).map(sv =>
    `<a href="${sv.path[lang]}">${escapeText(sv[lang].title)}</a>`).join(' · ');
  const more = (SERVICE_CONTENT[service.id] || {})[lang] || {};
  const L = SERVICE_LABELS[lang];
  const content = `
      <header class="sub-head">
        <h1>${escapeText(text.title)}</h1>
        <p class="sub-lead">${escapeText(text.intro)}</p>
      </header>${(more.body || []).length ? `
      <div class="svc__body">
${more.body.map(b => `        <p>${escapeText(b)}</p>`).join('\n')}
      </div>` : ''}${(more.makes || []).length ? `
      <h2 class="svc__h2">${escapeText(L.makes)}</h2>
      <ul class="viewer__features svc__makes">
${more.makes.map(m => `        <li>${escapeText(m)}</li>`).join('\n')}
      </ul>` : ''}
      <section class="sub-group">${more.body ? `
        <h2>${escapeText(L.projects)}</h2>` : ''}
        <ul class="sub-list">
${projects.map(p => projectItem(p, lang)).join('\n')}
        </ul>
      </section>${(more.faq || []).length ? `
      <section class="svc__faq" aria-labelledby="faq-title">
        <h2 id="faq-title" class="svc__h2">${escapeText(L.faq)}</h2>
${more.faq.map(f => `        <details class="svc__q">
          <summary>${escapeText(f.q)}</summary>
          <p>${escapeText(f.a)}</p>
        </details>`).join('\n')}
      </section>` : ''}
      <p class="sub-related__more">${others}</p>
      <p class="sub-actions">
        <a class="btn btn--primary" href="${LANGS[lang].home}#contact">${escapeText(say(lang, 'nav.cta'))} ${icon('arrow-right')}</a>
        <span class="svc__free">${escapeText(L.free)}</span>
      </p>`;
  const trail = [[say(lang, 'project.home'), LANGS[lang].home], [text.title, null, url]];
  const page = {
    '@type': 'CollectionPage',
    '@id': url,
    name: text.title,
    description: text.intro,
    url,
    inLanguage: lang,
    about: { '@type': 'Service', name: text.title, provider: ORGANIZATION, areaServed: { '@type': 'Place', name: 'Worldwide' } },
    publisher: ORGANIZATION,
    hasPart: projects.map(p => ({ '@type': 'CreativeWork', name: p.title, url: SITE_URL + projectPath(lang, p.id) })),
  };
  return { path, html: renderSub(lang, {
    title: escapeAttr(`${text.title} | ColdSnap`),
    description: escapeAttr(metaDescription(text.intro)),
    url,
    url_fr: SITE_URL + service.path.fr,
    url_en: SITE_URL + service.path.en,
    image: ogImage(lang),
    crumbs: crumbs(trail),
    content,
    jsonld: jsonld([page, breadcrumbLd(trail), ...((more.faq || []).length ? [{
      '@type': 'FAQPage',
      '@id': url + '#faq',
      mainEntity: more.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }] : [])]),
  }, service.path.fr, service.path.en) };
}

function renderSub(lang, vars, pathFr, pathEn) {
  const base = shared(lang, pathFr, pathEn);
  let html = projectTemplate
    .replace('{{partial:redirect}}', partials.redirect)
    .replace('{{partial:header}}', partials.header)
    .replace('{{partial:footer}}', partials.footer);
  return fill(html, {
    ...base,
    ...vars,
    home: LANGS[lang].home,
    css_version: CSS_VERSION,
    strings_version: versionOf('/js/i18n-strings.js'),
    i18n_version: versionOf('/js/i18n.js'),
  });
}

// ── Homepage ─────────────────────────────────────────────────
for (const lang of ['fr', 'en']) {
  const noscript = PROJECTS.map(p =>
    `              <li><a href="${projectPath(lang, p.id)}">${escapeText(p.title)}</a> · ${escapeText(field(p, 'type', lang) || '')}</li>`).join('\n');
  const html = fill(template, {
    ...shared(lang, LANGS.fr.home, LANGS.en.home),
    home: '',
    title: escapeAttr(TITLES[lang]),
    description: escapeAttr(HOME[lang].description),
    og_description: escapeAttr(HOME[lang].ogDescription),
    url: SITE_URL + LANGS[lang].home,
    css_version: CSS_VERSION,
    coldsnap_js_version: COLDSNAP_JS_VERSION,
    projects_js_version: PROJECTS_JS_VERSION,
    og_image: ogImage(lang),
    noscript_projects: noscript,
  });
  write(lang === 'fr' ? 'index.html' : 'en/index.html', html, lang);
}

// ── Project pages (old project folders are removed first) ────
for (const lang of ['fr', 'en']) {
  const dir = join(site, LANGS[lang].projects);
  if (existsSync(dir)) {
    const ids = new Set(ALL_PROJECTS.map(p => p.id));
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && !ids.has(entry.name)) rmSync(join(dir, entry.name), { recursive: true });
    }
  }
  const index = indexPage(lang);
  write(index.path.slice(1) + 'index.html', index.html, lang);
  for (const project of ALL_PROJECTS) {
    const page = projectPage(project, lang);
    write(page.path.slice(1) + 'index.html', page.html, lang);
  }
}

// ── Service pages ──
for (const lang of ['fr', 'en']) {
  for (const service of SERVICES) {
    const page = servicePage(service, lang);
    write(page.path.slice(1) + 'index.html', page.html, lang);
  }
}

// ── llms.txt ─────────────────────────────────────────────────
// Plain-text summary for AI assistants and agents (llmstxt.org): who ColdSnap is, what it
// offers, and links to every service and project page. English, with the French pages linked.
const llms = `# ColdSnap

> ${HOME.en.description}

ColdSnap is a gamification studio based in Mouans-Sartoux (French Riviera, France), working with clients worldwide in French or English. Clients are museums, science and training centres, schools, local authorities and companies. Legal entity: Nathan de Castro Fernandes EI, trading as ColdSnap, SIRET 940 000 649 00019, VAT FR14940000649.

- Contact: contact@coldsnap.fr, +33 6 27 64 80 28, or the form at ${SITE_URL}/en/#contact
- Site in French: ${SITE_URL}/ · in English: ${SITE_URL}/en/

## Services

${SERVICES.map(sv => `- [${sv.en.title}](${SITE_URL}${sv.path.en}): ${sv.en.intro}`).join('\n')}

## Projects

${ALL_PROJECTS.map(p => `- [${p.title}](${SITE_URL}${projectPath('en', p.id)}) (${p.type || p.category}): ${p.shortDescription || ''}`).join('\n')}

## Optional

- [All projects](${SITE_URL}${LANGS.en.projects})
- [Legal notice](${SITE_URL}/legal/?lang=en)
- [Terms of sale](${SITE_URL}/legal/cgv/?lang=en)
- [Privacy policy](${SITE_URL}/legal/confidentialite/?lang=en)
`;
writeFileSync(join(site, 'llms.txt'), llms);
written.push(`llms.txt  ${(Buffer.byteLength(llms) / 1024).toFixed(1)} KB`);

// ── Sitemap ──────────────────────────────────────────────────
const lastChange = (...files) => {
  try {
    return execSync(`git log -1 --format=%cs -- ${files.join(' ')}`, { cwd: root, encoding: 'utf8' }).trim()
      || new Date().toISOString().slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
};
const homeDate = lastChange('tools/coldsnap-site/index.html', 'coldsnap/js/i18n-strings.js');
const projectsDate = lastChange('coldsnap/data/projects.js', 'tools/coldsnap-site/project.html');
const pair = (fr, en, lastmod, priority) => ['fr', 'en'].map(lang => `  <url>
    <loc>${SITE_URL}${lang === 'fr' ? fr : en}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${lang === 'fr' ? priority[0] : priority[1]}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_URL}${fr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${fr}"/>
  </url>`).join('\n');
// Legal pages are noindex (reachable, kept out of search results), so not in the sitemap.
const LEGAL = [];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- ${BANNER} -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[
  pair(LANGS.fr.home, LANGS.en.home, homeDate, ['1.0', '0.9']),
  pair(LANGS.fr.projects, LANGS.en.projects, projectsDate, ['0.8', '0.7']),
  ...SERVICES.map(sv => pair(sv.path.fr, sv.path.en, lastChange('tools/coldsnap-build.mjs'), ['0.8', '0.7'])),
  // Unlisted (hidden) projects too: their pages are live and meant to be found by address.
  ...ALL_PROJECTS.map(p => pair(projectPath('fr', p.id), projectPath('en', p.id), projectsDate, ['0.7', '0.6'])),
  ...LEGAL.map(([path, priority]) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>2026-11-04</lastmod>
    <priority>${priority}</priority>
  </url>`),
].join('\n')}
</urlset>
`;
writeFileSync(join(site, 'sitemap.xml'), sitemap);
written.push(`sitemap.xml  ${(ALL_PROJECTS.length + SERVICES.length) * 2 + 4 + LEGAL.length} URLs`);

console.log(`coldsnap/  ${written.length} files\n  ${written.filter((_, i) => i < 4 || i >= written.length - 1).join('\n  ')}\n  …`);
if (missing.size) console.warn(`No French for: ${[...missing].join(', ')}`);
