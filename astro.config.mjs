import { defineConfig } from 'astro/config';

// Cambiar por el dominio real cuando esté definido.
export default defineConfig({
  site: 'https://example.com',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
