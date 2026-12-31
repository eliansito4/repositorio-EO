# Portafolio de Elian Ortega

    npm run dev       # desarrollo, http://localhost:4321
    npm run build     # genera dist/
    npm run preview   # sirve dist/

- Textos: `src/i18n/es.js` y `src/i18n/en.js` (misma estructura).
- Edificio 3D: `src/scripts/scene.js`. Scroll, tema y menú: `src/scripts/hero.js`.
- Capturas y foto: `src/assets/` (`elian.webp` es la foto recortada, con fondo transparente).
- CV: editar y ejecutar `node ../cv/generar.mjs`, y copiar los PDF a `public/`.
- Publicación: Netlify (`netlify.toml`). El dominio se detecta solo; para fijar otro, variable `SITE_URL`.
- Imagen para compartir (`public/og-es.png`, `og-en.png`): se genera con `node tools/og.mjs`.
