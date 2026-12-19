import { motion } from 'framer-motion';

// Ítem minimal para tecnologías/skills: ícono + label, sin pill ni fondo.
// El contenedor decide la estructura (grid con divisores, flex-wrap, etc).
export default function TechChip({ name, icon, className = '', ...props }) {
  return (
    <motion.span
      {...props}
      className={`group inline-flex min-w-0 items-center gap-2.5 py-1.5 transition-colors duration-300 ${className}`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-foreground/70 transition-all duration-300 group-hover:scale-110 group-hover:text-accent">
        {icon}
      </span>
      <span className="truncate text-sm font-bold text-foreground/80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent">
        {name}
      </span>
    </motion.span>
  );
}
