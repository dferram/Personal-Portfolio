import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/useI18n';
import { PROJECTS_DATA } from '@/data/projects';
import { getImagePath } from '@/utils/paths';
import { getLocalizedValue } from '@/i18n/utils';
import SkeletonImage from '@/components/ui/SkeletonImage';
import AccentTitle from '@/components/ui/AccentTitle';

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

const CACHE_KEY = 'gh_repos_dferram';
const TTL = 12 * 3600e3; // the unauthenticated API allows only 60 req/h
const RETRY_AFTER = 3600e3;

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    return Array.isArray(cached?.data) ? cached : null;
  } catch {
    return null;
  }
};

const writeCache = (ts, data) => {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts, data })); } catch { /* quota */ }
};

const toCardRepo = ({ id, name, html_url, description, homepage, language, topics, stargazers_count, created_at }) =>
  ({ id, name, html_url, description, homepage, language, topics, stargazers_count, created_at });

const getRepoLogo = (repoName) => {
  const name = repoName.toLowerCase().replace(/[-_\s]/g, '');
  const logo = (file) => ({ src: getImagePath(`/logos/${file}`) });
  if (name.includes('heimdall')) return logo('nasa.png');
  if (name.includes('archconfig')) return logo('arch-linux.svg');
  if (name.includes('honatu')) return logo('honatu.png');
  if (name.includes('aniei')) return logo('aniei.png');
  if (name.includes('visionfeast')) return logo('visionfeast.png');
  if (name.includes('razoconnect')) return logo('razoconnect.png');
  if (name.includes('taskkey')) return logo('taskkey.png');
  if (name.includes('fuzzy')) return logo('fuzzymed.png');
  if (name.includes('leetcode')) return logo('leetcode.png');
  if (name.includes('githubcourse')) return logo('sac-github-course.png');
  if (name.includes('devpal')) return logo('devpal.png');

  return logo('github.png');
};

