import React, { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { PROJECTS_DATA } from '@/data/projects';
import { getImagePath } from '@/utils/paths';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay },
});

const cardVariants = {
  hidden: { opacity: 0 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.1 },
  }),
};

const getRepoLogo = (repoName) => {
  const name = repoName.toLowerCase().replace(/[-_\s]/g, '');
  if (name.includes('heimdall')) return getImagePath('/logos/nasa.png');
  if (name.includes('archconfig')) return getImagePath('/logos/arch-linux.svg');
  if (name.includes('honatu')) return getImagePath('/logos/honatu.png');
  if (name.includes('aniei')) return getImagePath('/logos/aniei.png');
  if (name.includes('visionfeast')) return getImagePath('/logos/visionfeast.png');
  if (name.includes('razoconnect')) return getImagePath('/logos/razoconnect.png');
  if (name.includes('taskkey')) return getImagePath('/logos/taskkey.png');
  if (name.includes('fuzzy')) return getImagePath('/logos/fuzzymed.png');
  if (name.includes('leetcode')) return getImagePath('/logos/leetcode.png');
  if (name.includes('githubcourse')) return getImagePath('/logos/sac-github-course.png');
  if (name.includes('devpal')) return getImagePath('/logos/devpal.png');
  
  return getImagePath('/logos/github.png');
};

export default function Projects() {
  const { t, language } = useI18n();
  const isEs = language === 'es';
  const sectionTag = t('projects.tag');
  const sectionTitle = t('projects.title');
  const sectionDescription = t('projects.description');

  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const CACHE_KEY = 'gh_repos_dferram';
    const TTL = 3600e3; // 1h — the unauthenticated API allows only 60 req/h
    const readCache = () => {
      try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); }
      catch { return null; }
    };

    const fetchRepos = async () => {
      const cached = readCache();
      if (cached?.data?.length && Date.now() - cached.ts < TTL) {
        setRepos(cached.data);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const response = await fetch('https://api.github.com/users/dferram/repos?sort=updated&per_page=15');
        if (!response.ok) throw new Error('Error fetching repos');
        let data = await response.json();

        // Filter out forks and sort by stars/updated
        data = data.filter(r => !r.fork);

        // Heimdall is a fork of the team repo but a flagship project — include it explicitly
        if (!data.some(r => r.name.toLowerCase() === 'heimdall')) {
          try {
            const heimdallRes = await fetch('https://api.github.com/repos/dferram/Heimdall');
            if (heimdallRes.ok) data.unshift(await heimdallRes.json());
          } catch { /* best-effort — keep the main list */ }
        }

        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data })); } catch { /* quota */ }
        setRepos(data);
      } catch (error) {
        console.error('Error loading projects:', error);
        // Rate-limited/offline: stale cache beats the local fallback
        if (cached?.data?.length) {
          setRepos(cached.data);
        } else {
          // Offline fallback: render cards from local project data
          setRepos(
            PROJECTS_DATA.filter((p) => p.links?.github && p.links.github !== '#').map((p) => ({
              id: p.id,
              name: p.title?.en ?? p.id,
              html_url: p.links.github,
              __local: p,
              stargazers_count: null,
              language: null,
              topics: p.technologies?.slice(0, 3) ?? [],
              homepage: p.links?.demo ?? p.links?.visit_store ?? null,
            }))
          );
        }
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  return (
    <section id="proyectos" className="relative pt-16 pb-14 bg-primary-dark overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header — mismo formato editorial que Achievements */}
        <motion.div className="flex items-center gap-4 mb-4" {...fadeUp(0)}>
          <div className="h-2 w-20 rounded-full bg-accent" />
          {sectionTag && (
            <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              {sectionTag}
            </span>
          )}
        </motion.div>
        <motion.h2
          className="text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl mb-10"
          {...fadeUp(0.08)}
        >
          {sectionTitle}
        </motion.h2>
        {sectionDescription && (
          <motion.p className="text-base text-muted md:text-lg -mt-6 mb-10 max-w-2xl" {...fadeUp(0.12)}>
            {sectionDescription}
          </motion.p>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : (
          /* Editorial index — compact rows, the whole row links to the repo */
          <motion.ul
            {...fadeUp(0.14)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 border-t border-black/10"
          >
            {repos.map((repo, i) => {
              const localMatch = repo.__local ?? PROJECTS_DATA.find(p => p.links?.github?.toLowerCase() === repo.html_url.toLowerCase() || p.id === repo.name.toLowerCase());
              const logoUrl = localMatch?.images?.hero || localMatch?.images?.gallery?.[0] || getRepoLogo(repo.name);
              const demoUrl = repo.homepage || localMatch?.links?.demo || localMatch?.links?.visit_store;
              const title = repo.__local
                ? (isEs ? localMatch?.title?.es : localMatch?.title?.en) ?? repo.name
                : repo.name;
              const desc = repo.__local
                ? (isEs ? localMatch?.overview?.es : localMatch?.overview?.en)
                : (repo.description || (isEs ? 'Sin descripción disponible.' : 'No description available.'));

              const isOpen = openId === repo.id;

              return (
                <motion.li
                  key={repo.id}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  className="border-b border-black/10"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : repo.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 px-2 py-4 -mx-2 rounded-xl text-left transition-colors duration-300 hover:bg-black/[0.03]"
                  >
                    {/* Logo mark */}
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/[0.04] p-2 transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={logoUrl}
                        alt=""
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = getRepoLogo(repo.name);
                        }}
                      />
                    </span>

                    <span className="min-w-0 flex-1 truncate font-bold text-foreground transition-colors group-hover:text-accent">
                      {title}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 text-muted group-hover:text-accent"
                    >
                      <FaChevronDown size={13} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pl-16 pr-4 space-y-4">
                          <p className="text-sm leading-relaxed text-muted">{desc}</p>

                          {(repo.language || repo.topics?.length) && (
                            <div className="flex flex-wrap gap-2">
                              {repo.language && (
                                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 text-xs font-semibold">
                                  {repo.language}
                                </span>
                              )}
                              {repo.topics?.slice(0, 4).map(t => (
                                <span key={t} className="px-3 py-1 rounded-full bg-black/[0.04] text-muted border border-black/10 text-xs font-medium">
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center gap-5">
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors"
                            >
                              <FaGithub size={15} /> Repo
                            </a>
                            {demoUrl && (
                              <a
                                href={demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors"
                              >
                                <FaExternalLinkAlt size={12} /> Demo
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </div>
    </section>
  );
}

