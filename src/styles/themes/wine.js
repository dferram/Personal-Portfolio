/*
 * TEMA: Vino
 *
 * Marfil suave + acento burdeos. Elegante y editorial — transmite
 * sofisticación sin ser frío. Contraste alto, ideal para texto largo.
 *
 * Par oscuro: wineDarkTheme (src/styles/themes/wine-dark.js)
 */

export const wineTheme = {
  // Fondos principales
  primary: '#faf6f1',              // Marfil cálido como fondo unificado
  'primary-dark': '#faf6f1',       // Mismo tono — fondo uniforme en toda la pagina

  // Colores de acento
  accent: '#8f2440',               // Burdeos (vino tinto profundo)
  'accent-dark': '#6f1a31',        // Vino oscuro para hover
  'accent-light': '#b04662',       // Vino levantado para destacados/gradientes

  // Colores de texto
  foreground: '#2a1e21',           // Ciruela casi negro para texto principal
  'foreground-light': '#5a4750',   // Ciruela medio para texto secundario
  muted: '#907e83',                // Gris ciruela para texto terciario

  // Header/Navbar
  'header-bg': '#faf6f1',          // Fondo del header (mismo marfil)
  'header-text': '#2a1e21',        // Texto del header
  'header-border': '#e8dbd4',      // Borde inferior del header

  // Hero "portfolio" text layers (rampa rosa→burdeos)
  'hero-layer-1': '#f1e3dd',       // Capa mas atras (marfil rosado)
  'hero-layer-2': '#debcc2',       // Capa trasera media (rosa polvoriento)
  'hero-layer-3': '#c28495',       // Capa media (rosa viejo)
  'hero-layer-4': '#a2485f',       // Capa cercana (vino medio)
  'hero-layer-5': '#8f2440',       // Capa frontal (burdeos)
  'hero-year': '#2a1e21',          // Color del año

  // Nombre del tema
  name: 'Vino'
};

export default wineTheme;
