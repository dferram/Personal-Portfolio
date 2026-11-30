#!/usr/bin/env node
// ============================================================================
// IMÁGENES DE EXPERIENCIAS: MANIFEST + SUBIDA A CLOUDINARY
// ============================================================================
// public/images/experiences/<carpeta>/  →  src/data/imageManifest.json
// y opcionalmente sube cada archivo a Cloudinary con public_id
//   portfolio/experiences/<carpeta>/<archivo-sin-extension>
//
// USO:
//   Regenerar solo el manifest (desarrollo local, sin subir):
//     npm run images:manifest
//
//   Subir a Cloudinary y regenerar el manifest:
//     1. Crea una cuenta gratuita en https://cloudinary.com
//     2. Copia docs/setup/env.example a .env y rellena:
//          VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name
//          CLOUDINARY_API_KEY=...
//          CLOUDINARY_API_SECRET=...        (subida firmada)
//        o en su lugar:
//          CLOUDINARY_UPLOAD_PRESET=...     (preset unsigned)
//     3. npm run upload:images
//
// Al terminar, define VITE_CLOUDINARY_CLOUD_NAME en tu entorno de build
// (ver README → Asset Management → CDN) y puedes borrar
// public/images/experiences/ del repo.
// ============================================================================

import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EXPERIENCE_FOLDERS, CLOUDINARY_PREFIX, cloudinaryStem } from '../src/data/experienceFolders.js';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const SRC_DIR = join(ROOT, 'public/images/experiences');
const MANIFEST_PATH = join(ROOT, 'src/data/imageManifest.json');
const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif)$/i;
const CONCURRENCY = 5;
const MANIFEST_ONLY = process.argv.includes('--manifest-only');

// --- .env mínimo (sin dependencia de dotenv) ---------------------------------
const envPath = join(ROOT, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const CLOUD_NAME = process.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.CLOUDINARY_UPLOAD_PRESET;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;
const SIGNED = Boolean(API_KEY && API_SECRET);

// Firma SHA-1 de los parámetros (ordenados) + api_secret — subida firmada
const signParams = (params) => {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  return createHash('sha1').update(toSign + API_SECRET).digest('hex');
};

const scanFolder = (folder) => {
  const dir = join(SRC_DIR, folder);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return null;
  return readdirSync(dir).filter((f) => IMAGE_RE.test(f)).sort();
};

const writeManifest = (manifest) => {
  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
  const total = Object.values(manifest).reduce((a, b) => a + b.length, 0);
  console.log(`Manifest actualizado: src/data/imageManifest.json (${total} archivos)`);
};

async function uploadOne(folder, file) {
  const publicId = `${CLOUDINARY_PREFIX}/${folder}/${cloudinaryStem(file)}`;
  const form = new FormData();
  form.append('file', new Blob([readFileSync(join(SRC_DIR, folder, file))]), file);
  form.append('public_id', publicId);

  if (SIGNED) {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = signParams({ public_id: publicId, timestamp });
    form.append('api_key', API_KEY);
    form.append('timestamp', timestamp);
    form.append('signature', signature);
  } else {
    form.append('upload_preset', UPLOAD_PRESET);
  }

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${file}: HTTP ${res.status} ${body.slice(0, 200)}`);
  }
}

async function main() {
  const folders = [...new Set(Object.values(EXPERIENCE_FOLDERS))].sort();

  // --- Modo solo manifest ----------------------------------------------------
  if (MANIFEST_ONLY) {
    const manifest = Object.fromEntries(folders.map((f) => [f, scanFolder(f) || []]));
    writeManifest(manifest);
    return;
  }

  // --- Modo subida a Cloudinary ----------------------------------------------
  if (!CLOUD_NAME || (!SIGNED && !UPLOAD_PRESET)) {
    console.error(
      'Faltan credenciales. Define VITE_CLOUDINARY_CLOUD_NAME más una de:\n' +
      '  - CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET (subida firmada)\n' +
      '  - CLOUDINARY_UPLOAD_PRESET (subida unsigned)\n' +
      'en .env o como variables de entorno. Ver docs/setup/env.example'
    );
    process.exit(1);
  }

  const manifest = {};
  const failures = [];

  for (const folder of folders) {
    const files = scanFolder(folder);
    if (!files) {
      console.warn(`⚠ Carpeta no encontrada, se omite: ${folder}`);
      manifest[folder] = [];
      continue;
    }
    const uploaded = [];

    for (let i = 0; i < files.length; i += CONCURRENCY) {
      const batch = files.slice(i, i + CONCURRENCY);
      const results = await Promise.allSettled(batch.map((f) => uploadOne(folder, f)));
      results.forEach((r, j) => {
        if (r.status === 'fulfilled') uploaded.push(batch[j]);
        else failures.push(`${folder}/${batch[j]} → ${r.reason.message}`);
      });
      process.stdout.write(`\r${folder}: ${Math.min(i + CONCURRENCY, files.length)}/${files.length}`);
    }
    manifest[folder] = uploaded.sort();
    console.log(`  ✓ ${uploaded.length} subidas`);
  }

  writeManifest(manifest);

  if (failures.length) {
    console.error(`\n${failures.length} archivos fallaron:`);
    failures.forEach((f) => console.error(`  - ${f}`));
    process.exit(1);
  }
  console.log('Listo. Define VITE_CLOUDINARY_CLOUD_NAME en tu entorno de build.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
