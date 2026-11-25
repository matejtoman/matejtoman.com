/* Case study copy for every project. Written from Matej's own project texts (old site, project folders).
   Anything not in those sources is marked [NEED: ...] and renders as a visible placeholder.
   Rules: copywriting-en + web-copy-en (US spelling, no em dash, headings make a claim, no invented numbers). */

export type Story = {
  statement: string; // H1, one claim
  role: string;
  scope: string;
  team?: string;
  status?: string;
  sections: { h: string; p: string[] }[];
  extra?: string[]; // more gallery images beyond the project's media list
};

export const stories: Record<string, Story> = {
  haven: {
    statement: 'Cyber insurance that feels calm: a web and mobile app that shows you’re covered and turns every leak into three clear steps.',
    role: 'Product designer: brand, web app and mobile app',
    scope: 'Brand identity, web dashboard, iOS and Android app, onboarding, leak resolution, claims',
    status: 'Client work under NDA, shown under a new name and brand',
    sections: [
      { h: 'People want to be covered, not to run security tools',
        p: ['Haven is consumer cyber insurance for the US. It watches your email addresses and passwords, identity documents, health and financial data on the dark web, and it covers up to $1,000,000 in identity theft costs, plus online fraud and cyber extortion.',
            'Its customers don’t want another security dashboard to manage. So every screen answers two questions before anything else: am I covered, and has anything leaked?'] },
      { h: 'A new brand built on one calm shape',
        p: ['The brand is a calm blue, a quiet neo-grotesk typeface and one shape: the arch from the logo, a doorway into a safe place. The arch frames the photography, carries the status on Home and replaces the glass and glow effects of the first direction.',
            'Photography shows real people at home in daylight, so the product feels like protection rather than surveillance. Alert red appears only when there is something to do.'] },
      { h: 'The first screen answers both questions at once',
        p: ['Home opens with one status card: you’re covered, what Haven watches and when it last checked. Right next to it sits the one thing that needs you, with its progress, instead of a list of everything that ever happened.',
            'Below are the categories Haven watches, the cover and the browser protection, each with a plain status. Adding more to watch is always one click away, because more monitored data means earlier alerts.'] },
      { h: 'Every leak opens as three short steps',
        p: ['A leak is not a scary list of exposed data. It opens as a checklist: change the password, change it where you reused it, turn on two-step verification. Haven knows which other watched accounts share the password and names them.',
            'Exposed data stays masked until you reveal it, every step explains why it matters, and a leak that isn’t yours can be hidden in one tap. When you are done, the leak is marked as reviewed and Haven keeps watching.'] },
      { h: 'Onboarding shows a real result in the first minute',
        p: ['Sign-up and payment happen on the web: account, personal details, address for eligibility, a compliance check and payment. Right after that, Haven runs a live dark web scan on the email you signed up with.',
            'Instead of an empty dashboard, a new customer sees what was found and a way to fix it, and is invited to add identity documents and financial data while the value is obvious.'] },
      { h: 'A claim you can follow from submitted to payout',
        p: ['Haven Protect shows the policy as a card: who is covered, until when and for how much. Make a claim is the primary action on the page, and the claim form keeps the insurance partner’s fields and order, restyled in Haven’s design.',
            'Once a claim is sent, its status is visible step by step, from documents received to the decision. Short guides cover the first hours after an identity theft, a scam or a threat.'] },
      { h: 'Built for the moment something happens',
        p: ['The mobile app is not a smaller dashboard. It starts with the push notification about a new leak, opens straight into the steps to fix it and shows the status of a claim, with a tab bar for Home, Alerts, Protect and Family.',
            'The web dashboard and the app share one set of components and tokens, so a status pill, a progress bar or a card means the same thing everywhere.'] },
    ],
    extra: ['haven-collage-overview', 'haven-brand-palette', 'haven-brand-arch', 'haven-app-lock', 'haven-app-home', 'haven-app-leak'],
  },


  filevine: {
    statement: 'A modular website for a legal AI platform, built from 30+ sections that teams can assemble without a designer.',
    role: 'Product designer, website and design system',
    scope: 'Web design, design system, light and dark, desktop and mobile',
    team: '[NEED: who you worked with: marketing, dev agency, in-house devs]',
    status: '[NEED: live URL]',
    sections: [
      { h: 'Thousands of law firms run their cases on Filevine',
        p: ['Filevine is a legal work platform for cases, documents and deadlines. With LOIS, its Legal Operating Intelligence System, it brings AI into the everyday work of legal teams.',
            'The website had to explain a new AI product to lawyers and keep up with a marketing team that ships pages every week. [NEED: what was wrong with the old site, in one line]'] },
      { h: 'A library of sections instead of one-off pages',
        p: ['I designed more than 30 sections, each in light and dark variants and in desktop and mobile layouts. They share one set of foundations for color, type, spacing and components.',
            'Every page on the site is assembled from these modules, so a new landing page is a matter of picking sections and writing copy.'] },
      { h: 'Marketing launches pages without waiting for design',
        p: ['The team builds new pages from the library and the brand stays consistent across all of them. [NEED: pages built so far, or time to launch a page before and after]'] },
    ],
    extra: ['filevine-module-02', 'filevine-module-04', 'filevine-module-06', 'filevine-module-10'],
  },

  sciforium: {
    statement: 'A developer console for running open AI models: pick one, call it through one API, or deploy it on your own GPUs.',
    role: 'Designer: product, brand and website',
    scope: 'Developer console, brand identity, marketing website, design system',
    team: '[NEED: founders and engineers you worked with]',
    status: '[NEED: live, or launch date]',
    sections: [
      { h: 'Every way to run a model, in one console',
        p: ['Sciforium is an AI infrastructure company from San Francisco, backed by AMD and SignalFire. It runs open models on its own AMD Instinct GPUs and gives developers one OpenAI-compatible API to call them.',
            'The console brings it all into one place: serverless models paid per token, the Decisions API with Sciforium’s own Solon model, On-Demand and dedicated GPUs, and training for drafters and decision models. Every model page puts the price and working code side by side.'] },
      { h: 'The price is clear before you deploy',
        p: ['Reserving GPUs is the most expensive step in the console, so On-Demand is a three-step configurator with a summary that updates as you choose: model, deployment shape, duration and replicas, then GPU-hours, rate and the total.',
            'Each shape lists its quantization, context length and GPUs per replica, so an engineer can compare options without opening the docs.'] },
      { h: 'One design system for the console, the brand and the website',
        p: ['I designed the console together with the brand and the marketing website. All three share the same type, color and components, so moving from the website into the console feels like one product.',
            'Inside the console the brand stays quiet: warm neutrals, Bitter for headings, a mono face for numbers and code, and the magenta accent only where it means something, like Sciforium’s own models or a probability.'] },
      { h: 'Results',
        p: ['[NEED: one result: launch date, signups, time to first API call, or what the founders said]'] },
    ],
  },

  kegg: {
    statement: 'A connected fertility device and app that turns daily readings into clear, personal insights.',
    role: 'Product designer, led the rebrand',
    scope: 'App UX and UI, brand, website, investor materials',
    team: '[NEED: team size and who you reported to]',
    status: '[NEED: live in App Store / Google Play]',
    sections: [
      { h: 'Kegg makes fertility tracking clear enough to act on',
        p: ['kegg Tech builds a connected device and app that give women clear, personal insights about their fertility and health.',
            'I joined as a product designer during a key growth stage.'] },
      { h: 'One rebrand across the app, the website and the pitch',
        p: ['I led the full rebrand: the app, the website and the brand materials, so the product feels modern and trustworthy everywhere a user or an investor meets it.',
            'I also worked on investor communications, turning the product story into material for the next funding round.'] },
      { h: 'The new identity helped close the next round',
        p: ['The rebrand and the investor materials supported funding for further product development and expansion. [NEED: round size or investor names, if public]'] },
    ],
    extra: ['kegg-page-01', 'kegg-page-02', 'kegg-page-03'],
  },

  dovera: {
    statement: 'Thousands of health insurance screens moved into one new design system for Dôvera’s 30th anniversary.',
    role: 'UX and UI designer, with Dôvera’s internal UX team',
    scope: 'Portals for patients, doctors, suppliers and the healthcare network',
    status: 'Live. Under NDA, few visuals can be shown.',
    sections: [
      { h: 'Dôvera’s biggest rebrand in 30 years',
        p: ['Dôvera is a Slovak health insurance company. For its 30th anniversary it went through the biggest rebrand and redesign in its history, including every online portal: for patients, doctors, suppliers and the wider healthcare network.'] },
      { h: 'Thousands of screens, one layout and one design system',
        p: ['I worked closely with Dôvera’s internal UX team to move thousands of screens into a new layout and design system. It was the most demanding project I have worked on.',
            '[NEED: one concrete example: a flow you redesigned, or how the system was rolled out]'] },
      { h: 'Twelve years of work with one client',
        p: ['I have worked with Dôvera since 2013. I helped turn their old website into a user-focused platform that is still in use, and worked on their first mobile app and the online health insurance card.'] },
    ],
  },

  csob: {
    statement: 'UX and the UI concept for the public website of one of the largest banks in the Czech Republic.',
    role: 'UX and UI concept, in the redesign team',
    scope: 'Public website: visual direction, component system, UX',
    status: 'Launches in 2027. Under NDA until then, visuals are blurred.',
    sections: [
      { h: 'A new public website for a top-3 Czech bank',
        p: ['ČSOB is one of the largest banks in the Czech Republic. I was part of the team that redesigned its public website.'] },
      { h: 'The visual direction and components the whole site is built on',
        p: ['My role covered the UX and the UI concept: the overall visual direction, the component system and the style every page of the new site uses.',
            '[NEED: what you can say publicly about the process or scale, e.g. number of page types]'] },
    ],
  },

  'decision-rules': {
    statement: 'A new website for an AI decision-automation platform moving into the U.S. market.',
    role: 'UX and UI designer',
    scope: 'Full website redesign: structure, visual style, UX',
    status: '[NEED: live URL]',
    sections: [
      { h: 'New funding and a new market called for a new site',
        p: ['DecisionRules had just raised investment and decided to focus on the U.S. market, so they commissioned a full website redesign.'] },
      { h: 'Every major section rebuilt for a technical U.S. buyer',
        p: ['I reworked the visual style, the structure and the user experience of every major section, so the site presents DecisionRules as an AI-powered decision-automation platform.',
            '[NEED: one detail: a page or flow that changed most, or who you worked with]'] },
    ],
  },

  malinna: {
    statement: 'A redesigned Shopify store for a leading organic cosmetics brand in Czechia and Slovakia.',
    role: 'UX and UI designer, Shopify build',
    scope: 'E-commerce UX, visual style, branding, Shopify store',
    status: '[NEED: live URL]',
    sections: [
      { h: 'The brand had outgrown its store',
        p: ['MALINNA° is a leading organic cosmetics brand in the Czech and Slovak markets. It needed an online store that matched its growth and its premium, eco-friendly image.'] },
      { h: 'Layout, shopping journey and look, redesigned and built on Shopify',
        p: ['I redesigned the whole store, from layout and the path to checkout to the visual style and branding, and built it on Shopify.',
            '[NEED: one result: conversion, average order value, or what the client said]'] },
    ],
  },

  finversum: {
    statement: 'Brand, website and app for an AI platform that connects financial products in one place.',
    role: 'UX and UI designer',
    scope: 'Brand, website, mobile app',
    sections: [
      { h: 'One place for every financial product an investor uses',
        p: ['Finversum is building an AI-driven platform that connects financial products and services in one place, with tools that adapt as an investor’s needs change.'] },
      { h: 'A brand, a website and an app with one look',
        p: ['I designed the brand, the website and the app, tied together by one visual language.',
            '[NEED: stage of the company and what happened next: launch, users, funding]'] },
    ],
  },

  'scout-ai': {
    statement: 'A scouting app that puts a football player’s stats, behavior and market value on one screen.',
    role: 'UX and UI designer',
    scope: 'Product design',
    sections: [
      { h: 'Scouting data lived in too many places',
        p: ['Scout AI brings a player’s stats, behavior off the pitch and personal details into one place, to help measure their market value.'] },
      { h: 'Build a team and see what it would cost',
        p: ['Coaches can build a squad, swap players in and out and see straight away what the team would cost. Scouting and planning transfers take less time.',
            '[NEED: who used it: clubs, agencies, number of users]'] },
    ],
  },

  ruepoint: {
    statement: 'An in-house media intelligence system that replaced several outside tools.',
    role: 'Product designer of the system',
    scope: 'Product design, data and dashboards',
    sections: [
      { h: 'Several outside tools, replaced by one in-house system',
        p: ['Ruepoint helps organizations make data-based decisions about their media and PR. It decided to replace several outside tools with its own media intelligence system.'] },
      { h: 'I designed how the system works and how people use it',
        p: ['I joined as the system’s designer and shaped how it works and how people use it.',
            '[NEED: which tools it replaced, and what changed for the analysts]'] },
    ],
  },

  gamee: {
    statement: 'Skill-based mobile games with a social layer, played by 1.5 million people a month.',
    role: 'UX and UI designer',
    scope: 'Mobile app, games on Telegram',
    sections: [
      { h: 'Fast games, friends and rewards in one app',
        p: ['Gamee is a mobile gaming platform with fast, skill-based games. Players challenge friends, join competitions and earn rewards. It has more than 1.5 million monthly players and is working to bring 100 million gamers into Web3.'] },
      { h: 'Gamee’s games, moved into Telegram',
        p: ['I worked on the UX and UI of the app and on bringing Gamee’s games to Telegram.',
            '[NEED: what you designed exactly and one result]'] },
    ],
  },

  'helmut-newton': {
    statement: 'Branding and design for a major Helmut Newton exhibition at Museum Kampa in Prague.',
    role: 'Designer',
    scope: 'Exhibition branding and design',
    sections: [
      { h: 'An identity for one of the photographer’s major exhibitions',
        p: ['I designed the branding for Museum Kampa’s exhibition of Helmut Newton’s work. [NEED: what you made: posters, catalogue, signage, and the year it ran]'] },
    ],
  },

  toptal: {
    statement: 'Several years on the core product team of Toptal’s talent platform.',
    role: 'UX and UI designer, in-house',
    scope: 'Product design, in-house',
    sections: [
      { h: 'A network that accepts the top 3% of applicants',
        p: ['Toptal connects companies with vetted freelance developers, designers and finance experts. Only the top 3% of applicants are accepted.'] },
      { h: 'Designing the platform that matches talent with clients',
        p: ['For several years I was part of the core team that built Toptal’s HR platform.',
            '[NEED: years, which parts of the product you owned, and one result]'] },
    ],
  },

  emclient: {
    statement: 'Email, calendar, tasks, contacts and notes in one desktop and mobile app.',
    role: 'UX and UI designer',
    scope: 'Desktop and mobile app',
    sections: [
      { h: 'One app instead of five',
        p: ['eM Client is an email client for Windows, macOS, Android and iOS that combines email, calendar, tasks, contacts and notes. It works with Gmail, Exchange and Outlook and supports PGP encryption.'] },
      { h: 'What I designed',
        p: ['[NEED: what you designed for eM Client and when]'] },
    ],
  },

  ksc: {
    statement: 'A brand identity for Košice International Airport, in use for more than ten years.',
    role: 'Brand designer, winning concept',
    scope: 'Brand identity, logo system, applications',
    status: 'In use since 2012',
    sections: [
      { h: 'A full brand refresh, and my concept was chosen',
        p: ['Košice International Airport wanted a full brand refresh and invited concepts. Mine was chosen. [NEED: was it a competition, how many entries]'] },
      { h: 'An identity that has lasted more than a decade',
        p: ['Together with the airport we built the new visual identity, from the logo versions to the travel kit. It has been in use since 2012.'] },
    ],
  },
};
