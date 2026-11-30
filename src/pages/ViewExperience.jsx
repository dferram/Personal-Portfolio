// ============================================================================
// COMPONENTE: ViewExperience
// ============================================================================
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERIENCES_DATA } from '@/data/experiencesData';
import { useI18n } from '@/i18n/I18nProvider';
import { getLocalizedValue } from '@/i18n/utils';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';

export default function ViewExperience() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, language } = useI18n();

  const experience = EXPERIENCES_DATA.find((e) => e.id === id);

  const allPhotos = useMemo(() => {
    const photos = [];
    if (experience?.images?.hero) photos.push(experience.images.hero);
    if (experience?.images?.gallery) photos.push(...experience.images.gallery);
    if (photos.length === 0 && experience?.imageUrl) photos.push(experience.imageUrl);
    return photos;
  }, [experience]);

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const stepLightbox = useCallback((dir) => {
    setLightboxIndex((prev) => (
      prev === null ? prev : (prev + dir + allPhotos.length) % allPhotos.length
    ));
  }, [allPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  if (!experience) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-primary">
        <h1 className="text-2xl font-bold text-foreground">Experiencia no encontrada</h1>
        <button onClick={() => navigate('/experiencias')} className="btn-glass ml-4 px-6 py-2">Volver</button>
      </div>
    );
  }

  const localizedTitle = getLocalizedValue(experience.title, language);

  return (
    <section className="relative w-full min-h-[100vh] bg-primary overflow-x-hidden overflow-y-auto flex flex-col pt-20">

      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Botón Volver */}
      <div className="fixed top-28 left-6 md:top-32 md:left-10 z-[2000]">
        <button
          onClick={() => navigate('/experiencias')}
          className="btn-glass px-5 py-2 md:px-6 md:py-3 text-[10px] md:text-sm font-bold tracking-widest flex items-center gap-2 shadow-lg"
        >
          {t('viewExperience.backToExperiences') ?? '← Volver'}
        </button>
      </div>

      {/* Título Global */}
      <div className="relative mt-24 md:mt-32 w-full px-8 text-center z-[10] flex flex-col items-center justify-center min-h-[150px] md:min-h-[200px]">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-visible w-full px-4">
          <span
            className="absolute font-black leading-none text-accent max-w-[95vw] break-words text-center"
            style={{
              fontSize: 'clamp(4rem, 12vw, 12rem)',
              opacity: 0.1,
              letterSpacing: '-0.02em',
              transform: 'translateY(-15%) scale(1.15)',
            }}
          >
            {localizedTitle}
          </span>
          <span
            className="absolute font-black leading-none text-accent max-w-[95vw] break-words text-center"
            style={{
              fontSize: 'clamp(4rem, 12vw, 12rem)',
              opacity: 0.3,
              letterSpacing: '-0.02em',
              transform: 'translateY(-5%) scale(1.05)',
            }}
          >
            {localizedTitle}
          </span>
          <span
            className="absolute font-black leading-none text-accent max-w-[95vw] break-words text-center"
            style={{
              fontSize: 'clamp(4rem, 12vw, 12rem)',
              opacity: 1,
              letterSpacing: '-0.02em',
              transform: 'translateY(5%) scale(0.95)',
            }}
          >
            {localizedTitle}
          </span>
        </div>
      </div>

      {/* Masonry Gallery */}
      <div className="relative w-full max-w-[1400px] mx-auto px-5 md:px-10 pb-24 mt-6 md:mt-10 z-[10]">
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 md:gap-5">
          {allPhotos.map((photoUrl, i) => (
            <motion.button
              key={i}
              type="button"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="group mb-4 md:mb-5 block w-full break-inside-avoid cursor-pointer"
              onClick={() => setLightboxIndex(i)}
            >
              <div className="overflow-hidden rounded-lg md:rounded-xl border-[3px] md:border-4 border-white bg-white shadow-md transition-shadow duration-300 group-hover:shadow-xl">
                <img
                  src={photoUrl}
                  alt={`${localizedTitle} photo ${i + 1}`}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </motion.button>
          ))}
        </div>

        {allPhotos.length === 0 && (
          <div className="w-full flex flex-col items-center justify-center py-24">
            <p className="text-muted">No hay fotos disponibles para este evento.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
              aria-label="Close"
            >
              <FaTimes size={18} />
            </button>

            {allPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
                  className="absolute left-4 md:left-8 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
                  aria-label="Previous photo"
                >
                  <FaChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
                  className="absolute right-4 md:right-8 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
                  aria-label="Next photo"
                >
                  <FaChevronRight size={18} />
                </button>
              </>
            )}

            <motion.img
              key={lightboxIndex}
              src={allPhotos[lightboxIndex]}
              alt={`${localizedTitle} photo ${lightboxIndex + 1}`}
              className="max-h-[85vh] max-w-full rounded-lg shadow-2xl object-contain"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            />

            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm font-semibold tracking-widest">
              {lightboxIndex + 1} / {allPhotos.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
