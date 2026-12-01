import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { useI18n } from '@/i18n/I18nProvider';
import { SKILLS_DATA } from '@/data/skillsData';
import { PROFILE_PHOTO } from '@/data/config';
import { getImagePath } from '@/utils/paths';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

export default function About() {
  const { t } = useI18n();
  const title = t('about.title') ?? 'Sobre Mí';
  const paragraphs = t('about.paragraphs') ?? [];
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <section id="sobre-mí" className="relative py-24 bg-primary-dark">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        
        {/* Main Grid: Content + Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 items-start lg:items-stretch">
          
          {/* Left Column: About + Skills */}
          <div className="space-y-12">
            
            {/* About Section */}
            <div className="space-y-6">
              <motion.div className="flex items-center gap-4" {...fadeUp(0)}>
                <div className="h-2 w-20 rounded-full bg-accent" />
                <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                  ABOUT ME
                </span>
              </motion.div>
              
              <motion.h2
                className="text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl"
                {...fadeUp(0.08)}
              >
                {title}
              </motion.h2>
              
              <motion.div className="border-l-4 border-accent pl-6 space-y-4" {...fadeUp(0.16)}>
                {(Array.isArray(paragraphs) ? paragraphs : [paragraphs]).map((paragraph, index) => (
                  <p
                    key={`about-paragraph-${index}`}
                    className="text-lg leading-relaxed text-muted md:text-xl"
                  >
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            </div>

            {/* Skills Section — accordion dropdowns per category */}
            <div className="space-y-3">
              {SKILLS_DATA.map((category, catIndex) => {
                const isOpen = openCategory === category.id;
                return (
                  <motion.div
                    key={category.id}
                    {...fadeUp(catIndex * 0.08)}
                    className="overflow-hidden rounded-2xl border border-black/10 bg-white/60 backdrop-blur-md shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCategory(isOpen ? null : category.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-black uppercase tracking-[0.15em] text-foreground md:text-base">
                        {category.title}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-muted"
                      >
                        <FaChevronDown size={14} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-wrap gap-2 md:gap-3 px-5 pb-5 pt-1">
                            {category.items.map((skill) => (
                              <div
                                key={skill.name}
                                className="group flex items-center gap-2 px-3 py-1.5 md:py-2 rounded-full border border-black/5 bg-white/80 backdrop-blur-md shadow-sm hover:shadow-md hover:bg-accent/10 hover:border-accent/30 transition-all duration-300"
                                title={skill.name}
                              >
                                <img
                                  src={skill.icon}
                                  alt={skill.name}
                                  className="h-5 w-5 md:h-6 md:w-6 object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-sm"
                                />
                                <span className="font-semibold text-xs md:text-sm text-foreground/90 group-hover:text-accent transition-colors truncate">
                                  {skill.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Photo */}
          <motion.div
            className="relative order-first lg:order-none lg:self-stretch flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          >
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none lg:h-full lg:max-h-[620px]">
              {/* Ambient warm glow */}
              <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl opacity-70 pointer-events-none" />

              {/* Offset architectural accent frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-accent/30 bg-accent/5 pointer-events-none"
              />

              {/* Main editorial frame */}
              <div className="relative h-full w-full rounded-3xl border border-black/10 bg-primary p-2.5 shadow-clean-lg">
                {/* Top accent bar */}
                <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full bg-gradient-to-r from-accent-light via-accent to-accent-dark opacity-80" />

                {/* Corner editorial brackets */}
                <span aria-hidden="true" className="absolute top-4 left-4 h-4 w-4 border-t-2 border-l-2 border-accent/60 rounded-tl-md z-20 pointer-events-none" />
                <span aria-hidden="true" className="absolute top-4 right-4 h-4 w-4 border-t-2 border-r-2 border-accent/60 rounded-tr-md z-20 pointer-events-none" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-accent/60 rounded-bl-md z-20 pointer-events-none" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-accent/60 rounded-br-md z-20 pointer-events-none" />

                {/* Cropped & zoomed portrait */}
                <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl border border-accent/20 bg-primary-dark">
                  <img
                    src={getImagePath(PROFILE_PHOTO)}
                    alt="Fernando Ramírez"
                    className="w-full h-full object-cover object-[60%_65%] scale-[1.75] origin-[75%_82%]"
                  />
                  {/* Subtle warm vignette for depth */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
