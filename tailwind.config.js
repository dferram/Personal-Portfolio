/* 
 * CONFIGURACION DE TAILWIND CSS
 * 
 * Este archivo ahora usa CSS variables para permitir cambios de tema dinamicos.
 * 
 * IMPORTANTE: Los colores ahora se gestionan a traves del ThemeContext.
 * Para cambiar el tema visualmente, ve a la URL /estilos en tu navegador.
 * 
 * COMO FUNCIONA:
 * - Los colores se definen como variables CSS (--color-primary, etc.)
 * - El ThemeContext aplica los valores de cada tema a estas variables
 * - Tailwind lee estas variables y las aplica a las clases CSS
 * - Los cambios son instantaneos y se guardan en localStorage
 * 
 * Si quieres ajustar sombras u otras propiedades de diseno, puedes hacerlo
 * en la seccion "extend" mas abajo, pero ten cuidado de no romper el diseno.
 */

const { activeTheme } = require('./src/styles/themes/index.js');

// '#8f2440' -> '143 36 64' (triplete RGB para mezclar con <alpha-value>)
const hexToTriplet = (hex) => {
  const h = String(hex).replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return Number.isNaN(n)
    ? '0 0 0'
    : `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// Con <alpha-value> los modificadores de opacidad (bg-accent/10, border-accent/20)
// sí generan CSS — con var() plano Tailwind los descarta y el borde cae a gray-200.
const varColor = (name, fallback) =>
  `rgb(var(--color-${name}-rgb, ${hexToTriplet(fallback)}) / <alpha-value>)`;

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      /*
       * COLORES DEL TEMA (DINAMICOS)
       *
       * Estos colores usan CSS variables que se actualizan en tiempo real.
       * El ThemeContext (src/context/ThemeContext.jsx) gestiona estos valores.
       *
       * Para cambiar el tema, usa el panel en /estilos o el hook useTheme()
       *
       * COMO AGREGAR NUEVOS ELEMENTOS TEMATICOS:
       * 1. Agrega el color en cada archivo de tema (src/styles/themes/*.js)
       * 2. Aplica la variable CSS en ThemeContext.jsx
       * 3. Agrega la variable aqui en tailwind.config.js
       * 4. Usa la clase en tus componentes (ej: bg-header-bg, text-header-text)
       */
      colors: {
        // Colores base
        primary: varColor('primary', activeTheme.primary),
        'primary-dark': varColor('primary-dark', activeTheme['primary-dark']),
        accent: varColor('accent', activeTheme.accent),
        'accent-dark': varColor('accent-dark', activeTheme['accent-dark']),
        'accent-light': varColor('accent-light', activeTheme['accent-light']),
        muted: varColor('muted', activeTheme.muted),
        foreground: varColor('foreground', activeTheme.foreground),
        'foreground-light': varColor('foreground-light', activeTheme['foreground-light']),

        // Header/Navbar colors (fondo, texto, bordes)
        'header-bg': varColor('header-bg', activeTheme['header-bg']),
        'header-text': varColor('header-text', activeTheme['header-text']),
        'header-border': varColor('header-border', activeTheme['header-border']),

        // Hero "portfolio" text layers (5 capas de profundidad)
        'hero-layer-1': varColor('hero-layer-1', activeTheme['hero-layer-1']),
        'hero-layer-2': varColor('hero-layer-2', activeTheme['hero-layer-2']),
        'hero-layer-3': varColor('hero-layer-3', activeTheme['hero-layer-3']),
        'hero-layer-4': varColor('hero-layer-4', activeTheme['hero-layer-4']),
        'hero-layer-5': varColor('hero-layer-5', activeTheme['hero-layer-5']),
        'hero-year': varColor('hero-year', activeTheme['hero-year']),
      },
      /* 
       * SOMBRAS
       * 
       * Estas sombras funcionan bien con cualquier tema.
       * Puedes ajustar la opacidad si lo necesitas.
       */
      boxShadow: {
        clean: '0 2px 8px rgba(0, 0, 0, 0.08)',
        'clean-lg': '0 4px 16px rgba(0, 0, 0, 0.12)',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        portfolio: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
