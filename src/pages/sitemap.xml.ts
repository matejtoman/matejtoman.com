import type { APIRoute } from 'astro';
import { stories } from '../data/stories';
import { hidden } from '../data/projects';
export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/',
    ...Object.keys(stories)
      .filter((s) => !hidden.includes(s))
      .map((s) => `/work/${s}`),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
