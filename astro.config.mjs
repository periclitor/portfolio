import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://periclitor.github.io',
  base: '/portfolio',
  output: 'static',
  trailingSlash: 'always',
});
