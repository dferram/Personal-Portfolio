// ============================================================================
// COMPONENTE: PageHeader
// Header editorial compartido por las páginas (experiencias, certificados,
// recorrido): ornamentos de regla + diamante, título con la última palabra
// acentuada en itálica + subrayado curvo, y subtítulo en muted.
// ============================================================================
import { motion } from 'framer-motion';

export default function PageHeader({ title, subtitle, className = '' }) {
  const words = title.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : null;

  return (
    <header className={`relative text-center mb-20 ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Ornamento superior: regla — diamante — regla */}
        <div className="flex items-center justify-center gap-3 mb-7">
          <span className="h-px w-12 bg-accent/50" />
          <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
          <span className="h-px w-12 bg-accent/50" />
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
          {last ? (
            <>
              {words.join(' ')}{' '}
              <span className="relative inline-block text-accent italic">
                {last}
                {/* Subrayado curvo dibujado a mano */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-[0.28em] text-accent/70"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 7 Q 25 2 50 6 T 99 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </>
          ) : (
            title
          )}
        </h1>

        {subtitle && (
          <p className="mt-6 text-base text-muted md:text-xl font-medium max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </motion.div>
    </header>
  );
}
