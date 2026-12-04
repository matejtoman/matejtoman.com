// Responsive images for every JPG in public/img.
//   public/img/w/<name>-<w>.webp and .avif for w = 400, 800, 1200, 1600,
//   plus 2400 and the largest size (up to 3200) when a bigger original exists.
// Bigger originals are looked up by file name in the project folders next to site/
// (e.g. ../kegg/new/kegg-collage-wall.jpg) and in ../<project>/2x/.
// Writes src/data/img-sizes.json so pages only list sizes that exist.
// Run after adding images: npm run images
import sharp from 'sharp';
import { readdirSync, mkdirSync, existsSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { join, basename, extname } from 'node:path';

const dir = 'public/img',
  out = `${dir}/w`;
mkdirSync(out, { recursive: true });
const base = [400, 800, 1200, 1600],
  MAX = 3200;

/* index of possible originals: name -> largest file */
const roots = readdirSync('..').filter(
  (d) =>
    !['site', 'node_modules', 'redesign', 'brand', '.git', '.claude'].includes(d) &&
    statSync(join('..', d)).isDirectory(),
);
const originals = new Map();
async function walk(d, depth = 0) {
  if (depth > 4) return;
  for (const f of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, f.name);
    if (f.isDirectory()) {
      await walk(p, depth + 1);
      continue;
    }
    if (!/\.(jpe?g|png)$/i.test(f.name)) continue;
    const n = basename(f.name, extname(f.name));
    const w = (await sharp(p).metadata()).width ?? 0;
    if (w > (originals.get(n)?.w ?? 0)) originals.set(n, { p, w });
  }
}
for (const r of roots) await walk(join('..', r));

const manifestPath = 'src/data/img-sizes.json';
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
let made = 0;
for (const f of readdirSync(dir).filter((f) => f.endsWith('.jpg'))) {
  const name = f.replace(/\.jpg$/, '');
  const pub = `${dir}/${f}`,
    pubW = (await sharp(pub).metadata()).width;
  const orig = originals.get(name);
  const src = orig && orig.w > pubW ? orig.p : pub;
  const srcW = Math.max(pubW, orig?.w ?? 0);
  const widths = [...base];
  if (srcW >= 2400) widths.push(2400);
  if (srcW > 2600) widths.push(Math.min(srcW, MAX));
  const srcTime = statSync(src).mtimeMs;
  for (const w of widths)
    for (const fmt of ['webp', 'avif']) {
      const dst = `${out}/${name}-${w}.${fmt}`;
      if (existsSync(dst) && statSync(dst).mtimeMs > srcTime && manifest[name]?.includes(w)) continue;
      const img = sharp(src).resize({ width: w, withoutEnlargement: true });
      await (fmt === 'webp' ? img.webp({ quality: 82 }) : img.avif({ quality: 55, effort: 4 })).toFile(dst);
      made++;
    }
  manifest[name] = widths;
}
/* drop entries whose JPG was deleted */
const jpgs = new Set(
  readdirSync(dir)
    .filter((f) => f.endsWith('.jpg'))
    .map((f) => f.replace(/\.jpg$/, '')),
);
for (const name of Object.keys(manifest)) if (!jpgs.has(name)) delete manifest[name];
writeFileSync(manifestPath, JSON.stringify(manifest, null, 0) + '\n');
console.log(
  `image files made: ${made}, images: ${Object.keys(manifest).length}, with 2x: ${Object.values(manifest).filter((w) => w.length > 4).length}`,
);
