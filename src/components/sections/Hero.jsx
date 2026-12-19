import { Fragment, useRef } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getImagePath } from '@/utils/paths';
import SkeletonImage from '@/components/ui/SkeletonImage';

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

  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // --- Portfolio layers: fade out + scale up as user scrolls [0 → 0.55] ---
  const portfolioOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const portfolioScale   = useTransform(scrollYProgress, [0, 0.55], [1, 1.18]);

  // Layer-specific spread: each layer scales slightly differently for depth
  const layer1Scale = useTransform(scrollYProgress, [0, 0.55], [1, 1.35]);
  const layer2Scale = useTransform(scrollYProgress, [0, 0.55], [1, 1.26]);
  const layer3Scale = useTransform(scrollYProgress, [0, 0.55], [1, 1.18]);
  const layer4Scale = useTransform(scrollYProgress, [0, 0.55], [1, 1.10]);

  // --- Personal info: fade in + rise up as user scrolls [0.35 → 0.75] ---
  const infoOpacity = useTransform(scrollYProgress, [0.35, 0.72], [0, 1]);
  const infoY       = useTransform(scrollYProgress, [0.35, 0.72], [48, 0]);

  return (
    /*
     * Scroll track — 200vh gives enough room for the sticky animation to play.
     * The sticky child stays pinned for the full extra 100vh scroll distance.
     */
    <div
      id="inicio"
      ref={trackRef}
      className="relative"
      style={{ height: '200vh' }}
    >
      {/* Sticky viewport-filling canvas */}
      <div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-primary"
      >

        {/* ── LAYER: "portfolio" title stack (exits on scroll) ── */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-portfolio"
          style={{ opacity: portfolioOpacity }}
          aria-hidden="true"
        >
          {/* Back-most ghost */}
          <motion.span
            className="absolute font-black leading-none"
            style={{
              fontSize: 'clamp(5rem, 24vw, 26rem)',
              color: 'var(--color-hero-layer-1)',
              opacity: 0.12,
              letterSpacing: '-0.05em',
              translateY: '-35%',
              scale: layer1Scale,
            }}
          >
            &ldquo;portfolio&rdquo;
          </motion.span>

          <motion.span
            className="absolute font-black leading-none"
            style={{
              fontSize: 'clamp(4.5rem, 22vw, 24rem)',
              color: 'var(--color-hero-layer-2)',
              opacity: 0.25,
              letterSpacing: '-0.05em',
              translateY: '-15%',
              scale: layer2Scale,
            }}
          >
            &ldquo;portfolio&rdquo;
          </motion.span>

          <motion.span
            className="absolute font-black leading-none"
            style={{
              fontSize: 'clamp(4rem, 20vw, 22rem)',
              color: 'var(--color-hero-layer-3)',
              opacity: 0.45,
              letterSpacing: '-0.05em',
              translateY: '-5%',
              scale: layer3Scale,
            }}
          >
            &ldquo;portfolio&rdquo;
          </motion.span>

          <motion.span
            className="absolute font-black leading-none"
            style={{
              fontSize: 'clamp(3.5rem, 18vw, 20rem)',
              color: 'var(--color-hero-layer-4)',
              opacity: 0.65,
              letterSpacing: '-0.05em',
              scale: layer4Scale,
            }}
          >
            &ldquo;portfolio&rdquo;
          </motion.span>

          {/* Foreground sharp text */}
          <motion.span
            className="absolute font-black leading-none"
            style={{
              fontSize: 'clamp(3rem, 16vw, 18rem)',
              color: 'var(--color-hero-layer-5)',
              opacity: 1,
              letterSpacing: '-0.03em',
              translateY: '2%',
              scale: portfolioScale,
            }}
          >
            &ldquo;portfolio&rdquo;
          </motion.span>

        </motion.div>

        {/* ── LAYER: Personal info — editorial layout (enters on scroll) ── */}
        <motion.div
          className="relative z-10 flex h-full w-full flex-col"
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
          {/* Soft accent glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-44 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-52 left-[-12%] h-[420px] w-[420px] rounded-full bg-accent/[0.07] blur-[120px]"
          />

          {/* Main content column */}
          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 md:px-10">

            {/* Current-role eyebrow */}
            <div className="mb-8 flex items-center gap-4 md:mb-10">
              <span className="flex items-center rounded-md bg-accent px-2.5 py-1.5">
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
            <h1 className="font-grotesk text-[clamp(3.4rem,11vw,9.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-foreground">
              <span className="block">{firstName}</span>
              <span className="text-outline-accent block">{lastName}</span>
            </h1>

            {/* Role */}
            <div className="mt-9 border-t border-black/10 dark:border-white/10 pt-7 md:mt-12">
              <h2 className="text-base font-bold uppercase tracking-[0.14em] text-foreground-light md:text-lg">
                {subtitleParts.map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && <span className="mx-2 text-accent">·</span>}
                    {part}
                  </Fragment>
                ))}
              </h2>
            </div>
          </div>

          {/* Bottom meta bar */}
          <div className="relative border-t border-black/10 dark:border-white/10">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.25em] text-muted md:px-10 md:text-[11px]">
              <span>{isEs ? 'México' : 'Mexico'}</span>
              <span>©{new Date().getFullYear()}</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
