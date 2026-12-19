/* 
 * ARCHIVO CENTRAL DE TEMAS
 * 
 * Aqui se importan y exportan todos los temas disponibles.
 * No necesitas modificar este archivo a menos que agregues un tema nuevo.
 */

import classicTheme from './classic';
import darkElegantTheme from './dark-elegant';
import retroSolarTheme from './retro-solar';
import techPastelTheme from './tech-pastel';
import oceanBreezeTheme from './ocean-breeze';
import forestGreenTheme from './forest-green';
import sunsetWarmTheme from './sunset-warm';
import midnightPurpleTheme from './midnight-purple';
import racingRedTheme from './racing-red';
import retroSolarDarkTheme from './retro-solar-dark';
import wineTheme from './wine';
import wineDarkTheme from './wine-dark';

/* 
 * ════════════════════════════════════════════════════════
 *  PARA CAMBIAR EL TEMA — EDITA SOLO ESTA LINEA (linea 37):
 * ════════════════════════════════════════════════════════
 *
 *  OPCIONES DISPONIBLES:
 *    classicTheme        → Clasico Profesional  (blanco y azul)
 *    darkElegantTheme    → Oscuro Elegante       (negro con dorado)
 *    retroSolarTheme     → Retro Solar           (crema y naranja)
 *    techPastelTheme     → Tech Pastel           (azul claro y lila)
 *    oceanBreezeTheme    → Brisa Marina          (azul aqua)
 *    forestGreenTheme    → Bosque Verde          (verdes naturales)
 *    sunsetWarmTheme     → Atardecer Calido      (rosas y naranjas)
 *    midnightPurpleTheme → Medianoche Purpura    (purpura oscuro)
 *    racingRedTheme      → Racing Red            (rojo F1 y negro)
 *    wineTheme           → Vino                  (marfil y burdeos) — ACTIVO
 *    wineDarkTheme       → Vino Oscuro           (dark mode automatico)
 *
 *  Para ver una preview de cada tema, abre /estilos en el navegador.
 */

export const activeTheme = wineTheme;

/* Tema usado cuando el modo oscuro esta activo (toggle de la navbar) */
export const activeDarkTheme = wineDarkTheme;

/* 
 * EXPORTACION DE TODOS LOS TEMAS
 * 
 * Si quieres crear un selector de temas dinamico en el futuro,
 * puedes usar este objeto que contiene todos los temas disponibles.
 */
export const allThemes = {
  classic: classicTheme,
  darkElegant: darkElegantTheme,
  retroSolar: retroSolarTheme,
  retroSolarDark: retroSolarDarkTheme,
  wine: wineTheme,
  wineDark: wineDarkTheme,
  techPastel: techPastelTheme,
  oceanBreeze: oceanBreezeTheme,
  forestGreen: forestGreenTheme,
  sunsetWarm: sunsetWarmTheme,
  midnightPurple: midnightPurpleTheme,
  racingRed: racingRedTheme,
};

/* Exportaciones individuales por si las necesitas */
export {
  classicTheme,
  darkElegantTheme,
  retroSolarTheme,
  techPastelTheme,
  oceanBreezeTheme,
  forestGreenTheme,
  sunsetWarmTheme,
  midnightPurpleTheme,
  racingRedTheme,
  retroSolarDarkTheme,
  wineTheme,
  wineDarkTheme,
};
