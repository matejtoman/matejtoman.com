# matejtoman.com

The portfolio of Matej Toman, senior product designer. Designed in Figma, built and shipped with Astro and Claude Code.

**Live: [www.matejtoman.com](https://www.matejtoman.com)**

![Homepage of matejtoman.com](public/og.jpg)

## What's in it

One scrolling homepage with a grid of projects that open in place, plus 16 case study pages at `/work/<slug>`. Static HTML, a few small scripts, no UI framework. Dependencies are Astro and two fonts.

## Details worth a look

- **Media pipeline.** Every image is served as AVIF and WebP in several widths, up to 2x sources when a sharper original exists. Videos get a 1200 px copy for grid tiles and phones and load only when they come on screen. See `scripts/images.mjs`, `scripts/videos.sh` and `src/scripts/media.ts`.
- **Videos that don't compete.** Each video plays in rounds with random pauses, so several on screen never move in sync (`src/data/cycle.ts`).
- **Instant case pages.** While you read, the site quietly caches the case pages and hero videos you're most likely to open next. It stays off on slow connections, with Save-Data or with reduced motion (`src/scripts/warm.ts`).
- **Accessibility.** Autoplaying video has a Pause button (WCAG 2.2.2), reduced motion shows posters instead, focus is always visible, and headings wrap without orphans.
- **Security headers.** Strict Content Security Policy with no inline scripts, HSTS, frame and referrer policies (`vercel.json`). Inline JSON is escaped (`src/lib/safe-json.ts`).
- **SEO.** Sitemap, robots, Open Graph, JSON-LD, and 301 redirects from every old Squarespace URL.

## Run it

Needs Node 22.23 or newer.

```sh
npm install
npm run dev           # http://localhost:4321
npm run build         # static site in dist/
npm run format        # Prettier for .ts, .astro, .css and .mjs
```

After adding media to `public/img` or `public/vid`, run `npm run images` or `npm run videos` (needs ffmpeg) to make the responsive copies. They're committed, because some sharper originals live outside this repo.

## Where things live

| Path                          | What                                                        |
| ----------------------------- | ----------------------------------------------------------- |
| `src/data/projects.ts`        | Projects, case list, About table, links                     |
| `src/data/stories.ts`         | Case study text: context, scope, stats with sources         |
| `src/pages/index.astro`       | Homepage: intro sentence, grid, client logos, project sheet |
| `src/pages/work/[slug].astro` | Case study template                                         |
| `src/scripts/`                | Video playback and background warm-up                       |
| `src/styles/site.css`         | Design tokens and all styles                                |
| `public/img`, `public/vid`    | Media; `w/` holds the generated responsive copies           |
| `vercel.json`                 | Redirects and security headers                              |

## License

All rights reserved. The code is public to read, not to reuse. See [LICENSE](LICENSE).
