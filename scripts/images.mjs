// Make WebP sizes for every JPG in public/img: public/img/w/<name>-{400,800,1200,1600}.webp
// Run after adding images: node scripts/images.mjs
import sharp from 'sharp';
import { readdirSync, mkdirSync, existsSync, statSync } from 'node:fs';
const dir = 'public/img', out = `${dir}/w`; mkdirSync(out, { recursive: true });
const widths = [400, 800, 1200, 1600];
let made = 0;
for (const f of readdirSync(dir).filter((f) => f.endsWith('.jpg'))) {
  const name = f.replace(/\.jpg$/, ''), src = `${dir}/${f}`;
  const meta = await sharp(src).metadata();
  for (const w of widths) {
    const dst = `${out}/${name}-${w}.webp`;
    if (existsSync(dst) && statSync(dst).mtimeMs > statSync(src).mtimeMs) continue;
    await sharp(src).resize({ width: Math.min(w, meta.width) }).webp({ quality: 82 }).toFile(dst); made++;
  }
}
console.log(`webp files made: ${made}`);