export default function Projects() {
  const { t, language } = useI18n();
  const isEs = language === 'es';
  const sectionTag = t('projects.tag');
  const sectionTitle = t('projects.title');
  const sectionDescription = t('projects.description');

  const [repos, setRepos] = useState(() => readCache()?.data ?? []);

  useEffect(() => {
    const cached = readCache();
    if (cached && Date.now() - cached.ts < TTL) return undefined;

    let active = true;
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/dferram/repos?sort=updated&per_page=15');
        if (!response.ok) throw new Error('Error fetching repos');
        const data = (await response.json()).filter(r => !r.fork).map(toCardRepo);

        writeCache(Date.now(), data);
        if (active) setRepos(data);
      } catch {
        // The browser logs every failed request, so back off instead of retrying on each visit
        writeCache(Date.now() - TTL + RETRY_AFTER, cached?.data ?? []);
      }
    };
    fetchRepos();
    return () => { active = false; };
  }, []);

  const localCards = PROJECTS_DATA.map((project) => {
    const githubUrl = project.links?.github?.toLowerCase();
    return { project, repo: repos.find((r) => r.html_url?.toLowerCase() === githubUrl) };
  });
  const matched = new Set(localCards.map((card) => card.repo));
  const cards = [
    ...localCards,
    ...repos.filter((repo) => !matched.has(repo)).map((repo) => ({ repo })),
  ];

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
              <AccentTitle text={sectionTitle} />
            </motion.h2>
          </div>
          <div className="hidden items-center gap-3 pb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-muted md:flex">
            <span className="text-accent">
              ( {String(cards.length).padStart(2, '0')} )
            </span>
            <span className="h-px w-10 bg-foreground/20" />
            <span>{isEs ? 'Proyectos' : 'Projects'}</span>
          </div>
        </motion.div>
        {sectionDescription && (
          <motion.p className="text-base text-muted md:text-lg -mt-6 mb-10 max-w-2xl" {...fadeUp(0.12)}>
            {sectionDescription}
          </motion.p>
        )}

        <motion.ul
          {...fadeUp(0.14)}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map(({ project, repo }, i) => (
            <ProjectCard key={project?.id ?? repo.id} project={project} repo={repo} index={i} isEs={isEs} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function ProjectCard({ project, repo, index, isEs }) {
  const language = isEs ? 'es' : 'en';
  const localize = (value) => getLocalizedValue(value, language);

  const repoUrl = project?.links?.github ?? repo?.html_url;
  const siteUrl = project?.links?.visit_store || project?.links?.demo || repo?.homepage;
  const siteLabel = project?.links?.visit_store ? (isEs ? 'Sitio' : 'Site') : 'Demo';

  const photoUrl = project?.images?.hero || project?.images?.gallery?.[0];
  const logo = getRepoLogo(`${project?.id ?? ''} ${repoUrl ?? ''} ${repo?.name ?? ''}`);
  const logoUrl = photoUrl || logo.src;

  const title = localize(project?.title) ?? repo?.name;
  const subtitle = localize(project?.subtitle);
  const desc =
    localize(project?.overview) ||
    repo?.description ||
    (isEs ? 'Sin descripción disponible.' : 'No description available.');
  const year = project?.year ?? repo?.created_at?.slice(0, 4);
  const role = localize(project?.role);
  const facts = [localize(project?.period), localize(project?.team)].filter(Boolean).join(' · ');
  const status = localize(project?.status);

  const techs = (
    project?.technologies ??
    [repo?.language, ...(repo?.topics ?? [])].filter(Boolean)
  ).slice(0, 4);

  const stars = repo?.stargazers_count ?? 0;

  return (
    <motion.li
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      className="h-full"
    >
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-muted dark:border-transparent bg-primary shadow-clean transition-all duration-500 hover:border-accent/40 hover:shadow-clean-lg">
        {/* Hover accent gradient top border */}
        <div className="absolute left-0 right-0 top-0 z-40 h-1.5 bg-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Cover — foto del proyecto o logo (GitHub si no tiene propio) */}
        <div
          className={`relative h-40 w-full overflow-hidden border-b border-muted dark:border-transparent ${
            photoUrl ? 'bg-primary-dark' : 'flex items-center justify-center bg-white dark:bg-hero-layer-1'
          }`}
        >
          <SkeletonImage
            src={logoUrl}
            alt={title}
            wrapperClassName={
              photoUrl
                ? 'h-full w-full'
                : 'flex items-center justify-center dark:rounded-2xl dark:bg-white dark:px-6 dark:py-4 dark:shadow-lg'
            }
            className={
              photoUrl
                ? 'relative z-10 h-full w-full object-cover'
                : 'relative z-10 h-28 w-auto max-w-[75%] object-contain'
            }
            minWidth={photoUrl ? undefined : 144}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = logo.src;
            }}
          />
          {/* Subtle inner overlay on hover */}
          <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Index + year */}
          <span className="absolute left-4 top-4 z-20 rounded-full border border-black/10 bg-white/80 dark:bg-[#21171c]/75 px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] text-foreground/60 backdrop-blur-sm">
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
          {role && (
            <p className="mt-2 text-xs font-semibold text-muted">
              {role}
              {facts && <span className="mt-0.5 block font-medium">{facts}</span>}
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
                  className="rounded-full border border-black/10 bg-black/[0.04] dark:bg-white/[0.07] px-2.5 py-1 text-[10px] font-semibold text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Footer — links + stars + status */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
            <div className="flex items-center gap-2">
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-transparent dark:bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-foreground transition-all duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                >
                  <FaGithub size={13} /> Repo
                </a>
              )}
              {siteUrl && (
                <a
                  href={siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-accent transition-all duration-300 hover:bg-accent hover:text-white"
                >
                  <FaExternalLinkAlt size={11} /> {siteLabel}
                </a>
              )}
            </div>

            {project ? (
              <span className="ml-auto flex shrink-0 items-center gap-1.5 text-right text-[10px] font-bold uppercase tracking-widest text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {status}
              </span>
            ) : stars > 0 ? (
              <span className="ml-auto flex items-center gap-1.5 text-xs font-bold text-muted">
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
