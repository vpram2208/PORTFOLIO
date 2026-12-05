import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Briefcase } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { SectionHeading } from './SectionHeading';
import { experienceList } from '../data/experience';

const CONTRIBUTION_ACCENTS = [
  'bg-[#FF7A00]',
  'bg-[#38BDF8]',
  'bg-[#FACC15]',
];

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });

  return (
    <AnimatedSection id="experience" ariaLabel="Professional Experience">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          title="Experience"
          subtitle="Production engineering work building AI agents, event-driven messaging, and full-stack integrations."
        />

        <div ref={containerRef} className="relative sm:pl-10 space-y-8">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-3 top-2 bottom-2 w-px bg-slate-300 dark:bg-white/10"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="hidden sm:block absolute left-3 top-2 bottom-2 w-[2px] -translate-x-[0.5px] origin-top bg-gradient-to-b from-[#FF7A00] via-[#FACC15] to-[#38BDF8]"
            />
          )}

          {experienceList.map((item) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-xl bg-gradient-to-br from-[#FF7A00]/35 via-[#FACC15]/20 to-[#38BDF8]/35 p-[1px] shadow-[0_8px_40px_rgba(255,122,0,0.08)]"
            >
              <div className="relative rounded-[11px] bg-white/90 dark:bg-[#121624]/85 p-6 sm:p-8 backdrop-blur-2xl transition-colors">
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? undefined : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="hidden sm:flex absolute -left-[35px] top-8 h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#FF7A00] bg-white dark:bg-[#0B0D14] shadow-[0_0_12px_rgba(255,122,0,0.75)]"
                />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-start gap-3.5">
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { rotate: -6, scale: 1.06 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF7A00]/45 bg-gradient-to-br from-[#FF7A00]/20 to-[#FACC15]/15 text-[#EA580C] dark:text-[#FF7A00]"
                    >
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold bg-gradient-to-r from-[#EA580C] to-[#CA8A04] dark:from-[#FF7A00] dark:to-[#FACC15] bg-clip-text text-transparent mt-0.5">
                        {item.company}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex self-start items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-3 py-1 font-mono text-xs text-[#0369A1] dark:text-[#BAE6FD]">
                    {!prefersReducedMotion && (
                      <motion.span
                        animate={{ opacity: [1, 0.35, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
                      />
                    )}
                    {item.duration}
                  </span>
                </div>

                <p className="mt-5 text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  {item.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {item.contributions.map((contrib, idx) => (
                    <motion.div
                      key={contrib.title}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 22,
                        delay: idx * 0.06,
                      }}
                      whileHover={prefersReducedMotion ? undefined : { y: -3, borderColor: 'rgba(255,122,0,0.45)' }}
                      className="group rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#0B0D14]/85 p-4 backdrop-blur-md transition-colors"
                    >
                      <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1.5 flex items-center gap-2 group-hover:text-[#EA580C] dark:group-hover:text-[#FF7A00] transition-colors">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            CONTRIBUTION_ACCENTS[idx % CONTRIBUTION_ACCENTS.length]
                          }`}
                        />
                        <span>{contrib.title}</span>
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        {contrib.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] mr-1">
                    Stack:
                  </span>
                  {item.technologies.map((tech, idx) => (
                    <motion.span
                      key={tech}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -1.5, scale: 1.04 }}
                      className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-2.5 py-1 font-mono text-[11px] text-[#334155] dark:text-[#CBD5E1] transition-colors hover:border-[#FF7A00]/50 hover:text-[#EA580C] dark:hover:text-[#FDBA74]"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
