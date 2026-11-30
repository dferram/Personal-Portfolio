// ============================================================================
// MAPA DE CARPETAS DE EXPERIENCIAS
// ============================================================================
// Relaciona el ID de cada experiencia (usado en experiencesData.js) con la
// carpeta que contiene sus fotos. La misma carpeta se usa como public_id en
// Cloudinary: portfolio/experiences/<carpeta>/<archivo>
//
// Es un módulo ESM plano (sin APIs de Vite) para que también lo pueda
// importar scripts/upload-images.mjs en Node.
// ============================================================================
export const EXPERIENCE_FOLDERS = {
  'cdmx-tech-week': 'cdmx-tech-week',
  'college': 'college',
  'friends-of-figma': 'friends-of-figma',
  'gdg-queretaro': 'gdg-queretaro',
  'aws-summit-2026': 'aws-summit-26',
  'google-build-with-ai': 'google-build-with-ai',
  'github-course': 'github-course',
  'nasa-space-apps-2026': 'nasa-space-apps-2026',
  'devin-qro-2026': 'devin-qro',
  'claude-aerospace-2026': 'claude-aerospace',
  'colgate': 'colgate',
};

// Prefijo de los public_id en Cloudinary:
//   portfolio/experiences/<carpeta>/<archivo-sin-extension>
export const CLOUDINARY_PREFIX = 'portfolio/experiences';

// 'DSC_0357.jpg.jpeg' → 'DSC_0357'  (quita todas las extensiones de imagen
// finales: si quedara un ".jpg" al final, Cloudinary lo interpretaría como el
// formato pedido en la URL y el public_id no resolvería → 404)
export const cloudinaryStem = (filename) =>
  filename.replace(/\s+/g, '-').replace(/(\.(jpe?g|png|webp|gif|avif))+$/i, '');
