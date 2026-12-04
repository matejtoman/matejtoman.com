/* Media keys: "dovera-cover" -> /img/dovera-cover.jpg.
   Add ".mp4" ("dovera-cover.mp4") to use /vid/dovera-cover.mp4 with the .jpg as poster. */

export type Project = {
  slug: string; // old Squarespace slug, also the #hash that opens the project
  name: string;
  type: string;
  client?: string; // who the client is, shown on the homepage tile
  year: string;
  media: string[];
  text: string;
  h: number; // tile height at 469 px width (masonry rhythm)
  href?: string; // set for case studies: the tile links to the page instead of opening in place
};

export const projects: Record<string, Project> = {
  haven: {
    slug: 'haven',
    name: 'Haven',
    type: 'Brand, web, mobile app',
    year: '2026',
    h: 440,
    href: '/work/haven',
    media: ['haven-cover.mp4'],
    text: '',
  },
  filevine: {
    slug: 'filevine',
    name: 'Filevine',
    type: 'Web, design system',
    year: '2025',
    h: 440,
    href: '/work/filevine',
    media: ['fv-cover.mp4'],
    text: '',
  },
  sciforium: {
    slug: 'sciforium',
    name: 'Sciforium',
    type: 'Product, brand, web',
    year: '2026',
    h: 440,
    href: '/work/sciforium',
    media: ['sf-cover.mp4'],
    text: '',
  },
  kegg: {
    slug: 'kegg',
    name: 'kegg',
    type: 'Product, brand',
    year: '2024–25',
    h: 440,
    href: '/work/kegg',
    media: ['kegg-cover.mp4'],
    text: '',
  },
  dovera: {
    slug: 'dovera',
    name: 'Dôvera',
    type: 'UX, UI',
    year: '2024',
    h: 520,
    media: ['dovera-cover', 'dovera-login', 'dovera-screen-dashboard', 'dovera-screen-parameters'],
    text: 'Dôvera, a health insurance company, celebrated its 30th anniversary with its biggest rebrand and redesign to date. This included updating all of their online portals for patients, doctors, suppliers, and the whole healthcare network.',
  },
  csob: {
    slug: 'csob',
    name: 'ČSOB',
    type: 'Web redesign, NDA',
    year: '2026',
    h: 440,
    media: ['csob-cover.mp4'],
    text: 'ČSOB is one of the largest banks in the Czech Republic. I was part of the team that redesigned its public website. My role covered the UX and setting up the UI concept: the overall visual direction and the component system.',
  },
  'decision-rules': {
    slug: 'decision-rules',
    name: 'Decision Rules',
    type: 'Website',
    year: '2025',
    h: 440,
    media: ['dr-cover', 'dr-devices', 'dr-developers', 'dr-pricing-cloud', 'dr-docker'],
    text: 'DecisionRules secured investment and decided to focus on the U.S. market, so they commissioned a full website redesign. My role was to refresh their online presence to match this new growth phase.',
  },
  malinna: {
    slug: 'malinna',
    name: 'Malinna',
    type: 'E-commerce',
    year: '2025',
    h: 480,
    media: ['malinna-cover.mp4', 'malinna-home', 'malinna-collection', 'malinna-product'],
    text: 'MALINNA° is a leading brand in the Czech and Slovak markets for organic cosmetics. They decided it was time to redesign their online store to match their growth and strengthen their position.',
  },
  finversum: {
    slug: 'finversum',
    name: 'Finversum',
    type: 'Product',
    year: '2024',
    h: 480,
    media: [
      'finv-cover.mp4',
      'finv-wall.mp4',
      'finv-hero-1-overview',
      'finv-hero-2-payments',
      'finv-phone-intro',
      'finv-phone-home',
      'finv-phone-insights',
    ],
    text: 'Finversum is building the future of finance with an AI-driven platform that connects products and services in one place.',
  },
  'scout-ai': {
    slug: 'scout-ai',
    name: 'Scout AI',
    type: 'Product',
    year: '2023',
    h: 560,
    media: [
      'scout-cover.mp4',
      'sa-wall.mp4',
      'sa-overview',
      'sa-players',
      'sa-profile',
      'sa-process',
      'sa-collage-devices',
    ],
    text: 'A football player app that brings all important information into one place. It tracks player stats, behavior off the pitch, and personal details.',
  },
  ruepoint: {
    slug: 'ruepoint',
    name: 'Ruepoint',
    type: 'Product, data',
    year: '2023',
    h: 440,
    media: ['ruepoint-cover.mp4', 'rp-grid.mp4', 'rp-feed', 'rp-lumina', 'rp-analyse', 'rp-collage-devices'],
    text: 'Ruepoint is a communications insights and measurement company that helps organizations make smarter, data-based decisions about their media.',
  },
  gamee: {
    slug: 'gamee',
    name: 'Gamee',
    type: 'Mobile, Telegram',
    year: '2023',
    h: 520,
    media: [
      'gamee-cover.mp4',
      'gamee-wall.mp4',
      'gamee-stage-challenge',
      'gamee-stage-reward',
      'gamee-stage-comeback',
      'gamee-stage-webapp',
    ],
    text: 'GAMEE brings 120 million gamers together through casual games and a leading Telegram mini app.',
  },
  'helmut-newton': {
    slug: 'helmut-newton',
    name: 'Helmut Newton',
    type: 'Exhibition branding',
    year: '2019',
    h: 480,
    media: ['helmut-cover.mp4'],
    text: 'Branding and design for a major Helmut Newton exhibition at Museum Kampa.',
  },
  toptal: {
    slug: 'toptal',
    name: 'Toptal',
    type: 'Product',
    year: '2015',
    h: 480,
    media: ['toptal-cover'],
    text: 'Toptal is a global network of elite freelance talent specializing in software development, design, and finance.',
  },
  emclient: {
    slug: 'emclient',
    name: 'eM Client',
    type: 'Product',
    year: '2015',
    h: 440,
    media: ['emclient-cover', 'em-mail', 'em-calendar', 'em-contacts', 'em-tasks'],
    text: 'eM Client is an email, calendar, tasks and contacts app for desktop and mobile.',
  },
  ksc: {
    slug: 'ksc',
    name: 'Košice Airport',
    type: 'Brand identity',
    year: '2012',
    h: 480,
    media: ['ksc-cover.mp4'],
    text: 'Košice International Airport wanted a full brand refresh, and my concept was chosen. Together, we created a new visual identity.',
  },
};

