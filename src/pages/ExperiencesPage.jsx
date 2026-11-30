// ============================================================================
// COMPONENTE: ExperiencesPage
// ============================================================================
// Grid de todas las experiencias. Al volver desde el detalle, restaura la
// posición de scroll para que el usuario caiga sobre la misma card.
// ============================================================================

import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EXPERIENCES_DATA } from '@/data/experiencesData';
import { useI18n } from '@/i18n/I18nProvider';
import { getLocalizedValue } from '@/i18n/utils';

const SCROLL_KEY = 'experiences:scrollY';

export default function ExperiencesPage() {
  const { t, language } = useI18n();
  const navigate = useNavigate();

  const title = t('experiences.title') ?? 'Mis Experiencias';
  const subtitle = t('experiences.subtitle');

  // Al volver del detalle, restaurar el scroll sobre la card que se abrió
  useEffect(() => {
    const y = Number(sessionStorage.getItem(SCROLL_KEY));
    if (y) {
      sessionStorage.removeItem(SCROLL_KEY);
      const restore = () => window.scrollTo({ top: y, behavior: 'instant' });
      requestAnimationFrame(restore);
      setTimeout(restore, 350); // retry por si las imágenes lazy movieron el layout
    }
  }, []);

  const openExperience = (id) => {
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    navigate(`/experiencia/${id}`);
  };

  return (
    <section className="relative min-h-screen bg-primary py-24 px-6 text-foreground md:px-10 overflow-hidden">

      {/* Background ambient blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <header className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h1 className="inline-block text-4xl font-black text-foreground md:text-6xl tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 text-base text-muted md:text-xl font-medium max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        </header>

        {EXPERIENCES_DATA.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES_DATA.map((exp, i) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                language={language}
                index={i}
                onOpen={openExperience}
                t={t}
              />
            ))}
          </div>
        ) : (
          <div className="w-full flex items-center justify-center py-24">
            <p className="text-muted font-bold">No hay experiencias registradas aún.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function ExperienceCard({ experience, language, index, onOpen, t }) {
  const localizedTitle = getLocalizedValue(experience.title, language) || experience.title;
  const localizedDesc = getLocalizedValue(experience.description, language) || experience.description;
  const category = t(`experiences.categories.${experience.category}`) || experience.category;

  const photos = useMemo(() => {
    const p = [];
    if (experience.images?.hero) p.push(experience.images.hero);
    if (experience.images?.gallery) p.push(...experience.images.gallery);
    if (p.length === 0 && experience.imageUrl) p.push(experience.imageUrl);
    return [...new Set(p)].slice(0, 2);
  }, [experience]);

  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: (index % 3) * 0.08 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-primary border border-muted shadow-clean transition-all duration-500 hover:-translate-y-3 hover:shadow-clean-lg hover:border-accent/40 cursor-pointer"
      onClick={() => onOpen(experience.id)}
    >
      {/* Hover accent gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent-light via-accent to-accent-dark opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-40" />

      {/* Photo area — hero + una foto "asomando" detrás */}
      <div className="relative h-52 w-full overflow-hidden bg-primary-dark border-b border-muted">
        {photos[1] && (
          <img
            src={photos[1]}
            alt=""
            className="absolute -bottom-2 -right-2 w-24 h-24 rotate-[8deg] rounded-md border-2 border-white object-cover shadow-lg z-0"
            loading="lazy"
          />
        )}
        {photos[0] && (
          <img
            src={photos[0]}
            alt={localizedTitle}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 relative z-10"
            loading="lazy"
          />
        )}
        <span className="absolute top-4 left-4 z-20 inline-block rounded-full bg-accent px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-md">
          {category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-black text-foreground mb-2 group-hover:text-accent transition-colors duration-300 leading-snug">
          {localizedTitle}
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-3 flex-1">
          {localizedDesc}
        </p>
        <span className="mt-4 text-xs font-bold uppercase tracking-widest text-accent">
          {language === 'es' ? 'Ver más →' : 'See more →'}
        </span>
      </div>
    </motion.article>
  );
}
