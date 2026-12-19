/*
 * CONTEXTO DE TEMAS + MODO CLARO/OSCURO
 *
 * El tema base se define en: src/styles/themes/index.js (activeTheme).
 * El modo oscuro usa activeDarkTheme — la contraparte del tema activo,
 * definida tambien en src/styles/themes/index.js — y se alterna con
 * useTheme().toggleDarkMode() (menu de ajustes en la navbar).
 *
 * CÓMO FUNCIONA:
 * - Las CSS variables (--color-*) se aplican al <html> en useLayoutEffect,
 *   es decir, antes del primer paint: no hay flash de tema incorrecto.
 * - La clase .dark en <html> activa las variantes dark: de Tailwind.
 * - .theme-switching habilita una transición de color suave solo durante
 *   el cambio de modo (~450ms).
 * - La preferencia persiste en localStorage; sin preferencia guardada se
 *   sigue prefers-color-scheme del sistema.
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { activeTheme, activeDarkTheme } from '@/styles/themes';

const ThemeContext = createContext();
const MODE_KEY = 'theme-mode';

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
};

const THEME_KEYS = [
  'primary', 'primary-dark', 'accent', 'accent-dark', 'accent-light',
  'foreground', 'foreground-light', 'muted',
  'header-bg', 'header-text', 'header-border',
  'hero-layer-1', 'hero-layer-2', 'hero-layer-3', 'hero-layer-4', 'hero-layer-5',
  'hero-year',
];

// '#8f2440' -> '143 36 64' — triplete que consume el <alpha-value> de tailwind
// (bg-accent/10, border-accent/20...) y los glows rgba del timeline.
const hexToTriplet = (hex) => {
  const h = String(hex ?? '').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return Number.isNaN(n)
    ? '0 0 0'
    : `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

function applyThemeVars(theme) {
  const root = document.documentElement;
  for (const key of THEME_KEYS) {
    root.style.setProperty(`--color-${key}`, theme[key]);
    root.style.setProperty(`--color-${key}-rgb`, hexToTriplet(theme[key]));
  }
}

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    let saved = null;
    try {
      saved = localStorage.getItem(MODE_KEY);
    } catch { /* modo privado / sandbox */ }
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const theme = isDark ? activeDarkTheme : activeTheme;

  // Pre-paint: vars + clase .dark antes de que el navegador dibuje
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    applyThemeVars(theme);
    root.classList.toggle('dark', isDark);
    const t = setTimeout(() => root.classList.remove('theme-switching'), 450);
    return () => clearTimeout(t);
  }, [isDark, theme]);

  // Sin preferencia guardada, seguir cambios del sistema en vivo
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem(MODE_KEY);
      } catch { /* noop */ }
      if (!saved) setIsDark(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(MODE_KEY, next ? 'dark' : 'light');
      } catch { /* quota/modo privado */ }
      return next;
    });
  };

  const value = {
    currentTheme: theme,
    isDark,
    toggleDarkMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
