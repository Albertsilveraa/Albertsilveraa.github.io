import { defineConfig } from 'astro/config';

// Dirección pública del sitio. Cambiar por el dominio propio cuando exista.
export default defineConfig({
  site: 'https://albertsilveraa.github.io',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
