import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';
import { ClientGreeting } from './ClientGreeting';
import { HeroInteractiveCore } from './HeroInteractiveCore';

interface HeroProps {
  visitorName: string;
  onVisitorNameChange: (name: string) => void;
  onOpenTerminal: () => void;
}

const FOCUS_TAG_STYLES = [
  'border-[#FF7A00]/40 bg-[#FF7A00]/12 text-[#C2410C] dark:text-[#FDBA74]',
  'border-[#38BDF8]/40 bg-[#38BDF8]/12 text-[#0369A1] dark:text-[#7DD3FC]',
  'border-[#FACC15]/50 bg-[#FACC15]/15 text-[#A16207] dark:text-[#FEF08A]',
  'border-[#EF4444]/40 bg-[#EF4444]/12 text-[#B91C1C] dark:text-[#FCA5A5]',
];

export function Hero({
  visitorName,
  onVisitorNameChange,
  onOpenTerminal,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const nameWords = profileData.name.split(' ');

  const renderSocialIcon = (type: 'github' | 'linkedin' | 'email') => {
    switch (type) {
      case 'github':
        return <Github className="h-4 w-4 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />;
      case 'email':
      default:
        return <Mail className="h-4 w-4 text-[#CA8A04] dark:text-[#FACC15]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <ClientGreeting
          visitorName={visitorName}
          onVisitorNameChange={onVisitorNameChange}
          onOpenTerminal={onOpenTerminal}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A00]/50 via-[#FACC15]/45 to-[#38BDF8]/50 p-[1px] mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 dark:bg-[#0B0D14]/90 px-3.5 py-1 text-xs font-mono text-[#0F172A] dark:text-[#FDE68A] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
                <span>{profileData.positioning}</span>
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-[1.08]">
              {nameWords.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden mr-3 last:mr-0 align-bottom">
                  <motion.span
                    initial={prefersReducedMotion ? { opacity: 1 } : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      idx === 2
                        ? 'bg-gradient-to-r from-[#EA580C] to-[#CA8A04] dark:from-[#FF7A00] dark:to-[#FACC15] bg-clip-text text-transparent'
                        : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-lg sm:text-xl font-semibold bg-gradient-to-r from-[#0284C7] via-[#EA580C] to-[#CA8A04] dark:from-[#38BDF8] dark:via-[#FF7A00] dark:to-[#FACC15] bg-clip-text text-transparent"
            >
              {profileData.headlineRole}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl rounded-xl border border-slate-200 dark:border-[#FF7A00]/20 bg-white/80 dark:bg-[#121624]/70 p-4 text-base sm:text-[17px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed backdrop-blur-xl"
            >
              {profileData.heroStatement}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReducedMotion ? 0 : 0.06,
                    delayChildren: 0.46,
                  },
                },
              }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {profileData.heroFocusTags.map((tag, idx) => (
                <motion.span
                  key={tag}
                  variants={{
                    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.95 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { type: 'spring', stiffness: 300, damping: 24 },
                    },
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs backdrop-blur-md transition-transform ${
                    FOCUS_TAG_STYLES[idx % FOCUS_TAG_STYLES.length]
                  }`}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                className="group inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#FF7A00] via-[#F97316] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#0B0D14] shadow-[0_0_28px_rgba(255,122,0,0.3)] transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
              >
                <span>Explore Missions</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenTerminal}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-4 py-2.5 font-mono text-xs font-medium text-[#0284C7] dark:text-[#7DD3FC] backdrop-blur-xl transition-colors hover:bg-[#38BDF8]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <Terminal className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>Sage AI Console</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.68 }}
              className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-5"
            >
              {profileData.socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.type === 'email' ? undefined : '_blank'}
                  rel={link.type === 'email' ? undefined : 'noopener noreferrer'}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] transition-colors hover:text-[#0F172A] dark:hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-sm"
                >
                  {renderSocialIcon(link.type)}
                  <span>
                    {link.type === 'email' ? profileData.email : link.label}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroInteractiveCore />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
