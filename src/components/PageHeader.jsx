// ============================================================================
// COMPONENTE: PageHeader
// Header editorial compartido por las páginas (experiencias, certificados,
// recorrido): ornamentos de regla + diamante, título con la última palabra
// acentuada en terracota + subrayado curvo, y subtítulo en muted.
// ============================================================================
import { motion } from 'framer-motion';

export default function PageHeader({ title, subtitle, className = '' }) {
  const words = title.trim().split(/\s+/);
  let head = '';
  let last;
  if (words.length > 1) {
    last = words.pop();
    head = `${words.join(' ')} `;
  } else {
    const t = words[0];
    const i = t.lastIndexOf('-');
    if (i > 0 && i < t.length - 1) {
      head = t.slice(0, i + 1);
      last = t.slice(i + 1);
    } else {
      last = t;
    }
  }

  return (
    <header className={`relative text-center mb-20 ${className}`}>
      {/* Ornamento superior: regla — diamante — regla */}
      <div className="flex items-center justify-center gap-3 mb-7">
        <motion.span
          className="h-px w-12 origin-right bg-accent/50"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        <motion.span
          className="h-1.5 w-1.5 rotate-45 bg-accent"
          initial={{ scale: 0, rotate: 45 }}
          animate={{ scale: 1, rotate: 45 }}
          transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.2 }}
        />
        <motion.span
          className="h-px w-12 origin-left bg-accent/50"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>

      <motion.h1
        className="text-4xl md:text-6xl font-black tracking-tight text-foreground"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
      >
        {last ? (
          <>
            {head}
            <span className="relative inline-block text-accent">
              {last}
              {/* Subrayado curvo dibujado a mano */}
              <svg
                className="absolute -bottom-2 left-0 w-full h-[0.28em] text-accent/70"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M1 7 Q 25 2 50 6 T 99 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut', delay: 0.55 }}
                />
              </svg>
            </span>
          </>
        ) : (
          title
        )}
      </motion.h1>

      {subtitle && (
        <motion.p
          className="mt-6 text-base text-muted md:text-xl font-medium max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.35 }}
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
}
