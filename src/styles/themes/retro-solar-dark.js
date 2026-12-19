/*
 * TEMA: Terracota Oscuro (dark mode de Retro Solar)
 *
 * Contrario del tema Retro Solar: carbón cálido + terracota levantado.
 * Mantiene la familia cromática del tema claro — no es un negro genérico.
 *
 * Usado automáticamente por ThemeContext cuando el modo oscuro está activo.
 */

export const retroSolarDarkTheme = {
  // Fondos principales
  primary: '#181310',              // Carbón cálido — fondo base
  'primary-dark': '#201912',       // Superficie cálida elevada (secciones alternas)

  // Colores de acento
  accent: '#d07b52',               // Terracota levantado (contraste sobre oscuro)
  'accent-dark': '#a85c39',        // Terracota profundo para hover
  'accent-light': '#e39a6f',       // Arcilla claro para destacados/gradientes

  // Colores de texto
  foreground: '#f2eadd',           // Blanco papel cálido para texto principal
  'foreground-light': '#cfc0ab',   // Beige medio para texto secundario
  muted: '#a08d77',                // Taupe cálido para texto terciario

  // Header/Navbar
  'header-bg': '#181310',          // Fondo del header (mismo carbón)
  'header-text': '#f2eadd',        // Texto del header
  'header-border': '#2e251c',      // Borde inferior del header

  // Hero "portfolio" text layers (rampa terracota oscuro→claro)
  'hero-layer-1': '#2a2017',       // Capa mas atras (casi fondo)
  'hero-layer-2': '#54382a',       // Capa trasera media
  'hero-layer-3': '#8d5330',       // Capa media
  'hero-layer-4': '#b8643d',       // Capa cercana
  'hero-layer-5': '#d07b52',       // Capa frontal (terracota levantado)
  'hero-year': '#f2eadd',          // Color del año

  // Nombre del tema
  name: 'Terracota Oscuro'
};

export default retroSolarDarkTheme;
