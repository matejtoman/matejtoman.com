/* Video behaviour for media slots.
   Tiles and previews play only while hovered. Sheet and case videos autoplay in view
   and carry a Pause / Play button (WCAG 2.2.2). Reduced motion: poster, Play on demand. */
export const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER = matchMedia('(hover: hover)').matches;

import { CYCLE, FIRST_WAIT, ROUND_GAP, QUICK_START, QUICK_WAIT } from '../data/cycle';
const rand = ([a, b]: [number, number]) => a + Math.random() * (b - a);
export { CYCLE };

export const isVid = (k: string) => /\.(mp4|webm)$/i.test(k);
export const poster = (k: string) => `/img/${k.replace(/\.(mp4|webm)$/i, '')}.jpg`;

import SIZES from '../data/img-sizes.json';
export const srcset = (k: string, fmt = 'webp') => {
  const b = k.replace(/\.(mp4|webm)$/i, '');
  return ((SIZES as Record<string, number[]>)[b] ?? [400, 800, 1200, 1600])
    .map((w) => `/img/w/${b}-${w}.${fmt} ${w}w`)
    .join(', ');
};

export function mediaHTML(k: string, { cls = '', lazy = true, controls = false, sizes = '100vw' } = {}) {
  if (!isVid(k))
    return `<picture><source type="image/avif" srcset="${srcset(k, 'avif')}" sizes="${sizes}"><img class="${cls}" src="${poster(k)}" srcset="${srcset(k)}" sizes="${sizes}" alt=""${lazy ? ' loading="lazy"' : ''}></picture>`;
  const b = k.replace(/\.(mp4|webm)$/i, '');
  const v = `<video data-src="/vid/${k}" data-small="/vid/w/${b}-1200.mp4" poster="/img/w/${b}-${controls ? 1600 : 1200}.webp" muted${CYCLE.has(k) ? ' data-cycle' : ' loop'} playsinline preload="none"${controls ? '' : ` class="${cls}"`}></video>`;
  return controls
    ? `<span class="vwrap ${cls}">${v}<button class="vbtn" type="button">Pause</button></span>`
    : v;
}

export function playV(v: HTMLVideoElement) {
  if (!v.getAttribute('src') && v.dataset.src) {
    // small copy for grid tiles and narrow screens
    const useSmall = v.dataset.small && (!v.closest('.vwrap') || innerWidth < 900);
    v.src = useSmall ? v.dataset.small! : v.dataset.src;
  }
  v.play()?.catch(() => {});
}

/* Rounds: schedule the next play only while the video is on screen and motion is allowed.
   Each video waits its own random time, so videos never start together. */
const timers = new WeakMap<HTMLVideoElement, number>();
function stopCycle(v: HTMLVideoElement) {
  clearTimeout(timers.get(v));
  timers.delete(v);
  v.pause();
}
function startCycle(v: HTMLVideoElement) {
  if (timers.has(v) || !v.paused) return;
  const quick = QUICK_START.has((v.dataset.src ?? '').split('/').pop() ?? '');
  const wait = rand(v.dataset.played ? ROUND_GAP : quick ? QUICK_WAIT : FIRST_WAIT);
  timers.set(
    v,
    window.setTimeout(() => {
      timers.delete(v);
      if (v.dataset.vis === '1') {
        v.dataset.played = '1';
        playV(v);
      }
    }, wait),
  );
}
function wireCycle(v: HTMLVideoElement) {
  if (v.dataset.cwired) return;
  v.dataset.cwired = '1';
  v.addEventListener('ended', () => {
    v.currentTime = 0; // back to the first frame
    if (v.dataset.vis === '1' && !motionOff && v.dataset.user !== 'paused') startCycle(v);
  });
}
function inView(v: HTMLVideoElement, on: boolean, want: boolean) {
  v.dataset.vis = on ? '1' : '';
  if (v.hasAttribute('data-cycle')) {
    wireCycle(v);
    if (on && want) startCycle(v);
    else stopCycle(v);
    return;
  }
  if (on && want) playV(v);
  else v.pause();
}

function syncBtn(w: Element) {
  const v = w.querySelector('video')!,
    b = w.querySelector('.vbtn')!;
  b.textContent = v.paused ? 'Play' : 'Pause';
  b.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
}

/* Global motion switch: off with reduced motion, Save-Data, or after the visitor paused it. */
let motionOff =
  REDUCE ||
  !!(navigator as any).connection?.saveData ||
  (() => {
    try {
      return localStorage.getItem('motion') === 'off';
    } catch {
      return false;
    }
  })();
export const motionIsOff = () => motionOff;
/* .still on <html> stops CSS loops too (the caret) */
if (motionOff) document.documentElement.classList.add('still');

export const vio = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      const want = v.dataset.user === 'play' || (!motionOff && v.dataset.user !== 'paused');
      inView(v, e.isIntersecting, want);
    }),
  { threshold: 0.25 },
);

export function wireVideos(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.vwrap').forEach((w) => {
    if (w.dataset.wired) return;
    w.dataset.wired = '1';
    const v = w.querySelector('video')!,
      b = w.querySelector('.vbtn')!;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (v.paused) {
        v.dataset.user = 'play';
        clearTimeout(timers.get(v));
        timers.delete(v);
        playV(v);
      } else {
        v.dataset.user = 'paused';
        stopCycle(v);
      }
    });
    v.addEventListener('play', () => syncBtn(w));
    v.addEventListener('pause', () => syncBtn(w));
    syncBtn(w);
    vio.observe(v);
  });
}

/* Tiles: play while at least a quarter is on screen, pause when it leaves. */
const tio = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      inView(v, e.isIntersecting, !motionOff);
    }),
  { threshold: 0.25 },
);
/* Start after the page has loaded, so video decoding never competes with the first paint. */
const afterLoad = new Promise<void>((r) =>
  document.readyState === 'complete' ? r() : addEventListener('load', () => r(), { once: true }),
).then(() => new Promise<void>((r) => setTimeout(r, 600)));
export function autoplayInView(el: HTMLElement) {
  const v = el.querySelector('video');
  if (v) afterLoad.then(() => tio.observe(v));
}

export function setMotion(off: boolean) {
  motionOff = off;
  document.documentElement.classList.toggle('still', off);
  try {
    localStorage.setItem('motion', off ? 'off' : 'on');
  } catch {}
  document.querySelectorAll('video').forEach((v) => {
    if (off) stopCycle(v);
  });
  if (!off) {
    // re-check what is on screen
    document.querySelectorAll<HTMLVideoElement>('.tile video').forEach((v) => {
      tio.unobserve(v);
      tio.observe(v);
    });
    document.querySelectorAll<HTMLVideoElement>('.vwrap video').forEach((v) => {
      vio.unobserve(v);
      vio.observe(v);
    });
  }
}

export function hoverVideo(el: HTMLElement) {
  if (REDUCE || !HOVER) return;
  const v = el.querySelector('video');
  if (!v) return;
  el.addEventListener('pointerenter', () => playV(v));
  el.addEventListener('pointerleave', () => v.pause());
}

/* Header hides on scroll down (shared by all pages). */
export function headerAutoHide(isLocked: () => boolean = () => false, onScroll?: () => void) {
  const hdr = document.getElementById('hdr')!;
  let lastY = 0,
    ticking = false;
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        if (!REDUCE) hdr.classList.toggle('hide', y > 120 && y > lastY && !isLocked());
        lastY = y;
        ticking = false;
        onScroll?.();
      });
    },
    { passive: true },
  );
}
