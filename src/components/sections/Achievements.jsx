import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/I18nProvider';
import { FaRocket, FaAward, FaTrophy } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import AccentTitle from '@/components/ui/AccentTitle';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: 'easeOut', delay },
});

export default function Achievements() {
  const { language } = useI18n();
  const isEs = language === 'es';

  const featured = [
    {
      Icon: FaRocket,
    kind: isEs ? 'Hackathon Global' : 'Global Hackathon',
    title: 'NASA Space Apps Challenge',
    date: 'Nov 2026',
    desc: isEs
      ? 'Heimdall — dashboard de monitoreo de seguridad contra incendios en naves espaciales, construido para el hackathon global de NASA.'
      : 'Heimdall — a spacecraft fire-safety monitoring dashboard built for NASA\u2019s global hackathon.',
      stat: 'Top 12',
      statSub: isEs ? 'de 98 equipos' : 'of 98 teams',
    },
    {
      Icon: FaAward,
      kind: isEs ? 'Concurso · FIF UAQ' : 'Contest · FIF UAQ',
      title: 'Llamado Troyano',
      date: 'Oct 2025',
      desc: isEs
        ? 'TaskKey — app de control parental gamificado, construida con FastAPI, PostgreSQL en Azure y React Native.'
        : 'TaskKey — a gamified parental-control app built with FastAPI, PostgreSQL on Azure and React Native.',
      stat: isEs ? 'Ganador' : 'Winner',
      statSub: isEs ? 'del concurso' : 'of the contest',
    },
  ];

  return (
    <section className="relative py-16 bg-primary-dark overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-accent/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          className="flex flex-wrap items-end justify-between gap-6"
          {...fadeUp(0)}
        >
          <div>
            <div className="flex items-center gap-4">
              <div className="h-2 w-16 rounded-full bg-accent" />
              <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                {isEs ? 'Comunidad & Hackathons' : 'Community & Hackathons'}
              </span>
            </div>
            <h2 className="mt-6 text-4xl font-black uppercase tracking-tight text-foreground md:text-6xl">
              <AccentTitle
                text={isEs ? 'Mis Logros' : 'My Achievements'}
              />
            </h2>
          </div>
          <div className="hidden items-center gap-3 pb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-muted md:flex">
            <span className="text-accent">( {String(featured.length).padStart(2, '0')} )</span>
            <span className="h-px w-10 bg-foreground/20" />
            <span>2025–26</span>
          </div>
        </motion.div>

        {/* Featured achievements */}
        <div className="mt-12 space-y-6">
          {featured.map((f, i) => (
            <motion.article
              key={f.title}
              {...fadeUp(0.1 + i * 0.08)}
              className="group relative overflow-hidden rounded-3xl border border-black/10 bg-primary/60 dark:bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:shadow-clean-lg"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

              <div className="flex flex-col md:flex-row md:items-stretch">
                <div className="flex-1 min-w-0 p-8 md:p-10">
                  <div className="flex items-center gap-4">
                    <span className="w-8 shrink-0 text-[10px] font-bold tracking-[0.15em] text-muted">
                      0{i + 1}
                    </span>
                    <span className="inline-flex items-center gap-2.5 text-[11px] font-black uppercase tracking-[0.25em] text-accent">
                      <f.Icon size={13} />
                      {f.kind}
                    </span>
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.25em] text-muted">
                      {f.date}
                    </span>
                  </div>

                  <h3 className="mt-6 text-3xl font-black uppercase leading-[1.05] tracking-tight text-foreground transition-colors group-hover:text-accent md:text-4xl">
                    {f.title}
                  </h3>
                  <p className="mt-6 max-w-2xl border-l-2 border-accent/50 pl-5 text-base leading-relaxed text-muted md:text-lg">
                    {f.desc}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4 border-t border-black/10 px-8 py-6 md:w-64 md:flex-col md:items-end md:justify-center md:gap-2 md:border-l md:border-t-0 md:px-10 md:py-0">
                  <FaTrophy className="text-accent" size={20} />
                  <span className="text-4xl font-black uppercase leading-none tracking-tight text-accent md:text-5xl">
                    {f.stat}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted">
                    {f.statSub}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div className="mt-10 flex justify-center" {...fadeUp(0.4)}>
          <Link
            to="/experiencias"
            className="group inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-accent"
          >
            {isEs ? 'Todas las experiencias' : 'All experiences'}
            <FiArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
