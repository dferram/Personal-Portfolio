import { useState, useEffect, useLayoutEffect, useRef, Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/I18nProvider';
import { FiMenu, FiX } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

const LANG_OPTIONS = ['es', 'en'];

export default function Navbar() {
  const { t, language, setLanguage } = useI18n();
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

        {/* Language Switcher */}
        <div className="hidden items-center justify-end lg:flex">
          <div className="flex items-center gap-1 rounded-full border border-accent/20 bg-primary-dark/70 px-1.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] shadow-sm" style={{ color: 'var(--color-header-text)' }}>
            {LANG_OPTIONS.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={`rounded-full px-3 py-1 transition duration-300 ${
                  language === lang
                    ? 'bg-accent text-white shadow-sm'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {t(`common.languageOptions.${lang}`) ?? lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="lg:hidden z-50 p-2 focus:outline-none justify-self-end"
          style={{ color: 'var(--color-header-text)' }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>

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

                {/* Mobile Language Switcher */}
                <div className="flex items-center gap-4 mt-8">
                  {LANG_OPTIONS.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setLanguage(lang);
                        // Optional: Close menu on language switch? usually better to keep open
                      }}
                      className={`rounded-full px-6 py-3 text-sm font-bold uppercase tracking-widest transition duration-300 border ${
                        language === lang
                          ? 'bg-accent text-white border-accent'
                          : 'bg-transparent text-muted border-gray-300 hover:border-foreground hover:text-foreground'
                      }`}
                    >
                      {t(`common.languageOptions.${lang}`) ?? lang.toUpperCase()}
                    </button>
                  ))}
                </div>


              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