/* Who each client is, shown on the homepage tile next to the name. */
const clients: Record<string, string> = {
  haven: 'Online identity protection',
  sciforium: 'AI infrastructure platform',
  kegg: 'Fertility health tech',
  filevine: 'Leader in legal AI',
  csob: 'One of the largest banks in CZ',
  'scout-ai': 'Player scouting for football clubs',
  dovera: 'Largest private health insurer in SK',
  gamee: 'Casual games for 120M players',
  emclient: 'Email client used by 4M+ people',
  'decision-rules': 'Leading business rules engine',
  finversum: 'AI platform for financial products',
  ksc: 'International airport in SK',
  malinna: 'Organic cosmetics brand',
  toptal: 'Leading network for remote talent',
  'helmut-newton': 'Exhibition at Museum Kampa, Prague',
  ruepoint: 'Media intelligence and monitoring',
};
for (const [k, v] of Object.entries(clients)) projects[k].client = v;

/* Every project has its own case study page. */
for (const p of Object.values(projects)) p.href ??= `/work/${p.slug}`;

/* Masonry columns, top to bottom. */
export const columns: string[][] = [
  ['haven', 'filevine', 'dovera', 'malinna', 'emclient', 'toptal'],
  ['sciforium', 'csob', 'gamee', 'ksc', 'helmut-newton'],
  ['kegg', 'finversum', 'decision-rules', 'scout-ai', 'ruepoint'],
];

/* Built at /work/<slug> but kept off the homepage, the Next links and the sitemap for now. */
export const hidden: string[] = [];

export type CaseStudy = {
  slug: string;
  name: string;
  type: string;
  year: string;
  thumb: string;
  hero: string;
  gallery: string[];
  next: string;
  statement: string;
  text: string[];
};

