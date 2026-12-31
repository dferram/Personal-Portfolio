import { Fragment, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getImagePath } from '@/utils/paths';
import SkeletonImage from '@/components/ui/SkeletonImage';

// Capas de "portfolio", de la más lejana a la más cercana. `spread` es cuánto
// crece cada una al hacer scroll: valores distintos dan la profundidad.
const PORTFOLIO_LAYERS = [
  { fontSize: 'clamp(5rem, 24vw, 26rem)', opacity: 0.12, y: '-35%', spread: 1.35 },
  { fontSize: 'clamp(4.5rem, 22vw, 24rem)', opacity: 0.25, y: '-15%', spread: 1.26 },
  { fontSize: 'clamp(4rem, 20vw, 22rem)', opacity: 0.45, y: '-5%', spread: 1.18 },
  { fontSize: 'clamp(3.5rem, 18vw, 20rem)', opacity: 0.65, y: '0%', spread: 1.1 },
  { fontSize: 'clamp(3rem, 16vw, 18rem)', opacity: 1, y: '2%', spread: 1.18 },
];

function PortfolioLayer({ layer, index, progress }) {
  const scale = useTransform(progress, [0, 0.4], [1, layer.spread]);
  return (
    <motion.span
      className="absolute font-black leading-none"
      style={{
        fontSize: layer.fontSize,
        color: `var(--color-hero-layer-${index + 1})`,
        opacity: layer.opacity,
        letterSpacing: '-0.05em',
        translateY: layer.y,
        scale,
      }}
    >
      &ldquo;portfolio&rdquo;
    </motion.span>
  );
}

export default function Hero() {
  const { t, language } = useI18n();
  const isEs = language === 'es';

  const title = t('hero.title');
  const subtitle = t('hero.subtitle');

  const [firstName, ...rest] = (title ?? 'Fernando Ramírez').split(' ');
  const lastName = rest.join(' ');
  const subtitleParts = (subtitle ?? '')
    .split(/[·|]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Dos pantallas en secuencia: "portfolio" termina de salir antes de que entre el nombre
  const portfolioOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const infoOpacity = useTransform(scrollYProgress, [0.4, 0.72], [0, 1]);
  const infoY = useTransform(scrollYProgress, [0.4, 0.72], [48, 0]);
  // Los enlaces no deben recibir clic ni foco mientras son invisibles
  const ctaVisibility = useTransform(scrollYProgress, (v) => (v > 0.5 ? 'visible' : 'hidden'));

  return (
    <div id="inicio" ref={heroRef} className="relative">
      <div
        className="sticky top-0 flex min-h-screen w-full flex-col overflow-hidden bg-primary"
        style={{ minHeight: '100svh' }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-portfolio"
          style={{ opacity: portfolioOpacity }}
          aria-hidden="true"
        >
          {PORTFOLIO_LAYERS.map((layer, i) => (
            <PortfolioLayer key={layer.fontSize} layer={layer} index={i} progress={scrollYProgress} />
          ))}
        </motion.div>

        <motion.div
          className="relative flex flex-1 flex-col pt-16"
          style={{ opacity: infoOpacity, y: infoY }}
        >
          {/* Dot-field texture, vignette-masked */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(color-mix(in srgb, var(--color-foreground) 13%, transparent) 1.1px, transparent 1.1px)',
              backgroundSize: '26px 26px',
              maskImage:
                'radial-gradient(ellipse 78% 70% at 50% 42%, black 18%, transparent 74%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 78% 70% at 50% 42%, black 18%, transparent 74%)',
            }}
          />

          {/* Main content column */}
          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-8 md:px-10">

            {/* Current role */}
            <div className="mb-6 flex items-center gap-4 md:mb-8">
              <span className="flex shrink-0 items-center rounded-md bg-accent px-2.5 py-1.5">
                <SkeletonImage
                  src={getImagePath('/work/colgate-palmolive.png')}
                  alt="Colgate-Palmolive"
                  wrapperClassName="flex items-center justify-center"
                  className="h-4 w-auto object-contain brightness-0 invert md:h-5"
                  minWidth={40}
                />
              </span>
              <p className="text-base font-semibold text-foreground-light md:text-xl">
                {isEs
                  ? 'Intern Procurement Data Analyst en '
                  : 'Intern Procurement Data Analyst at '}
                <span className="font-bold text-accent">Colgate-Palmolive</span>
              </p>
            </div>

            {/* Name — Space Grotesk apilado, apellido solo contorneado */}
            <h1 className="font-grotesk text-[clamp(3.4rem,min(11vw,19svh),9.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-foreground">
              <span className="block">{firstName}</span>
              <span className="text-outline-accent block">{lastName}</span>
            </h1>

            {/* Role + CTAs */}
            <div className="mt-7 flex flex-col gap-6 border-t border-black/10 pt-6 md:mt-9 md:flex-row md:items-center md:justify-between">
              <h2 className="text-base font-bold uppercase tracking-[0.14em] text-foreground-light md:text-lg">
                {subtitleParts.map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && <span className="mx-2 text-accent">·</span>}
                    {part}
                  </Fragment>
                ))}
              </h2>
              <motion.div className="flex flex-wrap gap-3" style={{ visibility: ctaVisibility }}>
                <Link
                  to={{ pathname: '/', hash: '#proyectos' }}
                  className="rounded-full border border-accent bg-accent px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:border-accent-dark hover:bg-accent-dark"
                >
                  {t('common.viewProjects')}
                </Link>
                <Link
                  to={{ pathname: '/', hash: '#contacto' }}
                  className="rounded-full border border-accent/40 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-accent transition-colors duration-300 hover:border-accent hover:bg-accent/10"
                >
                  {t('contact.tag')}
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Bottom meta bar */}
          <div className="relative border-t border-black/10">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.25em] text-muted md:px-10 md:text-[11px]">
              <span>{isEs ? 'México' : 'Mexico'}</span>
              <span>©{new Date().getFullYear()}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recorrido de scroll durante el que la pantalla queda fija */}
      <div aria-hidden="true" style={{ height: '100svh' }} />
    </div>
  );
}
