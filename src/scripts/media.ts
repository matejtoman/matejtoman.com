/* Video behaviour for media slots.
   Tiles and previews play only while hovered. Sheet and case videos autoplay in view
   and carry a Pause / Play button (WCAG 2.2.2). Reduced motion: poster, Play on demand. */
export const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER = matchMedia('(hover: hover)').matches;

export const isVid = (k: string) => /\.(mp4|webm)$/i.test(k);
export const poster = (k: string) => `/img/${k.replace(/\.(mp4|webm)$/i, '')}.jpg`;

export function mediaHTML(k: string, { cls = '', lazy = true, controls = false } = {}) {
  if (!isVid(k)) return `<img class="${cls}" src="${poster(k)}" alt=""${lazy ? ' loading="lazy"' : ''}>`;
  const v = `<video data-src="/vid/${k}" poster="${poster(k)}" muted loop playsinline preload="none"${controls ? '' : ` class="${cls}"`}></video>`;
  return controls ? `<span class="vwrap ${cls}">${v}<button class="vbtn" type="button">Pause</button></span>` : v;
}

export function playV(v: HTMLVideoElement) {
  if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
  v.play()?.catch(() => {});
}

function syncBtn(w: Element) {
  const v = w.querySelector('video')!, b = w.querySelector('.vbtn')!;
  b.textContent = v.paused ? 'Play' : 'Pause';
  b.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
}

export const vio = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target as HTMLVideoElement;
  const want = v.dataset.user === 'play' || (!REDUCE && v.dataset.user !== 'paused');
  if (e.isIntersecting && want) playV(v); else v.pause();
}), { threshold: 0.25 });

export function wireVideos(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.vwrap').forEach((w) => {
    if (w.dataset.wired) return; w.dataset.wired = '1';
    const v = w.querySelector('video')!, b = w.querySelector('.vbtn')!;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (v.paused) { v.dataset.user = 'play'; playV(v); } else { v.dataset.user = 'paused'; v.pause(); }
    });
    v.addEventListener('play', () => syncBtn(w));
    v.addEventListener('pause', () => syncBtn(w));
    syncBtn(w); vio.observe(v);
  });
}

export function hoverVideo(el: HTMLElement) {
  if (REDUCE || !HOVER) return;
  const v = el.querySelector('video'); if (!v) return;
  el.addEventListener('pointerenter', () => playV(v));
  el.addEventListener('pointerleave', () => v.pause());
}

/* Header hides on scroll down (shared by all pages). */
export function headerAutoHide(isLocked: () => boolean = () => false, onScroll?: () => void) {
  const hdr = document.getElementById('hdr')!; let lastY = 0, ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      if (!REDUCE) hdr.classList.toggle('hide', y > 120 && y > lastY && !isLocked());
      lastY = y; ticking = false; onScroll?.();
    });
  }, { passive: true });
}
