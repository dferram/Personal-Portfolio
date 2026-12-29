import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/useI18n';
import { useTheme } from '@/context/useTheme';
import AccentTitle from '@/components/ui/AccentTitle';
import Skeleton from '@/components/ui/Skeleton';

const ContributionWall3D = lazy(() => import('./ContributionWall3D'));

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
  const emptyColor = isDarkTheme ? theme['primary-dark'] : '#ebedf0';
  const wallColors = [emptyColor, ...gradient];

  return (
    <section id="github" className="relative py-16 bg-primary overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* Header */}
        <motion.div
          className="flex flex-wrap items-end justify-between gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div>
            <div className="flex items-center gap-4">
              <div className="h-2 w-16 rounded-full bg-accent" />
              <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                {t('github.tag')}
              </span>
            </div>
            <h2 className="mt-6 text-4xl font-black uppercase tracking-tight text-foreground md:text-6xl">
              <AccentTitle text={t('github.contributions')} />
            </h2>
          </div>
          <div className="hidden items-center gap-3 pb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-muted md:flex">
            <span className="text-accent">( @{username} )</span>
            <span className="h-px w-10 bg-foreground/20" />
            <span>GitHub</span>
          </div>
        </motion.div>

        {/* Contributions Wall */}
        <motion.div
          className="mt-12 overflow-hidden rounded-3xl border border-black/10 bg-primary-dark/60 p-8 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          onViewportEnter={() => setCalVisible(true)}
        >
          <Suspense fallback={<Skeleton className="mx-auto !block h-[300px] w-full max-w-5xl rounded-2xl" />}>
            <ContributionWall3D
              username={username}
              colors={wallColors}
              muted={theme.muted}
              visible={calVisible}
            />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
