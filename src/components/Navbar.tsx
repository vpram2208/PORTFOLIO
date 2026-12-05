import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { profileData } from '../data/profile';
import type { ThemeMode } from '../hooks/useTheme';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Jutsu Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Missions' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenTerminal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? undefined : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#0B0D14]/85 backdrop-blur-xl border-b border-slate-200 dark:border-[#FF7A00]/20 shadow-[0_4px_30px_rgba(255,122,0,0.08)]'
          : 'bg-white/65 dark:bg-[#0B0D14]/60 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <motion.a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-md"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-[#FF7A00] via-[#FACC15] to-[#38BDF8] p-[1.5px] shadow-[0_0_18px_rgba(255,122,0,0.35)]">
            <span className="flex h-full w-full items-center justify-center rounded-[5px] bg-white dark:bg-[#0B0D14] text-xs font-mono font-semibold text-[#EA580C] dark:text-[#FF7A00] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors">
              {profileData.monogram}
            </span>
          </span>
          <span className="font-display text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
            {profileData.name}
          </span>
        </motion.a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative px-3 py-1.5 text-[13px] font-medium transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] ${
                  isActive
                    ? 'text-[#EA580C] dark:text-[#FF7A00]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-md bg-gradient-to-r from-[#FF7A00]/15 via-[#FACC15]/10 to-[#38BDF8]/15 border border-[#FF7A00]/40 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}

          {/* Light / Dark Mode Toggle */}
          <motion.button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-[#0F172A] dark:text-[#F8FAFC] transition-colors hover:border-[#FF7A00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenTerminal}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="ml-1.5 inline-flex items-center gap-1.5 rounded-md border border-[#FF7A00]/45 bg-[#FF7A00]/15 px-3 py-1.5 font-mono text-[11px] font-medium text-[#C2410C] dark:text-[#FDE68A] backdrop-blur-md transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-[#0284C7] dark:hover:text-[#7DD3FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />
            <span>Sage AI</span>
            <kbd className="hidden xl:inline rounded bg-black/10 dark:bg-white/10 px-1 text-[10px]">
              Ctrl K
            </kbd>
          </motion.button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/5 text-[#0F172A] dark:text-[#F8FAFC]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open interactive Sage AI console"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#FF7A00]/45 bg-[#FF7A00]/15 px-2.5 text-xs font-mono text-[#C2410C] dark:text-[#FDE68A]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />
            <span>Sage AI</span>
          </button>

          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/5 text-[#0F172A] dark:text-[#F8FAFC] backdrop-blur-md hover:border-[#FF7A00]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#121624]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-6xl px-5 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FF7A00]/20 to-[#38BDF8]/15 text-[#EA580C] dark:text-[#FF7A00]'
                        : 'text-[#334155] dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
                    )}
                  </motion.a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
