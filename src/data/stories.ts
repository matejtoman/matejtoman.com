/* Case study copy for every project. Written from Matej's own project texts (old site, project folders).
   Anything not in those sources is marked [NEED: ...] and renders as a visible placeholder.
   Rules: copywriting-en + web-copy-en (US spelling, no em dash, headings make a claim, no invented numbers).
   Same shape for every project: 2 to 4 big numbers, then short sections tagged Context, Brand, Web, App, Product, Result,
   one or two sentences each. Outside figures carry their source and year in src; verify them before launch. */

export type Story = {
  statement: string; // H1, one claim
  role: string;
  scope: string;
  team?: string;
  status?: string;
  stats?: { n: string; l: string; src?: string }[]; // 2 to 4 big numbers; src only for market figures
  sections: { h: string; p: string[]; tag?: string }[]; // tag: Context, Brand, Web, App, Product, Result
  extra?: (string | string[])[]; // more gallery images beyond the project's media list; an inner array sits side by side 50/50
};

export const stories: Record<string, Story> = {
  haven: {
    statement: 'Online identity protection that watches your personal data, warns you the moment it leaks and covers you up to $1M if your identity is stolen.',
    role: 'Product designer who took the whole product from idea to launch in 10+ markets',
    scope: 'A full startup from idea to launch: brand, positioning, web app, mobile app and the whole journey from sign-up to claims and prevention',
    status: 'Shown under a new name and brand',
    stats: [
      { n: '10+', l: 'markets at launch' },
      { n: '4.8/5', l: 'user rating in the App Store' },
      { n: '$1M', l: 'identity theft cover in every Haven plan' },
      { n: '$12.5B', l: 'lost to fraud by US consumers', src: 'FTC, 2024' },
    ],
    sections: [
      { tag: 'Context', h: 'People want to be covered, not to run security tools',
        p: ['Haven watches your logins, documents and financial data on the dark web and covers identity theft up to $1,000,000. Every screen answers two questions first: am I covered, and has anything leaked?'] },
      { tag: 'Brand', h: 'A new brand built on one calm shape',
        p: ['A calm blue, a quiet neo-grotesk and the arch from the logo, a doorway into a safe place. Photos show real people at home in daylight, and alert red appears only when there is something to do.'] },
      { tag: 'Web', h: 'The first screen answers both questions at once',
        p: ['Home opens with one status card and, next to it, the one thing that needs you. Below sit the categories Haven watches, each with a plain status.'] },
      { tag: 'Web', h: 'Every leak opens as three short steps',
        p: ['Change the password, change it where you reused it, turn on two-step verification. Haven names the other accounts that share the password, and exposed data stays masked until you reveal it.'] },
      { tag: 'Web', h: 'Onboarding shows a real result in the first minute',
        p: ['Right after payment Haven scans the email you signed up with, so a new customer sees what was found and how to fix it instead of an empty dashboard. Seeing a real problem in their own data helped raise user conversion by 35%.'] },
      { tag: 'Web', h: 'A claim you can follow from submitted to payout',
        p: ['The policy is a card with who is covered, until when and for how much. Make a claim is the main action, and its status shows step by step until the decision.'] },
      { tag: 'App', h: 'Built for the moment something happens',
        p: ['The app starts with the push about a new leak and opens straight into the steps to fix it. Web and app share one set of components and tokens.'] },
    ],
    extra: [['haven-brand-palette', 'haven-brand-arch'], 'haven-app-lock', 'haven-app-home', 'haven-app-leak'],
  },

  filevine: {
    statement: 'Filevine is the legal work platform where law firms run their cases, documents and deadlines, with LOIS bringing AI into that daily work.',
    role: 'UX/UI designer on the website redesign',
    scope: 'A design system for the in-house team, so they can build new pages without a designer, plus one set of tokens and styles for an old site that had grown patch by patch',
    status: 'Live at www.filevine.com',
    stats: [
      { n: '30+', l: 'unique sections in the website library' },
      { n: '60%+', l: 'lower development cost from one unified system' },
      { n: 'Far fewer', l: 'manual fixes and custom sections on the website' },
      { n: '$400M', l: 'raised by Filevine in 2025', src: 'Insight Partners, 2025' },
    ],
    sections: [
      { tag: 'Context', h: 'Thousands of law firms run their cases on Filevine',
        p: ['Filevine is a legal work platform for cases, documents and deadlines, and LOIS, its Legal Operating Intelligence System, brings AI into that work. The old website had grown page by page, with styles and one-off sections patched on along the way.'] },
      { tag: 'Web', h: 'One set of tokens replaced years of patches',
        p: ['I unified color, type, spacing and components into one set of tokens and rebuilt every section of the site on top of them.'] },
      { tag: 'Web', h: 'Every section works in light and dark',
        p: ['Each section has a light and a dark version built from the same tokens, so a page can switch its look without new design work.'] },
      { tag: 'Web', h: 'Every section is designed for desktop and mobile',
        p: ['Each section ships with its desktop and mobile layout, so a new page works on a phone from day one.'] },
      { tag: 'Result', h: 'The in-house content team builds new pages without a designer',
        p: ['A new page is a matter of picking sections and writing copy, and the brand stays consistent. Development costs dropped by more than 60%.'] },
    ],
    extra: [['fv-section-light', 'fv-section-dark'], 'fv-mobile-hero-light', 'fv-mobile-form-dark', 'fv-mobile-section-dark', ['fv-grid-light', 'fv-grid-dark']],
  },

  sciforium: {
    statement: 'A developer console for running open AI models: pick one, call it through one API, or deploy it on your own GPUs.',
    role: 'Product designer who got a startup raising its next round up and running',
    scope: 'Everything for a startup that had only a name: brand, product, developer console, website and all that goes with it',
    status: 'Live at www.sciforium.ai',
    stats: [
      { n: '$12M', l: 'funding secured' },
      { n: '2 mo.', l: 'from a name to a full launch' },
      { n: '21', l: 'open models you can run from the console' },
      { n: '99.98%', l: 'uptime on Sciforium’s own AMD GPUs', src: 'sciforium.ai, 2026' },
    ],
    sections: [
      { tag: 'Context', h: 'Developers want a model, not a GPU project',
        p: ['Sciforium runs open models on its own AMD Instinct GPUs and serves them through one OpenAI-compatible API. The console has to get a developer from sign-up to a first call in minutes, and grow with them up to their own hardware.'] },
      { tag: 'Product', h: 'Every way to run a model, in one sidebar',
        p: ['Workspace, Inference and Training: serverless models paid per token, the Decisions API, On-Demand and dedicated GPUs, and training for drafters and decision models. Each one is a page, not a sales call.'] },
      { tag: 'Decisions API', h: 'Answers with a probability, not prose to parse',
        p: ['Solon, Sciforium’s own decision model, returns one answer per question with a probability for every option. The page shows a live call first and explains the endpoint in three steps after.'] },
      { tag: 'Serverless', h: 'Every model page has everything you need to start',
        p: ['Each model page holds all the details in one place: key specs, the price per million tokens, and the API with working code in seven languages. Copy the snippet, swap the base URL, and you are calling the model.'] },
      { tag: 'On-Demand', h: 'Deploying your own GPUs is as simple as buying',
        p: ['Conversion had to be easy, so the focus was on a short, simple path: model, deployment shape, duration and replicas in three steps. A summary updates as you choose, with GPU-hours, rate, credits and the total, before anything is reserved.'] },
      { tag: 'Analytics', h: 'A clear view of usage, so spend is never a surprise',
        p: ['One simple, transparent overview: requests, tokens, spend and latency against the previous week, tokens per day split into input and output, and a table that shows which model the money goes to.'] },
      { tag: 'Web', h: 'The website and the console share one design system',
        p: ['The marketing site shares type, color and components with the console and the brand. Across both the brand stays quiet: warm neutrals, Bitter for headings, a mono face for numbers, and magenta only where it means something.'] },
    ],
    extra: [['sf-web-pricing', 'sf-web-models'], 'sf-app-analytics', 'sf-app-decisions', 'sf-app-model'],
  },

  kegg: {
    statement: 'A connected fertility device and app that turns daily readings into clear, personal insights.',
    role: 'Product designer who reworked the whole app and the brand and got the product ready to raise a new round',
    scope: 'Redesign of an app that had grown cluttered and chaotic, a rebrand to a friendlier and gentler look, the website and a Shopify store redesign',
    status: 'Live at www.kegg.tech',
    stats: [
      { n: '$6.5M', l: 'round raised', src: 'FemTech Insider, 2025' },
      { n: '4/5', l: 'user rating on Amazon', src: 'Amazon' },
      { n: '1,138', l: 'clinicians, OB/GYNs among them, share kegg without pay', src: 'FrontrowMD' },
      { n: '100,000+', l: 'couples used kegg to conceive', src: 'kegg.tech' },
    ],
    sections: [
      { tag: 'Context', h: 'A small device and an app that show the fertile window',
        p: ['kegg reads cervical fluid with a small device and turns each reading into a clear score in the app.'] },
      { tag: 'Brand', h: 'Data and technology with a soft, feminine touch',
        p: ['The brand joins hard data and technology with warmth and gentleness: a drop and a circle, a confident serif and calm, warm colors. It’s time to change the status quo in women’s health.'] },
      { tag: 'Brand', h: 'Women deserve better, so the brand is calm and warm',
        p: ['The claim sets the tone: real women of every age and skin tone, photographed in soft light on warm tan backdrops, and no cold clinical stock.'] },
      { tag: 'App', h: 'One score answers the question of the day',
        p: ['Home opens with the fertility and cervical mucus score, the cycle day and the chance of getting pregnant, in dark and light mode. Tap the score and the day opens with every reading, event and note.'] },
      { tag: 'App', h: 'Calendar and cycle view share one color code',
        p: ['Period, fertile window and ovulation look the same in the calendar and in the cycle chart, so switching views never means learning a new legend.'] },
      { tag: 'App', h: 'Turn the phone and the cycle becomes a chart',
        p: ['In landscape the fertility score, temperature and every logged event line up day by day, and past cycles can be compared side by side.'] },
      { tag: 'Web', h: 'The website sells the device in the same calm voice',
        p: ['I redesigned the site on the new brand: the device and the app up front, the science explained plainly, and real women telling their own story.'] },
    ],
    extra: [['kegg-brand-palette', 'kegg-brand-type'], 'kegg-app-home', 'kegg-app-add', 'kegg-app-plus', ['kegg-brand-photo', 'kegg-brand-closing']],
  },

  dovera: {
    statement: 'Dôvera is Slovakia’s largest private health insurer, looking after 1.79 million people.',
    role: 'UX and UI designer',
    scope: 'Thousands of screens in Dôvera’s online branch, where people handle their cases, moved into one new layout and design system',
    status: 'Live in the [Dôvera online branch](https://www.dovera.sk/lekar/tema-elektronicke-sluzby/elektronicka-pobocka)',
    stats: [
      { n: '1.79M', l: 'people insured by Dôvera', src: 'ÚDZS, 2026' },
      { n: '1,000+', l: 'redesigned subpages' },
      { n: '2013', l: 'the year I started working with Dôvera, on many projects since' },
      { n: '57,000+', l: 'people switched to Dôvera in 2025, the year of its rebrand and 30th anniversary', src: 'Dôvera, 2025' },
    ],
    sections: [
      { tag: 'Context', h: 'Slovakia’s largest private health insurer turned 30 with a new brand',
        p: ['For its 30th anniversary Dôvera moved to a new brand in mint and orange, and the online branch where people handle their cases had to follow.'] },
      { tag: 'Web', h: 'One sign-in for doctors, employers and partners',
        p: ['Everyone enters through the same screen and picks a role: provider, employer or external access. Each role then gets only the tools it needs.'] },
      { tag: 'Product', h: 'Thousands of screens moved into one layout',
        p: ['Every screen now shares the same navigation, cards and style, so the new brand shows up everywhere at once and a new screen starts from parts that already exist.'] },
      { tag: 'Product', h: 'Patient data and quality parameters in the same system',
        p: ['Patient detail and the overview of quality parameters are built from the same components, so doctors read numbers, charts and statuses the same way on every page.'] },
      { tag: 'Result', h: 'Twelve years and many projects with one client',
        p: ['Since 2013 I have worked with Dôvera on its website, its first mobile app, the online insurance card and now the online branch.'] },
    ],
  },

  csob: {
    statement: 'The public website of the Czech Republic’s second-largest bank, built for everyone it serves: people, small businesses and corporations.',
    role: 'UX lead designer',
    scope: 'UX and content for every section and vertical (consumer, SME, corporate), UI design, visual style and direction, and the base design system',
    status: 'Launch planned for 2027, under NDA until then.',
    stats: [
      { n: 'CZK 2.2T', l: 'in ČSOB Group assets', src: 'ČSOB results, 2025' },
      { n: '1.58M', l: 'people on the ČSOB Smart app', src: 'ČSOB results, 2025' },
      { n: '250+', l: 'unique subpages' },
      { n: '100s', l: 'of hours of research' },
    ],
    sections: [],
  },

  'decision-rules': {
    statement: 'A new website for an AI decision-automation platform moving into the U.S. market.',
    role: 'UX and UI designer',
    scope: 'Full website redesign: structure, visual style, UX',
    status: '[NEED: live URL]',
    stats: [
      { n: '€1.6M', l: 'seed round behind the U.S. push', src: 'Tech.eu, 2025' },
      { n: '80+', l: 'enterprise clients', src: 'Tech.eu, 2025' },
      { n: '$1.7B', l: 'business rules software market', src: 'Fortune Business Insights, 2025' },
    ],
    sections: [
      { tag: 'Context', h: 'New funding and a new market called for a new site',
        p: ['DecisionRules raised a seed round and turned to the U.S. market, so they commissioned a full website redesign.'] },
      { tag: 'Web', h: 'Every major section rebuilt for a technical U.S. buyer',
        p: ['I reworked the structure, style and UX of every major section to present DecisionRules as an AI decision-automation platform. [NEED: the page that changed most]'] },
    ],
  },

  malinna: {
    statement: 'A redesigned Shopify store for an organic cosmetics brand sold in Slovakia and Czechia.',
    role: 'UX and UI designer, Shopify build',
    scope: 'E-commerce UX, visual style, branding, Shopify store',
    status: '[NEED: live URL]',
    stats: [
      { n: '$31.8B', l: 'natural cosmetics market', src: 'Grand View Research, 2023' },
      { n: '2', l: 'markets: Slovakia and Czechia' },
    ],
    sections: [
      { tag: 'Context', h: 'The brand had outgrown its store',
        p: ['MALINNA° is a family brand of organic cosmetics. It needed a store that matched its growth and its premium, eco-friendly image.'] },
      { tag: 'Web', h: 'Layout, shopping journey and look, redesigned and built on Shopify',
        p: ['I redesigned the store from layout and the path to checkout to the visual style, and built it on Shopify. [NEED: one result: conversion or order value]'] },
    ],
  },

  finversum: {
    statement: 'Brand, website and app for an AI platform that connects financial products in one place.',
    role: 'UX and UI designer',
    scope: 'Brand, website, mobile app: onboarding, payments, insights, cards',
    sections: [
      { tag: 'Context', h: 'One place for every financial product an investor uses',
        p: ['Finversum is building an AI platform that connects financial products and services, with tools that adapt as an investor’s needs change.'] },
      { tag: 'Brand', h: 'A brand, a website and an app with one look',
        p: ['I designed all three on one visual language: deep violet, one accent colour and plain type, so the numbers stay the loudest thing on screen. [NEED: stage of the company and one number: users, launch, funding]'] },
      { tag: 'App', h: 'Three screens say what the app does before sign-up',
        p: ['The intro walks through the AI portfolio, instant payments and bank-grade security, then asks you to create an account or log in.'] },
      { tag: 'App', h: 'An account opens with an ID scan, not a branch visit',
        p: ['The camera frames the front and back of the ID card and tells you how to avoid glare. When it is done, the virtual card is ready to use.'] },
      { tag: 'App', h: 'Face ID instead of a passcode',
        p: ['After the first login the app offers Face ID, so only your face opens it. The six-digit passcode stays as the fallback.'] },
      { tag: 'App', h: 'The balance and the month’s spending on the first screen',
        p: ['Home shows the total balance, how it changed this month, spending against the budget by category and the latest payments. Add money, Send, Request and Categories are one tap away.'] },
      { tag: 'App', h: 'Sending money is an amount and one button',
        p: ['Pick the recipient, type the amount or tap a quick amount, add a symbol and a message, then Continue. The payment arrives in seconds.'] },
      { tag: 'App', h: 'Insights show where the money went',
        p: ['A ring compares this month’s spending with the last one, and every category has its total and its own bar. A category opens six months of history and the payments behind it.'] },
      { tag: 'App', h: 'The card is controlled from the app',
        p: ['Freeze the card, see its details, set limits or change the PIN. Online payments, contactless and ATM withdrawals each have their own switch.'] },
    ],
  },

  'scout-ai': {
    statement: 'A scouting app that puts a football player’s stats, behavior and market value on one screen.',
    role: 'UX and UI designer',
    scope: 'The whole app, from the first idea and a blank page all the way to real production',
    stats: [
      { n: '$9.63B', l: 'spent on international transfers in a year', src: 'FIFA, 2023' },
      { n: '3,279', l: 'transfers with a fee', src: 'FIFA, 2023' },
      { n: '20+', l: 'local clubs used Scout AI' },
    ],
    sections: [
      { tag: 'Context', h: 'One app from the coach’s request to the signing',
        p: ['Scouting data lived in too many places. Scout AI brings a player’s stats, behavior off the pitch and personal details into one place, so a club can see who fits and what they would cost. Coaches can also build a squad, swap players and see the cost straight away.'] },
      { tag: 'Web', h: 'The day starts with what needs a decision',
        p: ['Overview counts down to the transfer window and shows every active scouting process with its candidates. AI picks are matched to those processes, and a watchlist flags contract, injury and report changes.'] },
      { tag: 'Web', h: 'Filter the league, then compare the best fits',
        p: ['The players table filters by age, position, value and league and shows how well each player matches the open process. Pick up to three and compare them side by side: season numbers, attributes, contract and market value, with an AI verdict on who fits best.'] },
      { tag: 'Web', h: 'One profile answers whether a player fits',
        p: ['Rating, value, salary and contract sit at the top. Below them, fit to profile shows the player against the coach’s requirements, next to form from the last ten matches and an AI summary of strengths and what to watch.'] },
      { tag: 'Web', h: 'From the pitch to a report the coach can act on',
        p: ['The coach picks the formation and the position, sets the requirements, and candidates are ranked by how well they match. The process ends with a scouting report: summary, strengths and risks, matches watched and a clear recommendation, exported as a PDF.'] },
      { tag: 'App', h: 'Scouting goes on at the stadium and on the road',
        p: ['On the phone, the same profile, fit score and shortlist fit one screen each. A scout can check a player between matches and add him to the process before the coach asks.'] },
    ],
    extra: [['sa-compare-strikers', 'sa-scouting-report'], 'sa-app-overview', 'sa-app-profile', 'sa-app-players'],
  },

  ruepoint: {
    statement: 'An in-house media intelligence system that replaced several outside tools.',
    role: 'Product designer of the system',
    scope: 'Product design, data and dashboards',
    stats: [
      { n: '450+', l: 'clients', src: 'Muck Rack, 2025' },
      { n: '$5.5B', l: 'media monitoring market', src: 'Grand View Research, 2024' },
      { n: '2025', l: 'acquired by Muck Rack' },
    ],
    sections: [
      { tag: 'Context', h: 'Several outside tools, replaced by one in-house system',
        p: ['Ruepoint, a Dublin media intelligence company, helps organizations make data-based decisions about their media and PR.'] },
      { tag: 'Product', h: 'I designed how the system works and how people use it',
        p: ['I joined as the system’s designer. [NEED: which tools it replaced, and what changed for the analysts]'] },
      { tag: 'Web', h: 'Every mention in one feed, with the numbers on top',
        p: ['Each monitoring profile opens with total results, the trend against the previous week, sentiment and the mix of print, radio, TV, online and social. Every item shows its source, reach and sentiment, with the matched keywords highlighted.'] },
      { tag: 'Web', h: 'Read an article without losing your place',
        p: ['The reading pane opens next to the feed with a summary, the full text and the details analysts need to tag it, share it or add it to a collection.'] },
      { tag: 'Web', h: 'Lumina answers questions about the coverage',
        p: ['Select articles and ask Lumina, the built-in AI assistant, for a summary or an answer, with links back to the sources.'] },
      { tag: 'Web', h: 'Filters that become a profile the whole team uses',
        p: ['Keywords, media type, sources and audience in one drawer, saved as a monitoring profile.'] },
      { tag: 'Web', h: 'Trends show up before anyone writes the report',
        p: ['Analyse shows volume, reach, sentiment by day and the top sources for any profile and period.'] },
      { tag: 'Web', h: 'Alerts and reports go out on their own',
        p: ['Alerts send new coverage by email on a schedule, and reports turn a profile into a weekly summary, exported as a PDF.'] },
      { tag: 'App', h: 'The morning check happens on the phone',
        p: ['The feed, a single article with its Lumina summary and a question to Lumina each fit one screen, so a PR team can see what changed before they reach their desk.'] },
    ],
    extra: ['rp-app-feed', 'rp-app-article', 'rp-app-lumina'],
  },

  gamee: {
    statement: 'Skill-based games inside Telegram: challenge a friend, play in seconds and win real prizes without leaving the chat.',
    role: 'UX and UI designer',
    scope: 'Mobile app, Telegram game and web app, rewards and competitions',
    stats: [
      { n: '100M+', l: 'registered users', src: 'Animoca Brands' },
      { n: '1.5M', l: 'monthly players of the app' },
    ],
    sections: [
      { tag: 'Context', h: 'Fast games, friends and rewards in one place',
        p: ['Gamee is a mobile gaming platform with short, skill-based games and a strong social feel. Players challenge friends, join competitions and earn tickets and cash rewards.'] },
      { tag: 'Product', h: 'Gamee’s games, moved into Telegram',
        p: ['I designed how the games work inside Telegram: a game opens from a chat or a channel, and every screen keeps the Telegram header, so players never feel they left the conversation. [NEED: what you designed exactly and one result]'] },
      { tag: 'App', h: 'Every game starts as a challenge to a friend',
        p: ['Before a round, the player sees who to beat and what the win is worth. Send game shares it into any chat, and the friend lands straight in the same challenge.'] },
      { tag: 'App', h: 'The game takes the whole screen',
        p: ['Once the round starts, everything else steps back: only the score and a pause button stay on top.'] },
      { tag: 'App', h: 'The reward comes the second the round ends',
        p: ['The result shows your place among friends and the tickets you won. Double tickets is the main action, and Claim is always one tap away.'] },
      { tag: 'App', h: 'A leaderboard for every channel',
        p: ['Players compete with the members of the channel they came from, so the ranking is always people they know.'] },
      { tag: 'App', h: 'A prize wheel brings players back every day',
        p: ['Spins are earned by playing, and the wheel pays out tickets and real prize money.'] },
      { tag: 'Web', h: 'One home for games, tournaments and the wallet',
        p: ['The web app opens on the current tournament and a library of games by category. Tickets and cash sit in the top bar, with Withdraw next to the balance.'] },
      { tag: 'Web', h: 'Weekly draws turn tickets into a reason to keep playing',
        p: ['Each draw shows the prize pool, the time left and how many tickets you still need to enter.'] },
    ],
  },

  'helmut-newton': {
    statement: 'Branding and design for a major Helmut Newton exhibition at Museum Kampa in Prague.',
    role: 'Designer',
    scope: 'Exhibition branding and design',
    status: 'Helmut Newton in Dialogue, 29 June to 28 October 2019',
    sections: [
      { tag: 'Brand', h: 'An identity for one of the photographer’s major exhibitions',
        p: ['I designed the branding for Museum Kampa’s show of Helmut Newton’s work. [NEED: what you made: posters, catalogue, signage]'] },
    ],
  },

  toptal: {
    statement: 'Several years on the core product team of Toptal’s talent platform.',
    role: 'UX and UI designer, in-house',
    scope: 'Product design, in-house',
    stats: [
      { n: 'Top 3%', l: 'of applicants get in', src: 'toptal.com' },
      { n: '35,000+', l: 'clients served', src: 'toptal.com' },
      { n: '140+', l: 'countries', src: 'toptal.com' },
    ],
    sections: [
      { tag: 'Context', h: 'A network that accepts the top 3% of applicants',
        p: ['Toptal connects companies with vetted freelance developers, designers and finance experts.'] },
      { tag: 'Product', h: 'Designing the platform that matches talent with clients',
        p: ['For several years I was on the core team that built Toptal’s platform. [NEED: years, what you owned, one result]'] },
    ],
  },

  emclient: {
    statement: 'Email, calendar, tasks, contacts and notes in one desktop and mobile app.',
    role: 'UX and UI designer',
    scope: 'Desktop and mobile app',
    stats: [
      { n: '2.5M+', l: 'users', src: 'TechRadar' },
      { n: '100,000+', l: 'companies', src: 'TechRadar' },
      { n: '5', l: 'apps in one: email, calendar, tasks, contacts, notes' },
    ],
    sections: [
      { tag: 'Context', h: 'One app instead of five',
        p: ['eM Client runs on Windows, macOS, Android and iOS and works with Gmail, Exchange and Outlook, with PGP encryption built in.'] },
      { tag: 'Product', h: 'What I designed',
        p: ['[NEED: what you designed for eM Client and when]'] },
    ],
  },

  ksc: {
    statement: 'A brand identity for Košice International Airport, in use since 2012.',
    role: 'Brand designer, winning concept',
    scope: 'Brand identity, logo system, applications',
    status: 'In use since 2012',
    stats: [
      { n: '14 years', l: 'the identity has been in use' },
      { n: '800,000', l: 'passengers a year, reached in 2025', src: 'SITA, 2025' },
      { n: '3,100 m', l: 'runway' },
    ],
    sections: [
      { tag: 'Context', h: 'A full brand refresh, and my concept was chosen',
        p: ['Slovakia’s second-largest airport wanted a new brand and invited concepts. Mine was chosen. [NEED: competition or invite, how many entries]'] },
      { tag: 'Brand', h: 'One logo that works from a boarding pass to the terminal roof',
        p: ['We built the logo versions, the color system and the travel kit together with the airport.'] },
      { tag: 'Result', h: 'An identity that has lasted more than a decade',
        p: ['Fourteen years later the airport still uses the same identity, on everything from signage to the travel kit.'] },
    ],
  },
};
