/* Background warm-up: while the visitor reads, quietly download the case study pages and their hero
   videos into the browser cache, one file at a time, so clicking a reference opens it instantly.
   Order: what the visitor points at first, then the given order (next case, featured cases, grid).
   Skipped with Save-Data, a slow connection or reduced motion; capped per visit. */
import { projects, cases, columns, hidden } from '../data/projects';

const conn = (navigator as any).connection;
const slow = !!conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType ?? ''));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = innerWidth >= 900;
let budget = (wide ? 60 : 12) * 1e6; // bytes per page view

const hero = (slug: string) => cases.find((c) => c.slug === slug)?.hero ?? projects[slug]?.media[0];
const videoUrl = (k: string) => (wide ? `/vid/${k}` : `/vid/w/${k.replace(/\.(mp4|webm)$/i, '')}-1200.mp4`);

const done = new Set<string>();
const queue: string[] = [];
let busy = false;

async function grab(url: string) {
  if (done.has(url) || budget <= 0) return;
  done.add(url);
  try {
    const r = await fetch(url, { priority: 'low' } as RequestInit);
    const b = await r.blob(); // read it through so the whole file lands in the cache
    budget -= b.size;
  } catch {}
}

async function run() {
  if (busy) return;
  busy = true;
  while (queue.length && budget > 0) {
    const slug = queue.shift()!;
    const page = `/work/${slug}`;
    if (!done.has(page)) {
      const l = document.createElement('link');
      l.rel = 'prefetch';
      l.href = page;
      document.head.append(l);
      done.add(page);
    }
    const k = hero(slug);
    if (k && /\.(mp4|webm)$/i.test(k)) await grab(videoUrl(k));
    await new Promise((r) =>
      'requestIdleCallback' in window
        ? (window as any).requestIdleCallback(r, { timeout: 2000 })
        : setTimeout(r, 300),
    );
  }
  busy = false;
}

/** Put a slug at the front of the queue (hover, focus) and keep going. */
export function warmFirst(slug: string) {
  if (slow || reduce || done.has(`/work/${slug}`)) return;
  queue.unshift(slug);
  run();
}

/** Start warming after the page has loaded and settled. `first` goes ahead of everything else. */
export function warmUp(first: string[] = []) {
  if (slow || reduce) return;
  const all = [...first, ...cases.map((c) => c.slug), ...columns.flat()].filter(
    (s, i, a) => s && a.indexOf(s) === i && !hidden.includes(s),
  );
  const start = () =>
    setTimeout(() => {
      queue.push(...all.filter((s) => !queue.includes(s)));
      run();
    }, 2500);
  document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
  // pointing at a tile or a case link moves it to the front
  document.addEventListener(
    'pointerover',
    (e) => {
      const a = (e.target as Element).closest?.('a[href^="/work/"]') as HTMLAnchorElement | null;
      if (a) warmFirst(a.getAttribute('href')!.split('/').pop()!);
    },
    { passive: true },
  );
}
