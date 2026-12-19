import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search } from 'lucide-react';
import { navigation } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';
import AccentPicker from './AccentPicker';

// Show the platform-correct modifier in the ⌘K hint chip.
const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');

const EASE = [0.22, 1, 0.36, 1];

const Brand = ({ onClick }) => (
  <a
    href="#home"
    onClick={onClick}
    aria-label="Muhammad Umer Akmal — home"
    className="flex items-center gap-2.5 shrink-0 group"
  >
    <span className="grid place-items-center w-8 h-8 rounded-lg bg-primary text-primary-fg headline-display text-sm leading-none transition-transform duration-300 group-hover:rotate-[-6deg]">
      UA
    </span>
    <span className="font-display font-extrabold tracking-tight text-sm sm:text-[15px] uppercase">
      Umer Akmal
    </span>
    <span className="hidden xl:block h-4 w-px bg-foreground/20" aria-hidden="true" />
    <span className="hidden xl:block text-[10px] uppercase tracking-[0.24em] text-muted">
      AI · Full-Stack
    </span>
  </a>
);

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      setIsScrolled(window.scrollY > 24);

      // Update active section based on scroll position
      const sections = navigation.map((item) => item.href.replace('#', ''));
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    // Coalesce scroll events into one update per animation frame.
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile sheet if the viewport grows into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => {
      if (e.matches) setIsMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Lock background scroll while the mobile menu is open, handle Escape,
  // move focus into the panel, and trap Tab inside it.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const panel = menuPanelRef.current;
    panel?.querySelector('a[href]')?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key === 'Tab' && panel) {
        const focusables = panel.querySelectorAll('a[href], button');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href) => {
    const wasOpen = isMobileMenuOpen;
    setIsMobileMenuOpen(false);
    const scroll = () =>
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (wasOpen) {
      // Wait for the scroll lock to release before scrolling.
      setTimeout(scroll, 80);
    } else {
      scroll();
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      {/* ── Desktop header ─────────────────────────────────────────────── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 hidden lg:block transition-all duration-300 ${
          isScrolled
            ? 'bg-background/75 backdrop-blur-xl border-b border-foreground/10 py-3'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <motion.nav
          aria-label="Primary"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-[1320px] mx-auto px-8 flex items-center justify-between gap-4"
        >
          <Brand
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
          />

          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative px-2.5 xl:px-3.5 py-2 rounded-full text-[12.5px] font-medium transition-colors ${
                      isActive ? 'text-foreground' : 'text-foreground/55 hover:text-foreground'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
              aria-label="Open command palette"
              title={`Command palette (${isMac ? '⌘' : 'Ctrl'} + K)`}
              className="grid place-items-center w-10 h-10 rounded-full border border-foreground/15 text-foreground/70 hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Search size={16} aria-hidden="true" />
            </button>
            <AccentPicker className="w-10 h-10 rounded-full border border-foreground/15 hover:border-primary/50" />
            <ThemeToggle className="w-10 h-10 rounded-full border border-foreground/15 hover:border-primary/50" />
          </div>
        </motion.nav>
      </header>

      {/* ── Mobile header ──────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 lg:hidden flex items-center justify-between gap-3 px-4 py-3 bg-background/75 backdrop-blur-xl border-b border-foreground/10"
      >
        <Brand
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
        />
        <div className="flex items-center gap-2">
          <AccentPicker className="w-11 h-11 rounded-full border border-foreground/15" />
          <ThemeToggle className="w-11 h-11 rounded-full border border-foreground/15" />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="grid place-items-center w-11 h-11 rounded-full border border-foreground/15 text-foreground"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* ── Mobile menu sheet ──────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              ref={menuPanelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute inset-x-3 top-[4.75rem] glass rounded-2xl border border-foreground/10 p-3 glow-soft max-h-[calc(100svh-6rem)] overflow-y-auto"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE }}
            >
              <motion.ul
                className="flex flex-col"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}
              >
                {navigation.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <motion.li
                      key={item.name}
                      variants={{
                        hidden: { opacity: 0, x: -12 },
                        show: { opacity: 1, x: 0 },
                      }}
                    >
                      <a
                        href={item.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground/75 hover:text-foreground hover:bg-foreground/5'
                        }`}
                      >
                        {item.name}
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </motion.ul>
              <div className="mt-2 pt-2 border-t border-foreground/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent('open-command-palette'));
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm text-muted hover:text-foreground hover:bg-foreground/5 transition-colors"
                >
                  <span>Command palette</span>
                  <kbd className="px-2 py-1 rounded-md bg-surface border border-foreground/10 font-sans text-xs">
                    {isMac ? '⌘' : 'Ctrl'} K
                  </kbd>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
