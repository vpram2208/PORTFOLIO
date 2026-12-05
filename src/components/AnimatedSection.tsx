import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AnimatedSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function AnimatedSection({
  id,
  children,
  className = '',
  ariaLabel,
}: AnimatedSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative py-20 md:py-24 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-[#FF7A00]/65 via-[#38BDF8]/45 to-transparent"
      />
      {children}
    </motion.section>
  );
}
