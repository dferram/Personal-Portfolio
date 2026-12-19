/*
 * TEMA: Vino Oscuro (dark mode de Vino)
 *
 * Ciruela carbón + rosa levantado. El modo oscuro conserva la identidad
 * burdeos del tema claro — no es un negro genérico.
 *
 * Usado automáticamente por ThemeContext cuando el modo oscuro está activo.
 */

export const wineDarkTheme = {
  // Fondos principales
  primary: '#191114',              // Carbón ciruela — fondo base
  'primary-dark': '#191114',       // Mismo tono — fondo uniforme en toda la pagina

  // Colores de acento — misma familia exacta del tema claro (vino #8f2440)
  accent: '#8f2440',               // Burdeos idéntico al light mode
  'accent-dark': '#6f1a31',        // Vino oscuro para hover
  'accent-light': '#b04662',       // Vino levantado para destacados/gradientes

  // Colores de texto
  foreground: '#f4eaea',           // Blanco rosado suave para texto principal
  'foreground-light': '#cdb7bc',   // Rosa grisáceo para texto secundario
  muted: '#a1898f',                // Taupe ciruela para texto terciario

  // Header/Navbar
  'header-bg': '#191114',          // Fondo del header (mismo carbón ciruela)
  'header-text': '#f4eaea',        // Texto del header
  'header-border': '#322027',      // Borde inferior del header

  // Hero "portfolio" text layers (rampa ciruela→burdeos)
  'hero-layer-1': '#2c1a20',       // Capa mas atras (casi fondo)
  'hero-layer-2': '#4e2133',       // Capa trasera media
  'hero-layer-3': '#6d2439',       // Capa media
  'hero-layer-4': '#a02e4e',       // Capa cercana
  'hero-layer-5': '#8f2440',       // Capa frontal (mismo burdeos del light)
  'hero-year': '#f4eaea',          // Color del año

  // Nombre del tema
  name: 'Vino Oscuro'
};

export default wineDarkTheme;
