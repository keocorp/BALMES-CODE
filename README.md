# BALMES CODE: página web

- `npm install` (solo la primera vez)
- `npm run dev` abre la página en http://localhost:5180
- `npm run build` genera `dist/`, lista para subir a cualquier hosting

Al subir a `main`, GitHub Actions publica la página en GitHub Pages.

## Dónde está cada cosa

- `index.html`: todos los textos de la página.
- `src/config.js`: WhatsApp y correo.
- `src/style.css`: colores (al inicio) y estilos, ordenados por sección.
- `src/main.js`: menú, pestañas de productos, logo 3D y formulario de contacto.
- `src/demos.js`: las demos de ERP, facturación y página web.
- `src/guide.js`: el cuestionario «¿Qué necesito?».
- `src/fundadores.js`: la entrada por la B y las tarjetas de los fundadores.
- `src/metal.js`: la B en 3D (three.js).
- `public/fundadores/`: fotos de los fundadores (480 × 600, recortadas en la persona).
