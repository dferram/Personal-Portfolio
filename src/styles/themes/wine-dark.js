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
  'primary-dark': '#21171c',       // Superficie ciruela elevada (secciones alternas)

  // Colores de acento
  accent: '#ca5871',               // Rosa vino levantado (contraste sobre oscuro)
  'accent-dark': '#a03a52',        // Vino profundo para hover
  'accent-light': '#e28a9c',       // Rosa claro para destacados/gradientes

  // Colores de texto
  foreground: '#f4eaea',           // Blanco rosado suave para texto principal
  'foreground-light': '#cdb7bc',   // Rosa grisáceo para texto secundario
  muted: '#a1898f',                // Taupe ciruela para texto terciario

  // Header/Navbar
  'header-bg': '#191114',          // Fondo del header (mismo carbón ciruela)
  'header-text': '#f4eaea',        // Texto del header
  'header-border': '#322027',      // Borde inferior del header

  // Hero "portfolio" text layers (rampa ciruela→rosa)
  'hero-layer-1': '#2c1a20',       // Capa mas atras (casi fondo)
  'hero-layer-2': '#552a38',       // Capa trasera media
  'hero-layer-3': '#85394e',       // Capa media
  'hero-layer-4': '#ad4a62',       // Capa cercana
  'hero-layer-5': '#ca5871',       // Capa frontal (rosa vino)
  'hero-year': '#f4eaea',          // Color del año

  // Nombre del tema
  name: 'Vino Oscuro'
};

export default wineDarkTheme;
