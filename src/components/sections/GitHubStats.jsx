import React, { useState } from 'react';
import ContributionWall3D from './ContributionWall3D';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { useTheme } from '@/context/ThemeContext';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function GitHubStats({ username = 'dferram' }) {
  const { t } = useI18n();
  const { currentTheme } = useTheme();

  const [calVisible, setCalVisible] = useState(false);

  // Colores dinámicos basados en el tema
  const theme = currentTheme;
  const accentColor = theme.accent;
  const accentDarkColor = theme['accent-dark'];

  // Detect if current theme has a dark background
  const isDarkTheme = (() => {
    const hex = theme.primary.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return (r * 0.299 + g * 0.587 + b * 0.114) < 128;
  })();

  const buildGradient = (accent, accentLight, isDark) => {
    const hex2rgb = (h) => {
      const c = h.replace('#', '');
      return [parseInt(c.substring(0,2),16), parseInt(c.substring(2,4),16), parseInt(c.substring(4,6),16)];
    };
    const rgb2hex = (r,g,b) => '#' + [r,g,b].map(x => Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');
    const [ar,ag,ab] = hex2rgb(accent);
    const [lr,lg,lb] = hex2rgb(accentLight);

    if (isDark) {
      return [
        rgb2hex(Math.round(ar*0.2), Math.round(ag*0.2), Math.round(ab*0.2)),
        rgb2hex(Math.round(ar*0.45), Math.round(ag*0.45), Math.round(ab*0.45)),
        rgb2hex(Math.round(ar*0.7), Math.round(ag*0.7), Math.round(ab*0.7)),
        accent,
      ];
    } else {
      return [
        rgb2hex(lr + Math.round((255-lr)*0.5), lg + Math.round((255-lg)*0.5), lb + Math.round((255-lb)*0.5)),
        accentLight,
        accent,
        accentDarkColor,
      ];
    }
  };

  const gradient = buildGradient(accentColor, theme['accent-light'], isDarkTheme);
  const emptyColor = isDarkTheme ? '#161b22' : '#ebedf0';
  const wallColors = [emptyColor, ...gradient];

  return (
    <section id="github" className="relative py-24 bg-primary overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Header */}
        <motion.div
          className="mb-12 space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-4">
            <div className="h-2 w-20 rounded-full bg-accent" />
            <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              {t('github.tag')}
            </span>
          </div>
          <h2 className="text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl">
            {t('github.contributions')}
          </h2>
        </motion.div>

        {/* Contributions Wall */}
        <motion.div
          className="p-8 rounded-2xl bg-primary-dark/50 border border-white/5 shadow-2xl overflow-x-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          onViewportEnter={() => setCalVisible(true)}
        >
          <ContributionWall3D
            username={username}
            colors={wallColors}
            muted={theme.muted}
            visible={calVisible}
          />
        </motion.div>

        {/* Profile link */}
        <div className="mt-8 text-center">
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:underline font-bold"
          >
            {t('github.viewAll')} <FaExternalLinkAlt size={12} />
          </a>
        </div>

      </div>
    </section>
  );
}
