import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { getImagePath } from '@/utils/paths';
import { colpalProjects } from '@/data/colpalProjects';
import SkeletonImage from '@/components/ui/SkeletonImage';
import TechChip from '@/components/ui/TechChip';
import { FaStar } from 'react-icons/fa';
import { FiArrowUpRight, FiLock } from 'react-icons/fi';
import { SiJavascript, SiGoogleappsscript, SiGooglesheets, SiSap } from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

const STACK = [
  { name: 'JavaScript',        color: '#b8a900', Icon: SiJavascript },
  { name: 'Google Apps Script', color: '#4285F4', Icon: SiGoogleappsscript },
  { name: 'Google Sheets',     color: '#34A853', Icon: SiGooglesheets },
  { name: 'SQL',               color: '#F29111', Icon: TbSql },
  { name: 'SAP',               color: '#0FAAFF', Icon: SiSap },
];

export default function CurrentRole() {
  const { language } = useI18n();
  const isEs = language === 'es';

  const tagline     = isEs ? 'Empleo actual' : 'Current position';
  const roleLabel   = isEs ? 'Cargo' : 'Role';
  const role        = 'Intern Procurement Data Analyst';
  const company     = 'Colgate-Palmolive';
  const period      = isEs ? 'Junio 2026 — Presente' : 'June 2026 — Present';

  const b = (children) => <span className="font-bold text-foreground">{children}</span>;

  const description = isEs ? (
    <>
      Data analyst de Procurement en la planta {b('Mission Hills')} de Oral Care. Diseño y mantengo
      las herramientas internas del equipo de punta a punta — {b('apps web serverless y automatizaciones ya en producción')}
      {' '}que convierten horas de hojas de cálculo, cadenas de correo y seguimiento manual en
      {' '}{b('dashboards de autoservicio, alertas automáticas y reportes de un clic')} — además de
      pipelines {b('Snowflake/SQL → Domo')} que alimentan la reportería ejecutiva.
    </>
  ) : (
    <>
      Procurement data analyst at the {b('Mission Hills')} Oral Care plant. I design and maintain
      the team&rsquo;s internal tooling end to end — {b('serverless web apps and automations already in production')}
      {' '}that turn hours of manual spreadsheets, email chains and follow-ups into
      {' '}{b('self-service dashboards, automated alerts and one-click reports')} — plus
      {' '}{b('Snowflake/SQL → Domo pipelines')} feeding executive reporting.
    </>
  );

  const stackLabel = isEs ? 'Stack en uso' : 'Stack in use';

  const meta = [
    [isEs ? 'Empresa' : 'Company', company],
    [isEs ? 'Período' : 'Period', period],
    [isEs ? 'Planta' : 'Plant', 'Mission Hills'],
    [isEs ? 'Área' : 'Area', 'Procurement · Oral Care'],
  ];

  const projects = colpalProjects[isEs ? 'es' : 'en'];

  return (
    <section className="relative py-20 overflow-hidden bg-primary">

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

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
                {tagline}
              </span>
            </div>
            <h2 className="mt-6 text-4xl font-black uppercase tracking-tight text-foreground md:text-6xl">
              {isEs ? (
                <>
                  Experiencia{' '}
                  <span className="font-display normal-case italic text-accent">
                    Profesional
                  </span>
                </>
              ) : (
                <>
                  Professional{' '}
                  <span className="font-display normal-case italic text-accent">
                    Experience
                  </span>
                </>
              )}
            </h2>
          </div>
          <div className="hidden items-center gap-3 pb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-muted md:flex">
            <span className="text-accent">( 01 )</span>
            <span className="h-px w-10 bg-foreground/20" />
            <span>{period}</span>
          </div>
        </motion.div>

        {/* Main block — spec-sheet layout */}
        <motion.article
          className="mt-12 grid gap-12 border-t border-black/10 dark:border-white/10 pt-14 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-20"
          {...fadeUp(0.12)}
        >
          {/* Left rail — logo + meta spec sheet */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.14 }}
              className="relative inline-block"
            >
              <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-2xl scale-125" />
              <div className="relative rounded-2xl bg-accent px-8 py-6 shadow-clean-lg">
                <SkeletonImage
                  src={getImagePath('/work/colgate-palmolive.png')}
                  alt="Colgate-Palmolive"
                  wrapperClassName="flex items-center justify-center"
                  className="h-16 w-auto object-contain brightness-0 invert"
                  minWidth={120}
                />
              </div>
            </motion.div>

            <dl className="mt-12 border-t border-black/10 dark:border-white/10">
              {meta.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-6 border-b border-black/10 dark:border-white/10 py-3.5"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-muted">
                    {label}
                  </dt>
                  <dd className="text-right text-sm font-bold text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              to="/experiencias"
              className="group mt-7 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-accent"
            >
              {isEs ? 'Todas las experiencias' : 'All experiences'}
              <FiArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Right — role, description, stack */}
          <div className="min-w-0">
            <motion.div {...fadeUp(0.16)}>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">
                {roleLabel}
              </p>
              <h3 className="mt-3 text-4xl font-black leading-[1.02] tracking-tight text-foreground md:text-5xl lg:text-[3.6rem]">
                {role}
              </h3>
            </motion.div>

            <motion.p
              className="mt-8 max-w-2xl border-l-2 border-accent/50 pl-5 text-base leading-relaxed text-muted md:text-lg"
              {...fadeUp(0.24)}
            >
              {description}
            </motion.p>

            <motion.div
              className="mt-10 border-t border-black/10 dark:border-white/10 pt-6"
              {...fadeUp(0.3)}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">
                {stackLabel}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
                {STACK.map((tool, i) => (
                  <TechChip
                    key={tool.name}
                    name={tool.name}
                    icon={
                      <tool.Icon
                        size={16}
                        style={{ color: tool.color }}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    }
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: 0.34 + i * 0.07 }}
                    className="cursor-default"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.article>

        {/* Projects grid */}
        <motion.div
          className="mt-20 w-full"
          {...fadeUp(0.2)}
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-12 rounded-full bg-accent" />
                <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">
                  {isEs ? 'Proyectos Destacados' : 'Featured Projects'}
                </h3>
              </div>
              <p className="mt-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                <FiLock size={11} className="text-accent" />
                {isEs
                  ? 'Herramientas reales en uso diario — detalles internos bajo NDA'
                  : 'Real tools in daily use — internals kept under NDA'}
              </p>
            </div>
            <span className="pb-1 text-[11px] font-bold uppercase tracking-[0.25em] text-muted">
              ( {String(projects.length).padStart(2, '0')} )
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 3) * 0.08 }}
                className="group relative flex flex-col rounded-3xl border border-black/10 dark:border-white/10 bg-primary-dark/60 backdrop-blur-sm p-6 overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-clean-lg hover:-translate-y-1"
              >
                {/* Top line accent */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

                <div className="flex items-start justify-between gap-3 mb-3">
                  <h4 className="text-lg font-black text-foreground leading-snug">
                    {project.title}
                  </h4>
                  <span className="flex shrink-0 items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-muted"
                      title={isEs ? 'Detalles internos bajo NDA' : 'Internal details under NDA'}
                    >
                      <FiLock size={9} />
                      NDA
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-muted">
                      0{i + 1}
                    </span>
                    {project.featured && (
                      <span
                        className="rounded-full border border-accent/30 bg-accent/10 p-1.5 text-accent"
                        title={isEs ? 'Proyecto Destacado' : 'Featured Project'}
                      >
                        <FaStar className="w-3 h-3" />
                      </span>
                    )}
                  </span>
                </div>

                <p className="text-sm text-muted leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-3 space-y-1.5 flex-1">
                  {project.highlights?.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-muted leading-snug">
                      <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Footer — brand logos + region */}
                <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center gap-2.5"
                    title="Colgate-Palmolive"
                  >
                    <span className="rounded-md bg-accent px-1.5 py-1 inline-flex">
                      <SkeletonImage
                        src={getImagePath('/work/colgate-palmolive.png')}
                        alt="Colgate-Palmolive"
                        wrapperClassName="flex items-center justify-center"
                        className="h-4 w-auto brightness-0 invert"
                        minWidth={48}
                      />
                    </span>
                  </span>
                  {project.region && (
                    <span className="rounded-full border border-accent/25 bg-accent/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-accent">
                      {project.region}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
