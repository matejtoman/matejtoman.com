// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.matejtoman.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
});
