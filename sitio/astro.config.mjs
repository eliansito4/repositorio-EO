import { defineConfig } from 'astro/config';

// Dirección pública: activa canonical, hreflang y la imagen para compartir.
// Netlify la da sola al publicar (URL), también con dominio propio. SITE_URL la fija a mano.
const { SITE_URL, NETLIFY, URL: netlifyUrl } = process.env;

export default defineConfig({
  site: SITE_URL || (NETLIFY ? netlifyUrl : undefined),
  i18n: { locales: ['es', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } }
});
