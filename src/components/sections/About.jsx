import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { useI18n } from '@/i18n/I18nProvider';
import { SKILLS_DATA } from '@/data/skillsData';
import { PROFILE_PHOTO } from '@/data/config';
import { getImagePath } from '@/utils/paths';
import SkeletonImage from '@/components/ui/SkeletonImage';
import TechChip from '@/components/ui/TechChip';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

export default function About() {
  const { t } = useI18n();
  const title = t('about.title') ?? 'Sobre Mí';
  const paragraphs = t('about.paragraphs') ?? [];
  const [openCategory, setOpenCategory] = useState(null);

  // Última palabra del título en itálica serif terracota
  const titleWords = title.split(' ');
  const titleLast = titleWords.pop();
  const titleFirst = titleWords.join(' ');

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
                <div className="h-2 w-16 rounded-full bg-accent" />
                <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                  ABOUT ME
                </span>
              </motion.div>

              <motion.h2
                className="text-4xl font-black uppercase tracking-tight text-foreground md:text-6xl"
                {...fadeUp(0.08)}
              >
                {titleFirst}{' '}
                <span className="font-display normal-case italic text-accent">
                  {titleLast}
                </span>
              </motion.h2>

              <motion.div className="border-l-2 border-accent/50 pl-6 space-y-4" {...fadeUp(0.16)}>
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

            {/* Skills Section — index rows per category */}
            <div className="border-t border-black/10 dark:border-white/10">
              {SKILLS_DATA.map((category, catIndex) => {
                const isOpen = openCategory === category.id;
                return (
                  <motion.div
                    key={category.id}
                    {...fadeUp(catIndex * 0.08)}
                    className="border-b border-black/10 dark:border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCategory(isOpen ? null : category.id)}
                      className="group flex w-full items-center gap-4 px-2 py-4 -mx-2 rounded-xl text-left transition-colors duration-300 hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
                      aria-expanded={isOpen}
                    >
                      <span className="w-8 shrink-0 text-[10px] font-bold tracking-[0.15em] text-muted">
                        0{catIndex + 1}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-black uppercase tracking-[0.15em] text-foreground transition-colors duration-300 group-hover:text-accent md:text-base">
                        {category.title}
                      </span>
                      <span className="shrink-0 text-[10px] font-bold tracking-[0.2em] text-muted">
                        ( {String(category.items.length).padStart(2, '0')} )
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="shrink-0 text-muted transition-colors duration-300 group-hover:text-accent"
                      >
                        <FaChevronDown size={13} />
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
                          <div className="grid grid-cols-2 gap-x-10 pl-12 pr-4 pb-6 pt-1 sm:grid-cols-3">
                            {category.items.map((skill, i) => (
                              <TechChip
                                key={skill.name}
                                name={skill.name}
                                icon={
                                  <SkeletonImage
                                    src={skill.icon}
                                    alt={skill.name}
                                    className="h-5 w-5 object-contain"
                                  />
                                }
                                title={skill.name}
                                className="w-full border-b border-black/10 dark:border-white/10 py-3.5"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, ease: 'easeOut', delay: i * 0.04 }}
                              />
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
              <div className="relative h-full w-full rounded-3xl border border-black/10 dark:border-white/10 bg-primary p-2.5 shadow-clean-lg">
                {/* Top accent bar */}
                <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full bg-gradient-to-r from-accent-light via-accent to-accent-dark opacity-80" />

                {/* Corner editorial brackets */}
                <span aria-hidden="true" className="absolute top-4 left-4 h-4 w-4 border-t-2 border-l-2 border-accent/60 rounded-tl-md z-20 pointer-events-none" />
                <span aria-hidden="true" className="absolute top-4 right-4 h-4 w-4 border-t-2 border-r-2 border-accent/60 rounded-tr-md z-20 pointer-events-none" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-accent/60 rounded-bl-md z-20 pointer-events-none" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-accent/60 rounded-br-md z-20 pointer-events-none" />

                {/* Cropped & zoomed portrait */}
                <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl border border-accent/20 bg-primary-dark">
                  <SkeletonImage
                    src={getImagePath(PROFILE_PHOTO)}
                    alt="Fernando Ramírez"
                    wrapperClassName="h-full w-full"
                    className="w-full h-full object-cover object-[60%_65%] scale-[1.75] origin-[75%_82%]"
                    tinyClassName="absolute inset-0 h-full w-full object-cover object-[60%_65%] scale-[1.85] origin-[75%_82%]"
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
