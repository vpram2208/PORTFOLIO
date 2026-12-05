import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0D14]/80 backdrop-blur-md transition-colors">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-sm font-bold bg-gradient-to-r from-[#0F172A] via-[#EA580C] to-[#CA8A04] dark:from-[#F8FAFC] dark:via-[#FF7A00] dark:to-[#FACC15] bg-clip-text text-transparent">
            {profileData.name}
          </p>
          <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
            {profileData.positioning} · © {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {profileData.socialLinks.map((link) => {
            const Icon =
              link.type === 'github'
                ? Github
                : link.type === 'linkedin'
                  ? Linkedin
                  : Mail;
            const iconColor =
              link.type === 'github'
                ? 'text-[#EA580C] dark:text-[#FF7A00] hover:border-[#FF7A00]/60'
                : link.type === 'linkedin'
                  ? 'text-[#0284C7] dark:text-[#38BDF8] hover:border-[#38BDF8]/60'
                  : 'text-[#CA8A04] dark:text-[#FACC15] hover:border-[#FACC15]/60';
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.type === 'email' ? undefined : '_blank'}
                rel={link.type === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={link.label}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#121624]/85 transition-colors ${iconColor}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            );
          })}

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className="group inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#121624]/85 px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] transition-colors hover:border-[#FF7A00]/50 hover:text-[#EA580C] dark:hover:text-[#FF7A00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#FF7A00] transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
