import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mb-12 md:mb-14">
      <div className="flex items-center gap-3 mb-3 overflow-hidden">
        <motion.span
          initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs font-bold tracking-wider bg-gradient-to-r from-[#EA580C] to-[#CA8A04] dark:from-[#FF7A00] dark:to-[#FACC15] bg-clip-text text-transparent"
        >
          SCROLL {index}
        </motion.span>

        <motion.span
          initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="h-[2px] w-12 origin-left rounded-full bg-gradient-to-r from-[#FF7A00] via-[#FACC15] to-[#38BDF8]"
          aria-hidden="true"
        />

        <motion.span
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#475569] dark:text-[#CBD5E1]"
        >
          {title}
        </motion.span>
      </div>

      <div className="overflow-hidden">
        <motion.h2
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight"
        >
          {title}
        </motion.h2>
      </div>

      {subtitle ? (
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-2xl text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
