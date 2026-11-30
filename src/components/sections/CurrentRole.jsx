import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { getImagePath } from '@/utils/paths';
import { colpalProjects } from '@/data/colpalProjects';
import { FaStar } from 'react-icons/fa';
import { SiJavascript, SiGoogleappsscript, SiGooglesheets, SiSap } from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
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
      Data analyst de Procurement en la planta {b('Mission Hills (MX11)')} de Oral Care. Diseño y mantengo
      las herramientas internas del equipo de punta a punta — {b('apps web serverless y automatizaciones ya en producción')}
      {' '}que convierten horas de hojas de cálculo, cadenas de correo y seguimiento manual en
      {' '}{b('dashboards de autoservicio, alertas automáticas y reportes de un clic')} — además de
      pipelines {b('Snowflake/SQL → Domo')} que alimentan la reportería ejecutiva.
    </>
  ) : (
    <>
      Procurement data analyst at the {b('Mission Hills (MX11)')} Oral Care plant. I design and maintain
      the team&rsquo;s internal tooling end to end — {b('serverless web apps and automations already in production')}
      {' '}that turn hours of manual spreadsheets, email chains and follow-ups into
      {' '}{b('self-service dashboards, automated alerts and one-click reports')} — plus
      {' '}{b('Snowflake/SQL → Domo pipelines')} feeding executive reporting.
    </>
  );

  const stackLabel = isEs ? 'Stack en uso' : 'Stack in use';

  const projects = colpalProjects[isEs ? 'es' : 'en'];

  return (
    <section className="relative py-20 overflow-hidden bg-primary">

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* Section header */}
        <motion.div className="flex items-center gap-4 mb-4" {...fadeUp(0)}>
          <div className="h-2 w-20 rounded-full bg-accent" />
          <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            {tagline}
          </span>
        </motion.div>
        <motion.h2
          className="text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl mb-16"
          {...fadeUp(0.08)}
        >
          {isEs ? 'Experiencia Profesional' : 'Professional Experience'}
        </motion.h2>

        {/* Main card */}
        <motion.div
          className="relative rounded-3xl border border-black/10 bg-primary-dark/60 backdrop-blur-sm overflow-hidden"
          {...fadeUp(0.14)}
        >
          {/* Top line accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-0">

            {/* Left — Logo */}
            <div className="flex flex-col items-center justify-center gap-6 p-12 lg:border-r border-black/10">
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.14 }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-2xl scale-150" />
                <div className="relative rounded-2xl bg-accent px-8 py-6 shadow-clean-lg">
                  <img
                    src={getImagePath('/work/colgate-palmolive.png')}
                    alt="Colgate-Palmolive"
                    className="h-24 w-auto object-contain brightness-0 invert"
                  />
                </div>
              </motion.div>

              <motion.div className="text-center" {...fadeUp(0.22)}>
                <p className="text-xl font-black text-foreground tracking-tight">{company}</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{period}</p>
              </motion.div>
            </div>

            {/* Right — Details */}
            <div className="flex flex-col justify-center gap-7 p-12">

              {/* Role */}
              <motion.div {...fadeUp(0.16)}>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted mb-2">
                  {roleLabel}
                </p>
                <h2 className="text-3xl font-black text-foreground leading-tight md:text-4xl">
                  {role}
                </h2>
              </motion.div>

              {/* Description */}
              <motion.p
                className="text-base leading-relaxed text-muted md:text-lg border-l-2 border-accent/40 pl-4"
                {...fadeUp(0.24)}
              >
                {description}
              </motion.p>

              {/* Stack pills */}
              <motion.div
                className="pt-5 border-t border-black/10"
                {...fadeUp(0.30)}
              >
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted mb-4">
                  {stackLabel}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {STACK.map((tool, i) => (
                    <motion.span
                      key={tool.name}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: 0.34 + i * 0.07 }}
                      className="group inline-flex items-center gap-2.5 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-bold text-foreground/85 shadow-sm hover:border-accent/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                    >
                      <tool.Icon
                        size={16}
                        style={{ color: tool.color }}
                        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                      />
                      {tool.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          className="mt-20 w-full"
          {...fadeUp(0.2)}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-2 w-12 rounded-full bg-accent" />
            <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">
              {isEs ? 'Proyectos Destacados' : 'Featured Projects'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 3) * 0.08 }}
                className="group relative flex flex-col rounded-3xl border border-black/10 bg-primary-dark/60 backdrop-blur-sm p-6 overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-clean-lg hover:-translate-y-1"
              >
                {/* Top line accent */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

                <div className="flex items-start justify-between gap-3 mb-3">
                  <h4 className="text-lg font-black text-foreground leading-snug">
                    {project.title}
                  </h4>
                  {project.featured && (
                    <span
                      className="shrink-0 rounded-full border border-accent/30 bg-accent/10 p-1.5 text-accent"
                      title={isEs ? 'Proyecto Destacado' : 'Featured Project'}
                    >
                      <FaStar className="w-3 h-3" />
                    </span>
                  )}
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
                <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center gap-2.5"
                    title="Colgate-Palmolive"
                  >
                    <span className="rounded-md bg-accent px-1.5 py-1 inline-flex">
                      <img
                        src={getImagePath('/work/colgate-palmolive.png')}
                        alt="Colgate-Palmolive"
                        className="h-4 w-auto brightness-0 invert"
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