export const cases: CaseStudy[] = [
  {
    slug: 'haven',
    name: 'Haven',
    type: 'Brand, web, mobile app',
    year: '2026',
    thumb: 'haven-cover.mp4',
    hero: 'haven-cover.mp4',
    gallery: [
      'haven-wall.mp4',
      'haven-brand-cover',
      'haven-web-home',
      'haven-collage-stack',
      'haven-web-scan',
      'haven-web-cover',
      'haven-collage-devices',
    ],
    next: 'filevine',
    statement:
      'Online identity protection that watches your personal data, warns you the moment it leaks and covers you up to $1M if your identity is stolen.',
    text: [
      'Haven is online identity protection with dark web monitoring. It watches your personal data and covers up to $1,000,000 if your identity is stolen.',
      'I designed the brand, the web dashboard and the mobile app around one idea: show people they are covered, and turn every leak into a few clear steps.',
    ],
  },
  {
    slug: 'filevine',
    name: 'Filevine',
    type: 'Web design, design system',
    year: '2025',
    thumb: 'fv-cover.mp4',
    hero: 'fv-cover.mp4',
    gallery: [
      'fv-system-scroll.mp4',
      'fv-foundations',
      'fv-light-dark-split',
      'fv-devices',
      'filevine-collage-devices',
    ],
    next: 'sciforium',
    statement:
      'Filevine is the legal work platform where law firms run their cases, documents and deadlines, with LOIS bringing AI into that daily work.',
    text: [
      'Filevine is a legal work platform that thousands of law firms use to run their cases, documents and deadlines. With LOIS, its Legal Operating Intelligence System, Filevine brings AI into the everyday work of legal teams.',
      'I designed the redesign of the Filevine and LOIS website and its design system, so the in-house team can build new pages without a designer.',
    ],
  },
  {
    slug: 'sciforium',
    name: 'Sciforium',
    type: 'Product, brand, web',
    year: '2026',
    thumb: 'sf-cover.mp4',
    hero: 'sf-cover.mp4',
    gallery: [
      'sf-scr-home',
      'sf-scr-serverless',
      'sf-decisions-scroll.mp4',
      'sf-scr-model-detail',
      'sf-scr-on-demand',
      'sf-scr-analytics',
      'sf-web-scroll.mp4',
    ],
    next: 'kegg',
    statement:
      'A developer console for running open AI models: pick one, call it through one API, or deploy it on your own GPUs.',
    text: [
      'Sciforium is an AI infrastructure company from San Francisco that runs open AI models on its own AMD Instinct GPUs and makes them available to developers through one OpenAI-compatible API. The company is backed by AMD and SignalFire.',
      'I designed the product, the developer console where teams choose a model, get an API key and deploy, together with the Sciforium brand and the marketing website.',
    ],
  },
  {
    slug: 'kegg',
    name: 'kegg',
    type: 'Product, brand',
    year: '2024–25',
    thumb: 'kegg-cover.mp4',
    hero: 'kegg-cover.mp4',
    gallery: [
      'kegg-brand-3d',
      'kegg-brand-cover',
      'kegg-brand-idea',
      'kegg-app-score',
      'kegg-app-cycle',
      'kegg-app-landscape',
      'kegg-web-scroll.mp4',
    ],
    next: 'filevine',
    statement:
      'A connected fertility device and app that turns daily readings into clear, personal insights.',
    text: [
      'kegg Tech is advancing women’s fertility and health with a connected device and app that deliver clear, personalized insights.',
    ],
  },
];

export const about = [
  ['2026', 'Haven', 'Brand, web, mobile app'],
  ['2026', 'Sciforium', 'Product, brand, web'],
  ['2026', 'ČSOB', 'Web redesign'],
  ['2025', 'Filevine', 'Web, design system'],
  ['2025', 'Decision Rules', 'Website'],
  ['2025', 'Malinna', 'E-commerce'],
  ['2024–25', 'kegg', 'Product, brand'],
  ['2024', 'Dôvera', 'UX, UI'],
  ['2024', 'Finversum', 'Product'],
  ['2023', 'Gamee', 'Mobile'],
  ['2023', 'Scout AI', 'Product'],
  ['2023', 'Ruepoint', 'Product, data'],
  ['2019', 'Museum Kampa', 'Exhibition branding'],
  ['2015', 'Toptal', 'Product, in-house'],
  ['2015', 'eM Client', 'Product'],
  ['2012', 'Košice Airport', 'Brand identity'],
];

export const site = {
  email: 'info@matejtoman.com',
  resume: '/resume.pdf',
  linkedin: 'https://www.linkedin.com/in/matejtoman/',
  x: 'https://x.com/matejtoman',
  github: 'https://github.com/matejtoman',
};
