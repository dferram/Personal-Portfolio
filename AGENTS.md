# AGENTS.md

## Reglas del proyecto

- **Commits**: NO agregar co-author ni trailers de herramientas
  (`Co-Authored-By`, `Generated with`, etc.). Mensajes en estilo
  conventional commits, como el historial existente.

## Comandos

- `npm run dev` — dev server (puerto 5000)
- `npm run build` — build a `dist/` (Vite, base `/Personal-Portfolio/`)
- `npm run lint` — eslint flat config (`eslint.config.js`)
- `npm run images:manifest` — regenera `src/data/imageManifest.json` desde disco
- `npm run upload:images` — sube `public/images/experiences/` a Cloudinary (firmado con key/secret de `.env`)

## Imágenes / CDN

- Cloud name: `usn9paiw`. Se activa con `VITE_CLOUDINARY_CLOUD_NAME`
  (en `.env` local y como **Variable** del repo para GitHub Pages).
- Sin la variable, las galerías caen a rutas locales bajo `public/images/`.
- Mapeo experiencia→carpeta: `src/data/experienceFolders.js`.
- Originales de las fotos: `~/Personal/portfolio-experiences-originals/`.

## Estructura

- `src/components/layout/` Navbar · `src/components/sections/` secciones del home
- `public/images/` → `profile/` `skills/` `certificates/` (`experiences/` ya no vive en el repo)
