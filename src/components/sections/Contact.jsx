import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf, FaTimes } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';

import { getImagePath } from '@/utils/paths';
import Skeleton from '@/components/ui/Skeleton';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

const linkVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.08 },
  }),
};

const CONTACT_LINKS = [
  {
    key: 'linkedin',
    icon: <FaLinkedin size={19} />,
    href: 'https://www.linkedin.com/in/ferram-garcia',
    display: 'in/ferram-garcia',
  },
  {
    key: 'github',
    icon: <FaGithub size={19} />,
    href: 'https://github.com/dferram',
    display: '@dferram',
  },
  {
    key: 'cv',
    icon: <FaFilePdf size={19} />,
    href: getImagePath('/cv/CV-01.pdf'),
    display: 'PDF',
  },
  {
    key: 'email',
    icon: <FaEnvelope size={19} />,
    href: 'mailto:dferramm@gmail.com',
    display: 'dferramm@gmail.com',
  },
];

export default function Contact() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [cvLoaded, setCvLoaded] = useState(false);
  const { t } = useI18n();
  const tag = t('contact.tag');
  const title = t('contact.title') ?? 'Contacto';
  const linkLabels = t('contact.links') ?? {};

  // Última palabra en itálica terracota — mismo tratamiento que PageHeader
  const titleWords = title.split(' ');
  const titleLast = titleWords.pop();
  const titleFirst = titleWords.join(' ');

  return (
    <section id="contacto" className="relative py-24 bg-primary">
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        {/* Header — dash + pill + título gigante (formato editorial de Projects/Achievements) */}
        <motion.div {...fadeUp(0)}>
          <div className="flex items-center gap-4">
            <div className="h-2 w-16 rounded-full bg-accent" />
            <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              {tag}
            </span>
          </div>
          <h2 className="mt-6 text-4xl font-black uppercase tracking-tight text-foreground md:text-6xl">
            {titleFirst}{' '}
            <span className="font-display normal-case italic text-accent">
              {titleLast}
            </span>
          </h2>
        </motion.div>

        {/* Index rows — icono + canal + handle, con flecha diagonal al hover */}
        <motion.ul
          className="mt-12 border-t border-black/10 dark:border-white/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {CONTACT_LINKS.map((link, i) => {
            const isCv = link.key === 'cv';

            return (
              <motion.li
                key={link.key}
                custom={i}
                variants={linkVariants}
                className="border-b border-black/10 dark:border-white/10"
              >
                <a
                  href={link.href}
                  onClick={isCv ? (e) => { e.preventDefault(); setCvLoaded(false); setIsCvOpen(true); } : undefined}
                  target={!isCv && link.href.startsWith('http') ? '_blank' : undefined}
                  rel={!isCv && link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 px-2 py-5 -mx-2 rounded-xl transition-colors duration-300 hover:bg-black/[0.03] dark:hover:bg-white/[0.05] cursor-pointer"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black/[0.04] dark:bg-white/[0.08] text-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    {link.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold uppercase tracking-[0.15em] text-foreground transition-colors duration-300 group-hover:text-accent">
                      {linkLabels?.[link.key] ?? link.key}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-muted">
                      {link.display}
                    </span>
                  </span>
                  <FiArrowUpRight
                    size={18}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                  />
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      {/* CV Modal Overlay */}
      <AnimatePresence>
        {isCvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 md:p-8 backdrop-blur-sm"
            onClick={() => setIsCvOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl h-[85vh] bg-primary rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsCvOpen(false)}
                className="absolute top-4 right-8 md:right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-accent transition-colors backdrop-blur-md border border-white/10 shadow-lg"
              >
                <FaTimes size={18} />
              </button>
              
              {/* Skeleton mientras el PDF carga */}
              {!cvLoaded && (
                <div className="absolute inset-0 flex flex-col gap-5 p-8 md:p-12">
                  <Skeleton className="h-10 w-2/5 rounded-lg" />
                  <Skeleton className="h-4 w-3/5 rounded-full" delay={80} />
                  <Skeleton className="h-4 w-1/2 rounded-full" delay={140} />
                  <div className="mt-4 grid flex-1 grid-cols-[1fr_2fr] gap-6">
                    <Skeleton className="h-full rounded-xl" delay={200} />
                    <Skeleton className="h-full rounded-xl" delay={280} />
                  </div>
                </div>
              )}
              <iframe
                src={`${CONTACT_LINKS.find(l => l.key === 'cv').href}#toolbar=0`}
                className={`relative w-full h-full border-none rounded-2xl transition-opacity duration-500 ${cvLoaded ? 'opacity-100' : 'opacity-0'}`}
                title="CV Preview"
                onLoad={() => setCvLoaded(true)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
