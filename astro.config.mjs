import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  /** Base de las URL canónicas, del sitemap y de la imagen para compartir. */
  site: 'https://joaquinleon.dev',
  /** Descarga la página al pasar el cursor o enfocar un enlace interno. */
  prefetch: { prefetchAll: true },
  /** Sin sesiones: no aprovisiona un namespace KV al desplegar. */
  session: false,
  /**
   * Cloudflare Workers. Las páginas se prerenderizan; solo `/api/contact` es on-demand.
   * Las imágenes se optimizan en el build con Sharp (`compile` + prerender en Node).
   */
  adapter: cloudflare({
    imageService: 'compile',
    prerenderEnvironment: 'node',
  }),
  vite: { plugins: [tailwindcss()] },
  server: { port: 4321 },
});
