import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { SectionHeading } from './SectionHeading';
import { profileData } from '../data/profile';

interface ContactProps {
  visitorName: string;
  onOpenTerminal: () => void;
}

export function Contact({ visitorName, onOpenTerminal }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: browser clipboard denied; mailto link remains available
    }
  };

  const githubLink = profileData.socialLinks.find((s) => s.type === 'github');
  const linkedinLink = profileData.socialLinks.find((s) => s.type === 'linkedin');

  return (
    <AnimatedSection id="contact" ariaLabel="Contact">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          title="Contact"
          subtitle="Open to conversations around AI engineering, LLM systems, and full-stack web development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-xl bg-gradient-to-br from-[#FF7A00]/40 via-[#FACC15]/25 to-[#38BDF8]/40 p-[1px] shadow-[0_8px_40px_rgba(255,122,0,0.08)]"
          >
            <div className="rounded-[11px] bg-white/90 dark:bg-[#121624]/85 p-6 sm:p-8 backdrop-blur-2xl transition-colors">
              <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {visitorName ? `Let's build together, ${visitorName}` : 'Summon a Collaboration'}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed max-w-xl">
                If you are building websites, AI-powered web applications, agentic workflows, or backend systems that need full-stack development and deployment, reach out directly by email or connect online.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.a
                  href={`mailto:${profileData.email}`}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#FF7A00] via-[#F97316] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#0B0D14] shadow-[0_0_24px_rgba(255,122,0,0.28)] transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </motion.a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#0B0D14]/85 px-4 py-2.5 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:hover:text-[#38BDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedEmail ? (
                      <motion.span
                        key="copied"
                        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center gap-2 text-[#0284C7] dark:text-[#38BDF8]"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied Email</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="h-4 w-4 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onOpenTerminal}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-4 py-2.5 font-mono text-xs font-medium text-[#0369A1] dark:text-[#BAE6FD] transition-colors hover:bg-[#38BDF8]/25"
                >
                  <Terminal className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span>Sage AI Console</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#121624]/85 p-6 backdrop-blur-2xl divide-y divide-slate-200 dark:divide-white/10 transition-colors"
          >
            <div className="pb-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C] dark:text-[#FF7A00]">
                Email
              </span>
              <a
                href={`mailto:${profileData.email}`}
                className="mt-1 flex items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#EA580C] dark:hover:text-[#FF7A00] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#CA8A04] dark:text-[#FACC15]" aria-hidden="true" />
                <span>{profileData.email}</span>
              </a>
            </div>

            <div className="py-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                Location
              </span>
              <div className="mt-1 flex items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                <MapPin className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>{profileData.location}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              {githubLink && (
                <motion.a
                  href={githubLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#FF7A00]/35 bg-[#FF7A00]/12 px-4 py-2 text-xs font-medium text-[#C2410C] dark:text-[#FDE68A] transition-colors hover:border-[#FF7A00] hover:bg-[#FF7A00]/22"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </motion.a>
              )}

              {linkedinLink && (
                <motion.a
                  href={linkedinLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-4 py-2 text-xs font-medium text-[#0369A1] dark:text-[#BAE6FD] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/22"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
