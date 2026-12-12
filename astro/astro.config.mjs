import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://butcherok.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'file' },
});
