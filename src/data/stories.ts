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
    statement:
      'Online identity protection that watches your personal data, warns you the moment it leaks and covers you up to $1M if your identity is stolen.',
    role: 'Product designer who took the whole product from idea to launch in 10+ markets',
    scope:
      'A full startup from idea to launch: brand, positioning, web app, mobile app and the whole journey from sign-up to claims and prevention',
    status: 'Shown under a new name and brand',
    stats: [
      { n: '10+', l: 'markets at launch' },
      { n: '4.8/5', l: 'user rating in the App Store' },
      { n: '$1M', l: 'identity theft cover in every Haven plan' },
      { n: '$12.5B', l: 'lost to fraud by US consumers', src: 'FTC, 2024' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'People want to be covered, not to run security tools',
        p: [
          'Haven watches your logins, documents and financial data on the dark web and covers identity theft up to $1,000,000. Every screen answers two questions first: am I covered, and has anything leaked?',
        ],
      },
      {
        tag: 'Brand',
        h: 'A new brand built on one calm shape',
        p: [
          'A calm blue, a quiet neo-grotesk and the arch from the logo, a doorway into a safe place. Photos show real people at home in daylight, and alert red appears only when there is something to do.',
        ],
      },
      {
        tag: 'Web',
        h: 'The first screen answers both questions at once',
        p: [
          'Home opens with one status card and, next to it, the one thing that needs you. Below sit the categories Haven watches, each with a plain status.',
        ],
      },
      {
        tag: 'Web',
        h: 'Every leak opens as three short steps',
        p: [
          'Change the password, change it where you reused it, turn on two-step verification. Haven names the other accounts that share the password, and exposed data stays masked until you reveal it.',
        ],
      },
      {
        tag: 'Web',
        h: 'Onboarding shows a real result in the first minute',
        p: [
          'Right after payment Haven scans the email you signed up with, so a new customer sees what was found and how to fix it instead of an empty dashboard. Seeing a real problem in their own data helped raise user conversion by 35%.',
        ],
      },
      {
        tag: 'Web',
        h: 'A claim you can follow from submitted to payout',
        p: [
          'The policy is a card with who is covered, until when and for how much. Make a claim is the main action, and its status shows step by step until the decision.',
        ],
      },
      {
        tag: 'App',
        h: 'Built for the moment something happens',
        p: [
          'The app starts with the push about a new leak and opens straight into the steps to fix it. Web and app share one set of components and tokens.',
        ],
      },
    ],
    extra: [
      ['haven-brand-palette', 'haven-brand-arch'],
      'haven-app-lock',
      'haven-app-home',
      'haven-app-leak',
    ],
  },

  filevine: {
    statement:
      'Filevine is the legal work platform where law firms run their cases, documents and deadlines, with LOIS bringing AI into that daily work.',
    role: 'UX / UI designer on the website redesign',
    scope:
      'A design system for the in-house team, so they can build new pages without a designer, plus one set of tokens and styles for an old site that had grown patch by patch',
    status: 'Live at www.filevine.com',
    stats: [
      { n: '30+', l: 'unique sections in the website library' },
      { n: '60%+', l: 'lower development cost from one unified system' },
      { n: 'Far fewer', l: 'manual fixes and custom sections on the website' },
      { n: '$400M', l: 'raised by Filevine in 2025', src: 'Insight Partners, 2025' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'Thousands of law firms run their cases on Filevine',
        p: [
          'Filevine is a legal work platform for cases, documents and deadlines, and LOIS, its Legal Operating Intelligence System, brings AI into that work. The old website had grown page by page, with styles and one-off sections patched on along the way.',
        ],
      },
      {
        tag: 'Web',
        h: 'One set of tokens replaced years of patches',
        p: [
          'I unified color, type, spacing and components into one set of tokens and rebuilt every section of the site on top of them.',
        ],
      },
      {
        tag: 'Web',
        h: 'Every section works in light and dark',
        p: [
          'Each section has a light and a dark version built from the same tokens, so a page can switch its look without new design work.',
        ],
      },
      {
        tag: 'Web',
        h: 'Every section is designed for desktop and mobile',
        p: [
          'Each section ships with its desktop and mobile layout, so a new page works on a phone from day one.',
        ],
      },
      {
        tag: 'Result',
        h: 'The in-house content team builds new pages without a designer',
        p: [
          'A new page is a matter of picking sections and writing copy, and the brand stays consistent. Development costs dropped by more than 60%.',
        ],
      },
    ],
    extra: [
      ['fv-section-light', 'fv-section-dark'],
      'fv-mobile-hero-light',
      'fv-mobile-form-dark',
      'fv-mobile-section-dark',
      ['fv-grid-light', 'fv-grid-dark'],
    ],
  },

  sciforium: {
    statement:
      'A developer console for running open AI models: pick one, call it through one API, or deploy it on your own GPUs.',
    role: 'Product designer who got a startup raising its next round up and running',
    scope:
      'Everything for a startup that had only a name: brand, product, developer console, website and all that goes with it',
    status: 'Live at www.sciforium.ai',
    stats: [
      { n: '$12M', l: 'funding secured' },
      { n: '2 mo.', l: 'from a name to a full launch' },
      { n: '21', l: 'open models you can run from the console' },
      { n: '99.98%', l: 'uptime on Sciforium’s own AMD GPUs', src: 'sciforium.ai, 2026' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'Developers want a model, not a GPU project',
        p: [
          'Sciforium runs open models on its own AMD Instinct GPUs and serves them through one OpenAI-compatible API. The console has to get a developer from sign-up to a first call in minutes, and grow with them up to their own hardware.',
        ],
      },
      {
        tag: 'Product',
        h: 'Every way to run a model, in one sidebar',
        p: [
          'Workspace, Inference and Training: serverless models paid per token, the Decisions API, On-Demand and dedicated GPUs, and training for drafters and decision models. Each one is a page, not a sales call.',
        ],
      },
      {
        tag: 'Decisions API',
        h: 'Answers with a probability, not prose to parse',
        p: [
          'Solon, Sciforium’s own decision model, returns one answer per question with a probability for every option. The page shows a live call first and explains the endpoint in three steps after.',
        ],
      },
      {
        tag: 'Serverless',
        h: 'Every model page has everything you need to start',
        p: [
          'Each model page holds all the details in one place: key specs, the price per million tokens, and the API with working code in seven languages. Copy the snippet, swap the base URL, and you are calling the model.',
        ],
      },
      {
        tag: 'On-Demand',
        h: 'Deploying your own GPUs is as simple as buying',
        p: [
          'Conversion had to be easy, so the focus was on a short, simple path: model, deployment shape, duration and replicas in three steps. A summary updates as you choose, with GPU-hours, rate, credits and the total, before anything is reserved.',
        ],
      },
      {
        tag: 'Analytics',
        h: 'A clear view of usage, so spend is never a surprise',
        p: [
          'One simple, transparent overview: requests, tokens, spend and latency against the previous week, tokens per day split into input and output, and a table that shows which model the money goes to.',
        ],
      },
      {
        tag: 'Web',
        h: 'The website and the console share one design system',
        p: [
          'The marketing site shares type, color and components with the console and the brand. Across both the brand stays quiet: warm neutrals, Bitter for headings, a mono face for numbers, and magenta only where it means something.',
        ],
      },
    ],
    extra: [['sf-pricing', 'sf-model-library'], 'sf-app-analytics', 'sf-app-decisions', 'sf-app-model'],
  },

  kegg: {
    statement:
      'A connected fertility device and app that turns daily readings into clear, personal insights.',
    role: 'Product designer who reworked the whole app and the brand and got the product ready to raise a new round',
    scope:
      'Redesign of an app that had grown cluttered and chaotic, a rebrand to a friendlier and gentler look, the website and a Shopify store redesign',
    status: 'Live at www.kegg.tech',
    stats: [
      { n: '$6.5M', l: 'round raised', src: 'FemTech Insider, 2025' },
      { n: '4/5', l: 'user rating on Amazon', src: 'Amazon' },
      { n: '1,138', l: 'clinicians, OB/GYNs among them, share kegg without pay', src: 'FrontrowMD' },
      { n: '100,000+', l: 'couples used kegg to conceive', src: 'kegg.tech' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'A small device and an app that show the fertile window',
        p: [
          'kegg reads cervical fluid with a small device and turns each reading into a clear score in the app.',
        ],
      },
      {
        tag: 'Brand',
        h: 'Data and technology with a soft, feminine touch',
        p: [
          'The brand joins hard data and technology with warmth and gentleness: a drop and a circle, a confident serif and calm, warm colors. It’s time to change the status quo in women’s health.',
        ],
      },
      {
        tag: 'Brand',
        h: 'Women deserve better, so the brand is calm and warm',
        p: [
          'The claim sets the tone: real women of every age and skin tone, photographed in soft light on warm tan backdrops, and no cold clinical stock.',
        ],
      },
      {
        tag: 'App',
        h: 'One score answers the question of the day',
        p: [
          'Home opens with the fertility and cervical mucus score, the cycle day and the chance of getting pregnant, in dark and light mode. Tap the score and the day opens with every reading, event and note.',
        ],
      },
      {
        tag: 'App',
        h: 'Calendar and cycle view share one color code',
        p: [
          'Period, fertile window and ovulation look the same in the calendar and in the cycle chart, so switching views never means learning a new legend.',
        ],
      },
      {
        tag: 'App',
        h: 'Turn the phone and the cycle becomes a chart',
        p: [
          'In landscape the fertility score, temperature and every logged event line up day by day, and past cycles can be compared side by side.',
        ],
      },
      {
        tag: 'Web',
        h: 'The website sells the device in the same calm voice',
        p: [
          'I redesigned the site on the new brand: the device and the app up front, the science explained plainly, and real women telling their own story.',
        ],
      },
    ],
    extra: [
      ['kegg-brand-palette', 'kegg-brand-type'],
      'kegg-app-home',
      'kegg-app-add',
      'kegg-app-plus',
      ['kegg-brand-photo', 'kegg-brand-closing'],
    ],
  },

  dovera: {
    statement: 'Dôvera is Slovakia’s largest private health insurer, looking after 1.79 million people.',
    role: 'UX / UI designer',
    scope:
      'Thousands of screens in Dôvera’s online branch, where people handle their cases, moved into one new layout and design system',
    status:
      'Live in the [Dôvera online branch](https://www.dovera.sk/lekar/tema-elektronicke-sluzby/elektronicka-pobocka)',
    stats: [
      { n: '1.79M', l: 'people insured by Dôvera', src: 'ÚDZS, 2026' },
      { n: '1,000+', l: 'redesigned subpages' },
      { n: '2013', l: 'the year I started working with Dôvera, on many projects since' },
      {
        n: '57,000+',
        l: 'people switched to Dôvera in 2025, the year of its rebrand and 30th anniversary',
        src: 'Dôvera, 2025',
      },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'Slovakia’s largest private health insurer turned 30 with a new brand',
        p: [
          'For its 30th anniversary Dôvera moved to a new brand in mint and orange, and the online branch where people handle their cases had to follow.',
        ],
      },
      {
        tag: 'Product',
        h: 'Thousands of screens moved into one layout',
        p: [
          'Every screen now shares the same navigation, cards and style, so the new brand shows up everywhere at once and a new screen starts from parts that already exist.',
        ],
      },
      {
        tag: 'Product',
        h: 'Patient data and quality parameters in the same system',
        p: [
          'Patient detail and the overview of quality parameters are built from the same components, so doctors read numbers, charts and statuses the same way on every page.',
        ],
      },
    ],
  },

  csob: {
    statement:
      'The public website of the Czech Republic’s second-largest bank, built for everyone it serves: people, small businesses and corporations.',
    role: 'UX lead designer',
    scope:
      'UX and content for every section and vertical (consumer, SME, corporate), UI design, visual style and direction, and the base design system',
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
    statement:
      'DecisionRules is a business rules engine from Prague: business teams change pricing, scoring and risk rules in a spreadsheet-like editor, while engineers keep control of the architecture.',
    role: 'UX / UI designer',
    scope:
      'A full website redesign from scratch after the investment round, built for the move into the U.S. market',
    status: 'Live at www.decisionrules.io',
    stats: [
      { n: '+33%', l: 'better conversion after the redesign' },
      { n: '€1.6M', l: 'seed round behind the U.S. push', src: 'Tech.eu, 2025' },
      { n: '80+', l: 'enterprise clients', src: 'Tech.eu, 2025' },
      { n: '$1.7B', l: 'business rules software market', src: 'Fortune Business Insights, 2025' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'New funding and a new market called for a new site',
        p: [
          'DecisionRules raised a seed round and turned to the U.S. market, so they commissioned a full website redesign. The homepage now opens with one promise, automate decisions and accelerate growth, and the logos of the companies that already use it.',
        ],
      },
      {
        tag: 'Web',
        h: 'Developers get a page written for them',
        p: [
          'Why DecisionRules for developers and DevOps answers their questions first: a smaller dev backlog, a service that runs like any other microservice, support and zero infrastructure to manage.',
        ],
      },
      {
        tag: 'Web',
        h: 'Pricing that splits cloud from on-premise',
        p: [
          'Cloud, private managed cloud and on-premise each have their own plans, from Free to Premium, with the difference between them listed line by line.',
        ],
      },
      {
        tag: 'Web',
        h: 'Try it in Docker in three steps',
        p: [
          'Get ready, run the containers and get a license key, with the form for the key right next to the steps.',
        ],
      },
    ],
    extra: [['dr-on-premise', 'dr-sign-in'], 'dr-mobile-home', 'dr-mobile-developers', 'dr-mobile-pricing'],
  },

  malinna: {
    statement:
      'A family brand that joins natural cosmetics, food supplements and home care into one considered system, now on a new Shopify store.',
    role: 'UX/UI designer and Shopify developer',
    scope: 'A new e-shop, built from the ground up and migrated to Shopify',
    status: 'Live at www.malinna.com',
    stats: [
      { n: '+25%', l: 'more visitors to the website' },
      { n: '+12%', l: 'better customer conversion' },
      { n: '+26%', l: 'higher average order value' },
      { n: '−35%', l: 'lower yearly cost of running the e-shop' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'The brand had outgrown its store',
        p: [
          'MALINNA° started in 2016, when Dominika took over her father’s natural formulas. The family makes every product in its own zero-waste production hall in South Bohemia and sells across Slovakia and Czechia. It needed a store that matched its growth, so I designed a new one and moved it to Shopify.',
        ],
      },
      {
        tag: 'Web',
        h: 'The catalog follows what people shop for',
        p: [
          'Face and body, supplements, oral care, refills, household and children each have their own category, and every list can be filtered and sorted.',
        ],
      },
      {
        tag: 'Web',
        h: 'A product page that sells the whole routine',
        p: [
          'Name, rating, benefits and price sit next to the photo, Add to cart is one tap away, and Complete your routine offers the products that go with it.',
        ],
      },
    ],
    extra: [
      ['malinna-live-product-photos', 'malinna-live-reviews'],
      'malinna-mobile-home',
      'malinna-mobile-collection',
      'malinna-mobile-product',
    ],
  },

  finversum: {
    statement:
      'Finversum is an investment app with an AI assistant: it helps people set up their money, invest in ETFs and funds from €30 a month and keep their savings and pension in one place.',
    role: 'UX / UI designer',
    scope: 'A startup from the first idea and a blank page: brand, website and mobile app',
    status: 'Live under the new name Dalinora at www.dalinora.com',
    stats: [
      { n: '€30', l: 'a month is enough to start investing', src: 'dalinora.com, 2026' },
      { n: '24/7', l: 'AI assistant with no opening hours', src: 'dalinora.com, 2026' },
      { n: '€50,000', l: 'covered by the investor guarantee fund', src: 'dalinora.com, 2026' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'One place for every financial product an investor uses',
        p: [
          'Finversum is building an AI platform that connects financial products and services, with tools that adapt as an investor’s needs change.',
        ],
      },
      {
        tag: 'Brand',
        h: 'A brand, a website and an app with one look',
        p: [
          'I designed all three on one visual language: deep violet, one accent colour and plain type, so the numbers stay the loudest thing on screen.',
        ],
      },
      {
        tag: 'App',
        h: 'Money in, money out and where it went, each on one screen',
        p: [
          'Home shows the balance and the month’s spending against the budget, sending money is an amount and one button, and insights break the month down by category.',
        ],
      },
    ],
  },

  'scout-ai': {
    statement: 'A scouting app that puts a football player’s stats, behavior and market value on one screen.',
    role: 'UX / UI designer',
    scope: 'The whole app, from the first idea and a blank page all the way to real production',
    stats: [
      { n: '$9.63B', l: 'spent on international transfers in a year', src: 'FIFA, 2023' },
      { n: '3,279', l: 'transfers with a fee', src: 'FIFA, 2023' },
      { n: '20+', l: 'local clubs used Scout AI' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'One app from the coach’s request to the signing',
        p: [
          'Scouting data lived in too many places. Scout AI brings a player’s stats, behavior off the pitch and personal details into one place, so a club can see who fits and what they would cost. Coaches can also build a squad, swap players and see the cost straight away.',
        ],
      },
      {
        tag: 'Web',
        h: 'The day starts with what needs a decision',
        p: [
          'Overview counts down to the transfer window and shows every active scouting process with its candidates. AI picks are matched to those processes, and a watchlist flags contract, injury and report changes.',
        ],
      },
      {
        tag: 'Web',
        h: 'Filter the league, then compare the best fits',
        p: [
          'The players table filters by age, position, value and league and shows how well each player matches the open process. Pick up to three and compare them side by side: season numbers, attributes, contract and market value, with an AI verdict on who fits best.',
        ],
      },
      {
        tag: 'Web',
        h: 'One profile answers whether a player fits',
        p: [
          'Rating, value, salary and contract sit at the top. Below them, fit to profile shows the player against the coach’s requirements, next to form from the last ten matches and an AI summary of strengths and what to watch.',
        ],
      },
      {
        tag: 'Web',
        h: 'From the pitch to a report the coach can act on',
        p: [
          'The coach picks the formation and the position, sets the requirements, and candidates are ranked by how well they match. The process ends with a scouting report: summary, strengths and risks, matches watched and a clear recommendation, exported as a PDF.',
        ],
      },
      {
        tag: 'App',
        h: 'Scouting goes on at the stadium and on the road',
        p: [
          'On the phone, the same profile, fit score and shortlist fit one screen each. A scout can check a player between matches and add him to the process before the coach asks.',
        ],
      },
    ],
    extra: [
      ['sa-compare-strikers', 'sa-scouting-report'],
      'sa-app-overview',
      'sa-app-profile',
      'sa-app-players',
    ],
  },

  ruepoint: {
    statement:
      'Ruepoint is a media intelligence company from Dublin: it tracks coverage across print, radio, TV, online and social, and helps organizations make data-based decisions about their media and PR.',
    role: 'Product designer',
    scope: 'The whole tool, built as a web app: UX and UI design',
    status: 'Live at www.ruepoint.com',
    stats: [
      { n: '450+', l: 'clients', src: 'Muck Rack, 2025' },
      { n: '$5.5B', l: 'media monitoring market', src: 'Grand View Research, 2024' },
      { n: '2025', l: 'acquired by Muck Rack' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'Several outside tools, replaced by one in-house system',
        p: [
          'Ruepoint, a Dublin media intelligence company, helps organizations make data-based decisions about their media and PR. I joined as the designer of the system that replaced the outside tools.',
        ],
      },
      {
        tag: 'Web',
        h: 'Every mention in one feed, with the numbers on top',
        p: [
          'Each monitoring profile opens with total results, the trend against the previous week, sentiment and the mix of print, radio, TV, online and social. Every item shows its source, reach and sentiment, with the matched keywords highlighted.',
        ],
      },
      {
        tag: 'Web',
        h: 'Lumina answers questions about the coverage',
        p: [
          'Select articles and ask Lumina, the built-in AI assistant, for a summary or an answer, with links back to the sources. The reading pane keeps the article next to the feed, so analysts never lose their place.',
        ],
      },
      {
        tag: 'Web',
        h: 'Trends show up before anyone writes the report',
        p: [
          'Analyse shows volume, reach, sentiment by day and the top sources for any profile and period, and reports turn a profile into a weekly PDF.',
        ],
      },
      {
        tag: 'App',
        h: 'The morning check happens on the phone',
        p: [
          'The feed, a single article with its Lumina summary and a question to Lumina each fit one screen, so a PR team can see what changed before they reach their desk.',
        ],
      },
    ],
    extra: [['rp-reading-pane', 'rp-filters'], 'rp-app-feed', 'rp-app-article', 'rp-app-lumina'],
  },

  gamee: {
    statement:
      'GAMEE brings 120 million gamers together through play: casual games, a leading Telegram mini app and a layer of digital ownership on top.',
    role: 'UX / UI designer',
    scope: 'Telegram game design and a new rebrand',
    stats: [
      { n: '120M', l: 'registered users', src: 'gamee.com, 2026' },
      { n: '10B', l: 'gameplays served across platforms', src: 'gamee.com, 2026' },
      { n: '60+', l: 'proprietary games in the Telegram mini app', src: 'gamee.com, 2026' },
      { n: '6.5M+', l: 'wallets connected', src: 'gamee.com, 2026' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'Gamee’s games, moved into Telegram',
        p: [
          'GAMEE has built casual mobile games since 2015 and is co-owned by Animoca Brands. Its Telegram mini app runs on short, skill-based games with a strong social feel. I designed how the games work inside Telegram: a game opens from a chat or a channel, and every screen keeps the Telegram header, so players never feel they left the conversation.',
        ],
      },
      {
        tag: 'App',
        h: 'Every game starts as a challenge to a friend',
        p: [
          'Before a round, the player sees who to beat and what the win is worth. Send game shares it into any chat, and the friend lands straight in the same challenge.',
        ],
      },
      {
        tag: 'App',
        h: 'The game takes the whole screen, the reward comes right after',
        p: [
          'Once the round starts, only the score and a pause button stay on top. The result shows your place among friends and the tickets you won, with Double tickets as the main action and Claim one tap away.',
        ],
      },
      {
        tag: 'App',
        h: 'Leaderboards and a prize wheel bring players back',
        p: [
          'Players compete with the members of the channel they came from, so the ranking is always people they know. Spins are earned by playing, and the wheel pays out tickets and real prize money.',
        ],
      },
      {
        tag: 'Web',
        h: 'One home for games, tournaments and weekly draws',
        p: [
          'The web app opens on the current tournament and a library of games by category, with tickets and cash in the top bar. Each weekly draw shows the prize pool, the time left and how many tickets you still need to enter.',
        ],
      },
    ],
    extra: ['gamee-collage-devices'],
  },

  'helmut-newton': {
    statement:
      'Helmut Newton was one of the most famous photographers of the 20th century: his bold black-and-white fashion and portrait work for Vogue made him a household name around the world.',
    role: 'Designer',
    scope: 'Branding and design for a major Helmut Newton exhibition at Museum Kampa in Prague',
    status: 'Helmut Newton in Dialogue, 29 June to 28 October 2019',
    sections: [],
  },

  toptal: {
    statement:
      'Toptal is an exclusive network of the top 3% of freelance software developers, designers, finance experts, and product and project managers.',
    role: 'In-house UX / UI designer',
    scope:
      'Subpages and landing pages for internal use and sales, and the whole new Designers vertical, at a time when Toptal offered only developers',
    stats: [
      { n: 'Top 3%', l: 'of applicants get in', src: 'toptal.com' },
      { n: '35,000+', l: 'clients served', src: 'toptal.com' },
      { n: '140+', l: 'countries', src: 'toptal.com' },
    ],
    sections: [],
  },

  emclient: {
    statement:
      'eM Client is a Czech email, calendar and contacts app for Windows, macOS, Android and iOS, built as a better replacement for Outlook and Thunderbird.',
    role: 'UX / UI designer',
    scope: 'Desktop app, including the native Windows app, and mobile app',
    status: 'Live at www.emclient.com',
    stats: [
      { n: '4M+', l: 'users', src: 'emclient.com, 2026' },
      { n: '100,000+', l: 'companies', src: 'emclient.com, 2026' },
      { n: '4', l: 'platforms: Windows, macOS, Android, iOS', src: 'emclient.com, 2026' },
      { n: '8', l: 'AI features in eM Client 11', src: 'emclient.com, 2026' },
    ],
    sections: [
      {
        tag: 'Context',
        h: 'One app instead of five',
        p: [
          'eM Client runs on Windows, macOS, Android and iOS and works with Gmail, Exchange and Outlook, with PGP encryption built in. Mail, calendar, tasks, contacts and chat share one window.',
        ],
      },
      {
        tag: 'Product',
        h: 'The calendar shows the whole week at a glance',
        p: [
          'Events sit in a week grid colored by calendar, with a month view and the list of calendars on the side.',
        ],
      },
      {
        tag: 'Product',
        h: 'Contacts as cards, not rows',
        p: [
          'Every contact is a card with a photo, email and phone, so the right person is easy to find at a glance.',
        ],
      },
      {
        tag: 'Product',
        h: 'Tasks grouped by when they are due',
        p: [
          'Today, this week and next week each have their own group, with dates, the calendar and progress on every line.',
        ],
      },
    ],
  },

  ksc: {
    statement:
      'Košice International Airport is Slovakia’s second-largest airport and the gateway to the east of the country.',
    role: 'Brand designer',
    scope: 'Brand identity, logo system, applications',
    status: 'In use since 2012',
    stats: [
      { n: '827,798', l: 'passengers in 2025', src: 'Letisko Košice, 2026' },
      { n: '+12.5%', l: 'passengers in 2025 against 2024', src: 'Letisko Košice, 2026' },
      { n: '3', l: 'record years in a row', src: 'Letisko Košice, 2026' },
      {
        n: '+32%',
        l: 'more passengers in the first nine months of 2026 than a year earlier',
        src: 'Letisko Košice, 2026',
      },
    ],
    sections: [],
  },
};
