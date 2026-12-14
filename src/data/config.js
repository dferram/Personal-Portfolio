// ============================================================================
// ARCHIVO DE CONFIGURACIÓN CENTRAL
// ============================================================================
// Edita este archivo para personalizar las imágenes de tu portafolio.
// Para el resto de tu información personal (nombre, descripción, etc.)
// edita el archivo: src/i18n/translations.js
//
// ESTRUCTURA DE public/images/:
//   profile/       → tu foto de perfil
//   skills/        → íconos de tecnologías
//   certificates/  → badges e imágenes de certificados
//   experiences/   → galerías de fotos por experiencia
//
// INSTRUCCIONES:
// 1. Coloca tus imágenes en la subcarpeta correspondiente
// 2. Cambia las rutas abajo (relativas a public/images/)
// 3. Guarda el archivo
// ============================================================================

import { EXPERIENCE_FOLDERS, CLOUDINARY_PREFIX, cloudinaryStem } from '@/data/experienceFolders';
import imageManifest from '@/data/imageManifest.json';

// ----------------------------------------------------------------------------
// CDN (Cloudinary)
// ----------------------------------------------------------------------------
// Si defines VITE_CLOUDINARY_CLOUD_NAME se usa ese cloud name; si no, el
// default de abajo. Los assets marcados se sirven desde Cloudinary con
// optimización automática. Ver README → Asset Management → CDN.
const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'usn9paiw';

const cloudUrl = (publicId, transforms = 'f_auto,q_auto') =>
  `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transforms}/${publicId}`;

// ----------------------------------------------------------------------------
// FOTO DE PERFIL
// ----------------------------------------------------------------------------
// Ruta lista para usar en <img src>: URL de CDN o ruta bajo public/ ('images/…')
// a_exif aplica la rotación guardada en el EXIF de la cámara
export const PROFILE_PHOTO = CLOUDINARY_CLOUD_NAME
  ? cloudUrl('portfolio/profile/DSC04906', 'a_exif,f_auto,q_auto')
  : 'images/profile/foto.png';

// ----------------------------------------------------------------------------
// IMÁGENES DE HABILIDADES (íconos de tecnologías)
// ----------------------------------------------------------------------------
// Coloca los íconos en public/images/skills/ y cambia los nombres aquí
export const SKILLS_ICONS = {
  react: 'skills/react.png',
  nodejs: 'skills/nodeJS.png',
  javascript: 'skills/JavaScript.png',
  html: 'skills/html.png',
  css: 'skills/css.png',
  tailwind: 'skills/tailwind.png',
  postgresql: 'skills/pgSQL.png',
  mongodb: 'skills/icons8-mongodb-48.png',
  python: 'skills/python.png',
  colab: 'skills/colab.png',
  gcp: 'skills/GCP.png',
  azure: 'skills/azure.png',
  aws: 'skills/aws.svg',
  docker: 'skills/docker.png',
  apacheSpark: 'skills/apacheSpark.png',
  git: 'skills/git.png',
  github: 'certificates/github-foundations.svg',
  pandas: 'skills/pandas.png',
  fastapi: 'skills/fastapi.svg',
  restApi: 'skills/braces.svg',
  typescript: 'skills/typescript.svg',
  figma: 'skills/figma.svg',
  googlesheets: 'skills/googlesheets.svg',
  serverless: 'skills/serverless.svg',
  googleappsscript: 'skills/googleappsscript.svg',
  snowflake: 'skills/snowflake.svg',
  vite: 'skills/vite.svg',
  gmail: 'skills/gmail.svg',
  googledrive: 'skills/googledrive.svg',
  archlinux: 'skills/archlinux.svg',
  domo: 'skills/domo.svg',
};

// ----------------------------------------------------------------------------
// IMÁGENES DE CERTIFICADOS
// ----------------------------------------------------------------------------
// Coloca las imágenes en public/images/certificates/ y cambia los nombres aquí
export const CERTIFICATE_IMAGES = {
  awsFoundations: 'certificates/aws-academy-graduate-cloud-foundations-training-bad.png',
  developAzure: 'skills/azure.png',
  dataIntegrationADF: 'certificates/data-integration-scale-azure-data-factory.svg',
  createMLModels: 'certificates/create-machine-learning-models.svg',
  githubFoundations: 'certificates/github-foundations.svg',
  gcpDataEngineer: 'skills/GCP.png',
  awsCloudDeveloper: 'certificates/aws-cloud-developing.png',
};

// ----------------------------------------------------------------------------
// IMÁGENES DE EXPERIENCIAS
// ----------------------------------------------------------------------------
// Las fotos de cada experiencia viven en public/images/experiences/<carpeta>/
// o en Cloudinary si defines VITE_CLOUDINARY_CLOUD_NAME (ver README → CDN).
// El mapeo ID de experiencia → carpeta está en src/data/experienceFolders.js
//
// imageUrl    → imagen que aparece en la tarjeta de la lista
// hero        → imagen principal en la página de detalle
// gallery     → lista de fotos para la galería
// La lista de archivos por carpeta está en src/data/imageManifest.json.
// Se regenera con: npm run images:manifest  (o automáticamente al subir a
// Cloudinary con npm run upload:images)
const buildEntry = (files) => ({
  imageUrl: files[0] || '',
  hero: files[1] || files[0] || '',
  gallery: files,
});

// Cada valor ya es una ruta lista para usar:
// - local: '/images/experiences/<carpeta>/<archivo>'
// - CDN:   'https://res.cloudinary.com/<cloud>/image/upload/f_auto,q_auto/<id>'
export const EXPERIENCE_IMAGES = Object.fromEntries(
  Object.entries(EXPERIENCE_FOLDERS).map(([id, folder]) => {
    const files = imageManifest[folder] || [];
    // Un filename con '/' referencia otra carpeta (el asset quedó subido ahí
    // pero pertenece a esta experiencia — ej. fotos de college que viven en
    // friends-of-figma/). Sin '/' se resuelve dentro de su propia carpeta.
    const resolve = CLOUDINARY_CLOUD_NAME
      ? (file) => {
          const rel = file.includes('/') ? file : `${folder}/${file}`;
          return cloudUrl(`${CLOUDINARY_PREFIX}/${cloudinaryStem(rel)}`);
        }
      : (file) => `/images/experiences/${file.includes('/') ? file : `${folder}/${file}`}`;
    return [id, buildEntry(files.map(resolve))];
  })
);
