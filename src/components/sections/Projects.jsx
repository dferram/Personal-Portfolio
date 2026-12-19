import React, { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { PROJECTS_DATA } from '@/data/projects';
import { getImagePath } from '@/utils/paths';
import Skeleton from '@/components/ui/Skeleton';
import SkeletonImage from '@/components/ui/SkeletonImage';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay },
});

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: 'easeOut', delay: (i % 3) * 0.08 },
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

  // Última palabra del título en itálica serif terracota
  const titleWords = (sectionTitle ?? '').split(' ');
  const titleLast = titleWords.pop();
  const titleFirst = titleWords.join(' ');

  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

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
        {/* Section header — formato editorial (dash + pill + serif italic) */}
        <motion.div
          className="flex flex-wrap items-end justify-between gap-6 mb-10"
          {...fadeUp(0)}
        >
          <div>
            <div className="flex items-center gap-4">
              <div className="h-2 w-16 rounded-full bg-accent" />
              {sectionTag && (
                <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                  {sectionTag}
                </span>
              )}
            </div>
            <motion.h2
              className="mt-6 text-4xl font-black uppercase tracking-tight text-foreground md:text-6xl"
              {...fadeUp(0.08)}
            >
              {titleFirst}{' '}
              <span className="font-display normal-case italic text-accent">
                {titleLast}
              </span>
            </motion.h2>
          </div>
          {!loading && (
            <div className="hidden items-center gap-3 pb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-muted md:flex">
              <span className="text-accent">
                ( {String(repos.length).padStart(2, '0')} )
              </span>
              <span className="h-px w-10 bg-foreground/20" />
              <span>{isEs ? 'Repos públicos' : 'Public repos'}</span>
            </div>
          )}
        </motion.div>
        {sectionDescription && (
          <motion.p className="text-base text-muted md:text-lg -mt-6 mb-10 max-w-2xl" {...fadeUp(0.12)}>
            {sectionDescription}
          </motion.p>
        )}

        {loading ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <li
                key={i}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-muted bg-primary shadow-clean"
              >
                <Skeleton className="h-40 w-full" delay={i * 90} />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <Skeleton className="h-5 w-3/5 rounded-full" delay={i * 90} />
                  <Skeleton className="h-3.5 w-full rounded-full" delay={i * 90 + 40} />
                  <Skeleton className="h-3.5 w-4/5 rounded-full" delay={i * 90 + 40} />
                  <div className="mt-2 flex gap-2">
                    <Skeleton className="h-6 w-16 rounded-full" delay={i * 90 + 80} />
                    <Skeleton className="h-6 w-20 rounded-full" delay={i * 90 + 120} />
                    <Skeleton className="h-6 w-14 rounded-full" delay={i * 90 + 160} />
                  </div>
                  <Skeleton className="mt-4 h-8 w-28 rounded-full" delay={i * 90 + 200} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <motion.ul
            {...fadeUp(0.14)}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {repos.map((repo, i) => (
              <ProjectCard key={repo.id} repo={repo} index={i} isEs={isEs} />
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ repo, index, isEs }) {
  const localMatch =
    repo.__local ??
    PROJECTS_DATA.find(
      (p) =>
        p.links?.github?.toLowerCase() === repo.html_url?.toLowerCase() ||
        p.id === repo.name.toLowerCase()
    );

  const photoUrl = localMatch?.images?.hero || localMatch?.images?.gallery?.[0];
  const logoUrl = photoUrl || getRepoLogo(repo.name);
  const isGenericLogo = logoUrl === getImagePath('/logos/github.png');
  const demoUrl =
    repo.homepage || localMatch?.links?.demo || localMatch?.links?.visit_store;

  const title =
    (isEs ? localMatch?.title?.es : localMatch?.title?.en) ?? repo.name;
  const subtitle = isEs ? localMatch?.subtitle?.es : localMatch?.subtitle?.en;
  const desc =
    (isEs ? localMatch?.overview?.es : localMatch?.overview?.en) ||
    repo.description ||
    (isEs ? 'Sin descripción disponible.' : 'No description available.');
  const year = localMatch?.year ?? repo.created_at?.slice(0, 4);
  const isOngoing = localMatch?.isOngoing;

  const techs = (
    localMatch?.technologies ??
    [repo.language, ...(repo.topics ?? [])].filter(Boolean)
  ).slice(0, 4);

  const stars = repo.stargazers_count ?? 0;

  return (
    <motion.li
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      className="h-full"
    >
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-muted bg-primary shadow-clean transition-all duration-500 hover:-translate-y-2 hover:border-accent/40 hover:shadow-clean-lg">
        {/* Hover accent gradient top border */}
        <div className="absolute left-0 right-0 top-0 z-40 h-1.5 bg-gradient-to-r from-accent-light via-accent to-accent-dark opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Cover — foto del proyecto, logo o monograma */}
        <div
          className={`relative h-40 w-full overflow-hidden border-b border-muted ${
            photoUrl ? 'bg-primary-dark' : 'flex items-center justify-center bg-white dark:bg-[#e9e0d2]'
          }`}
        >
          {isGenericLogo ? (
            /* Sin logo propio → monograma con la inicial del proyecto */
            <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-accent/20 bg-accent/10 text-4xl font-black text-accent transition-transform duration-700 group-hover:scale-110">
              {title.charAt(0).toUpperCase()}
            </span>
          ) : (
            <SkeletonImage
              src={logoUrl}
              alt={title}
              wrapperClassName={
                photoUrl
                  ? 'h-full w-full'
                  : 'flex h-full w-full items-center justify-center'
              }
              className={
                photoUrl
                  ? 'relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
                  : 'relative z-10 h-20 w-auto max-w-[70%] object-contain transition-transform duration-700 group-hover:scale-110'
              }
              minWidth={photoUrl ? undefined : 112}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = getRepoLogo(repo.name);
              }}
            />
          )}
          {/* Subtle inner overlay on hover */}
          <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Index + year */}
          <span className="absolute left-4 top-4 z-20 rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#21171c]/75 px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] text-foreground/60 backdrop-blur-sm">
            {String(index + 1).padStart(2, '0')}
          </span>
          {year && (
            <span className="absolute right-4 top-4 z-20 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent backdrop-blur-sm">
              {year}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-black leading-snug text-foreground transition-colors duration-300 group-hover:text-accent">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 line-clamp-1 text-[11px] font-bold uppercase tracking-[0.15em] text-accent/80">
              {subtitle}
            </p>
          )}

          <p className="mt-3 line-clamp-3 flex-none text-sm leading-relaxed text-muted">
            {desc}
          </p>

          {techs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.07] px-2.5 py-1 text-[10px] font-semibold text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Footer — links + stars + status */}
          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <div className="flex items-center gap-2">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-foreground transition-all duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
              >
                <FaGithub size={13} /> Repo
              </a>
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-accent transition-all duration-300 hover:bg-accent hover:text-white"
                >
                  <FaExternalLinkAlt size={11} /> Demo
                </a>
              )}
            </div>

            {isOngoing ? (
              <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {isEs ? 'En curso' : 'Ongoing'}
              </span>
            ) : stars > 0 ? (
              <span className="flex items-center gap-1.5 text-xs font-bold text-muted">
                <FaStar size={11} className="text-accent" />
                {stars}
              </span>
            ) : null}
          </div>
        </div>
      </article>
    </motion.li>
  );
}
