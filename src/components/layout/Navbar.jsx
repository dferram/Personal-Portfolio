import { useState, useEffect, useLayoutEffect, useRef, Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/I18nProvider';
import { useTheme } from '@/context/ThemeContext';
import { FiMenu, FiX, FiSun, FiMoon, FiSettings } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

const LANG_OPTIONS = ['es', 'en'];

const SettingsMenu = () => {
  const { t, language, setLanguage } = useI18n();
  const { isDark, toggleDarkMode } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const s = t('common.settings') ?? {};

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const segmentedBtn = (active) =>
    `flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors duration-200 ${
      active ? 'bg-accent text-white shadow-sm' : 'text-muted hover:text-foreground'
    }`;

  return (
    <div className="relative z-50" ref={ref}>
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={s.label ?? 'Ajustes'}
        aria-expanded={open}
        title={s.label ?? 'Ajustes'}
        animate={{ rotate: open ? 60 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/20 bg-primary-dark/70 shadow-sm transition-colors duration-300 hover:text-accent"
        style={{ color: 'var(--color-header-text)' }}
      >
        <FiSettings size={15} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute right-0 top-[calc(100%+10px)] w-60 origin-top-right rounded-2xl border border-accent/20 p-4 shadow-clean-lg backdrop-blur-xl"
            style={{ backgroundColor: 'var(--color-header-bg)' }}
          >
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              {s.appearance ?? 'Apariencia'}
            </p>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-black/10 bg-black/[0.03] p-1 dark:border-white/10 dark:bg-white/[0.05]">
              <button
                type="button"
                onClick={() => isDark && toggleDarkMode()}
                aria-pressed={!isDark}
                className={segmentedBtn(!isDark)}
              >
                <FiSun size={13} /> {s.light ?? 'Claro'}
              </button>
              <button
                type="button"
                onClick={() => !isDark && toggleDarkMode()}
                aria-pressed={isDark}
                className={segmentedBtn(isDark)}
              >
                <FiMoon size={13} /> {s.dark ?? 'Oscuro'}
              </button>
            </div>

            <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              {s.language ?? 'Idioma'}
            </p>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-black/10 bg-black/[0.03] p-1 dark:border-white/10 dark:bg-white/[0.05]">
              {LANG_OPTIONS.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  className={segmentedBtn(language === lang)}
                >
                  {t(`common.languageOptions.${lang}`) ?? lang.toUpperCase()}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Navbar() {
  const { t } = useI18n();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const brand = t('common.brand') ?? 'Portfolio';
  const links = t('navbar.links') ?? [];
  const location = useLocation();
  const prevPathRef = useRef(null);

  const [activeSection, setActiveSection] = useState(location.hash || '#inicio');

  // Hero visibility gate:
  // The Hero track is 200vh. Personal info finishes revealing at scrollYProgress=0.72
  // → absolute threshold = 200vh * 0.72 = 144vh = window.innerHeight * 1.44
  // Navbar is hidden below that threshold only on the home route.
  // Initialize synchronously so there is zero flash on first paint.
  const [navVisible, setNavVisible] = useState(() => {
    if (location.pathname !== '/') return true;
    return window.scrollY >= window.innerHeight * 1.44;
  });

  useEffect(() => {
    if (location.pathname !== '/') {
      setNavVisible(true);
      return;
    }

    // On SPA navigation to '/', snap to correct state before scroll listener fires
    setNavVisible(window.scrollY >= window.innerHeight * 1.44);

    const onScroll = () => {
      setNavVisible(window.scrollY >= window.innerHeight * 1.44);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Spy scroll
  useEffect(() => {
    if (location.pathname !== '/') return;
    
    const handleScroll = () => {
      const sections = ['inicio', 'sobre-mí', 'proyectos', 'contacto'];

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
      if (atBottom) {
        if (activeSection !== '#contacto') setActiveSection('#contacto');
        return;
      }

      let current = '';
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= 100) {
            current = `#${sections[i]}`;
            break;
          }
        }
      }
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, activeSection]);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Salto a anchors del home. useLayoutEffect: al venir de otra página el salto
  // se aplica antes del primer frame — la página "nace" ya en la sección, sin
  // mostrar el hero un instante y bajar. Ya estando en home → scroll suave.
  useLayoutEffect(() => {
    const cameFromOtherPage = prevPathRef.current !== location.pathname;
    prevPathRef.current = location.pathname;
    if (location.pathname !== '/' || !location.hash) return;
    const targetId = location.hash.slice(1);
    if (!targetId) return;

    // Reintentos: el home recién montado sigue cargando imágenes lazy y el
    // layout se desplaza — un solo scroll suele quedar corto. Solo re-scrollea
    // si el elemento sigue lejos de su posición (no jala al usuario si ya se movió).
    const instantJump = (el) => {
      // 'auto' + scroll-behavior temporalmente desactivado = instantáneo en
      // cualquier navegador ('instant' como opción no lo soporta Safari).
      const root = document.documentElement;
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      el.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = prev;
    };
    const tryScroll = () => {
      const section = document.getElementById(targetId);
      if (!section) return;
      if (Math.abs(section.getBoundingClientRect().top - 80) > 120) {
        if (cameFromOtherPage) instantJump(section);
        else section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    tryScroll();
    const t1 = setTimeout(tryScroll, 400);
    const t2 = setTimeout(tryScroll, 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [location]);

  return (
    <motion.nav
      className="fixed top-0 w-full backdrop-blur border-b z-50 shadow-clean"
      initial={{ opacity: navVisible ? 1 : 0, y: navVisible ? 0 : -24 }}
      animate={{ opacity: navVisible ? 1 : 0, y: navVisible ? 0 : -24 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        backgroundColor: 'var(--color-header-bg)',
        borderColor: 'var(--color-header-border)',
        pointerEvents: navVisible ? 'auto' : 'none',
      }}
    >
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center px-4 py-3 md:px-8">
        <Link
          to={{ pathname: '/', hash: '#inicio' }}
          onClick={() => {
            // Ya en home con hash igual → la navegación no dispara el efecto
            // de anchors; cubrir el scroll al tope aquí.
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="w-max text-xl font-extrabold tracking-tight transition-colors z-50"
          style={{ color: 'var(--color-header-text)' }}
        >
          {brand}<span className="text-accent">.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center lg:flex">
          <div className="flex items-center gap-1 rounded-full border border-accent/20 bg-primary-dark/70 px-2 py-1.5 shadow-sm">
            {/* Separación semántica: anchors de home | páginas | contacto (CTA) */}
            {(() => {
              const firstPageIdx = links.findIndex((l) => !(l.href ?? '').startsWith('#'));
              return links.map((item, i) => {
                const label = item.label ?? item;
                const href = item.href ?? `#${String(label).toLowerCase().replace(' ', '-')}`;
                const isAnchor = href.startsWith('#');
                const hash = isAnchor ? href : undefined;

                const isActive = isAnchor
                  ? location.pathname === '/' && activeSection === hash
                  : location.pathname === href || location.pathname.startsWith(href + '/');

                const isCta = i === links.length - 1;
                const commonClasses = isCta
                  ? 'relative rounded-full px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 ease-out bg-accent text-white hover:bg-accent-dark shadow-sm'
                  : 'relative rounded-full px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ease-out hover:text-accent';
                const linkStyle = isCta
                  ? undefined
                  : { color: isActive ? 'var(--color-accent)' : 'var(--color-header-text)' };

                const destination = isAnchor ? { pathname: '/', hash } : href;

                const handleClick = (event) => {
                  if (!isAnchor) return;
                  const targetId = hash?.slice(1);
                  if (!targetId) return;

                  if (location.pathname === '/') {
                    event.preventDefault();
                    const section = document.getElementById(targetId);
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      window.history.replaceState(null, '', hash ?? '#');
                      setActiveSection(hash);
                    }
                  }
                };

                return (
                  <Fragment key={label}>
                    {i === firstPageIdx && (
                      <span className="mx-1 h-4 w-px bg-accent/30" aria-hidden="true" />
                    )}
                    <Link to={destination} className={commonClasses} style={linkStyle} onClick={handleClick}>
                      {isActive && !isCta && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-full bg-accent/15 border border-accent/30"
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </Link>
                  </Fragment>
                );
              });
            })()}
          </div>

        </div>

        {/* Settings (idioma + apariencia) + Mobile Toggle */}
        <div className="flex items-center justify-end gap-1">
          <SettingsMenu />
          <button
            className="lg:hidden z-50 p-2 focus:outline-none"
            style={{ color: 'var(--color-header-text)' }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center gap-8 lg:hidden shadow-lg"
              style={{ backgroundColor: 'var(--color-header-bg)', paddingTop: '80px' }}
            >
              <div className="flex flex-col items-center gap-8 w-full px-6">
                {links.map((item, i) => {
                  const label = item.label ?? item;
                  const href = item.href ?? `#${String(label).toLowerCase().replace(' ', '-')}`;
                  const isAnchor = href.startsWith('#');
                  const hash = isAnchor ? href : undefined;
                  const destination = isAnchor ? { pathname: '/', hash } : href;
                  const isFirstPage = i === links.findIndex((l) => !(l.href ?? '').startsWith('#'));

                  const isActive = isAnchor
                    ? location.pathname === '/' && activeSection === hash
                    : location.pathname === href || location.pathname.startsWith(href + '/');

                  const handleClick = (event) => {
                    setIsMenuOpen(false); // Close menu
                    if (!isAnchor) return;
                    const targetId = hash?.slice(1);
                    if (!targetId) return;

                    if (location.pathname === '/') {
                      event.preventDefault();
                      const section = document.getElementById(targetId);
                      if (section) {
                        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        window.history.replaceState(null, '', hash ?? '#');
                        setActiveSection(hash);
                      }
                    }
                  };

                  return (
                    <Fragment key={label}>
                      {isFirstPage && (
                        <span className="h-px w-24 bg-accent/30" aria-hidden="true" />
                      )}
                      <Link
                        to={destination}
                        className="text-2xl font-bold uppercase tracking-widest hover:text-accent transition-colors relative py-1"
                        style={{ color: isActive ? 'var(--color-accent)' : 'var(--color-header-text)' }}
                        onClick={handleClick}
                      >
                        {label}
                      </Link>
                    </Fragment>
                  );
                })}


              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
