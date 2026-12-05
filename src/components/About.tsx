import { motion, useReducedMotion } from 'motion/react';
import { AnimatedSection } from './AnimatedSection';
import { SectionHeading } from './SectionHeading';
import { AboutCapabilityRadar } from './AboutCapabilityRadar';
import { profileData } from '../data/profile';

const HIGHLIGHT_COLORS = [
  'text-[#FF7A00]',
  'text-[#38BDF8]',
  'text-[#FACC15]',
  'text-[#EF4444]',
];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="about" ariaLabel="About">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          title="About"
          subtitle="Engineering background, focus areas, and how I approach intelligent systems and web deployment."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 rounded-xl border border-[#FF7A00]/20 bg-[#121624]/75 p-6 sm:p-8 backdrop-blur-2xl space-y-5 text-[15.5px] sm:text-base text-[#CBD5E1] leading-relaxed">
            {profileData.aboutParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <motion.aside
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl bg-gradient-to-br from-[#FF7A00]/30 via-[#FACC15]/20 to-[#38BDF8]/30 p-[1px]"
            >
              <div className="rounded-[11px] bg-[#121624]/85 p-6 backdrop-blur-2xl">
                <h3 className="font-mono text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF7A00] to-[#FACC15] bg-clip-text text-transparent font-semibold mb-5">
                  Shinobi Engineering Dossier
                </h3>
                <dl className="divide-y divide-white/10">
                  {profileData.aboutHighlights.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: 0.1 + idx * 0.07 }}
                      whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                      className="py-3.5 first:pt-0 last:pb-0 transition-colors"
                    >
                      <dt
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          HIGHLIGHT_COLORS[idx % HIGHLIGHT_COLORS.length]
                        }`}
                      >
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#F8FAFC]">
                        {item.value}
                      </dd>
                    </motion.div>
                  ))}
                </dl>
              </div>
            </motion.aside>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <AboutCapabilityRadar />
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
