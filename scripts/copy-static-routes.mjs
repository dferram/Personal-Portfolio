#!/usr/bin/env node
// Copia dist/index.html a dist/<ruta>/index.html para que GitHub Pages sirva
// cada ruta con HTTP 200 en lugar de caer en 404.html.
//
// experiencesData.js importa imágenes y usa el alias '@', así que Node no puede
// cargarlo directo: se carga con Vite, igual que en la app.
import { cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const DIST = join(ROOT, 'dist');
const INDEX = join(DIST, 'index.html');

if (!existsSync(INDEX)) {
  console.error('No existe dist/index.html. Corre antes: npm run build');
  process.exit(1);
}

const vite = await createServer({
  root: ROOT,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { EXPERIENCES_DATA } = await vite.ssrLoadModule('/src/data/experiencesData.js');
  const routes = [
    'experiencias',
    'recorrido',
    'certificados',
    ...EXPERIENCES_DATA.map(({ id }) => `experiencia/${id}`),
  ];
  for (const route of routes) {
    cpSync(INDEX, join(DIST, route, 'index.html'));
    console.log(`dist/${route}/index.html`);
  }
} finally {
  await vite.close();
}
