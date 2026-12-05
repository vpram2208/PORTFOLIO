import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { ThemeMode } from '../hooks/useTheme';
import { NeuralCanvasBackdrop } from './NeuralCanvasBackdrop';

interface FuturisticBackdropProps {
  theme: ThemeMode;
}

export function FuturisticBackdrop({ theme }: FuturisticBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24 });

  const cursorGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(255, 122, 0, ${
    theme === 'dark' ? '0.1' : '0.07'
  }), rgba(56, 189, 248, ${theme === 'dark' ? '0.07' : '0.05'}) 42%, transparent 72%)`;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-engineering-grid"
    >
      {/* Naruto Chakra Orange & Rasengan Blue corner ambient glows */}
      <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-[#FF7A00]/[0.08] blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[#38BDF8]/[0.08] blur-[130px]" />
      <div className="absolute -bottom-40 left-1/4 h-[460px] w-[460px] rounded-full bg-[#EF4444]/[0.05] blur-[120px]" />

      {/* Subtle Konoha-inspired sealing watermark rings */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -right-40 -top-28 w-[640px] h-[640px] opacity-[0.06] dark:opacity-[0.045]"
        fill="none"
      >
        <circle cx="300" cy="300" r="260" stroke="#FF7A00" strokeWidth="2" strokeDasharray="10 10" />
        <circle cx="300" cy="300" r="200" stroke="#38BDF8" strokeWidth="1.5" />
        <path
          d="M300 300c0-26 22-46 48-46 40 0 72 32 72 74 0 58-48 102-108 102-76 0-134-62-134-138 0-92 76-162 168-162"
          stroke="#FF7A00"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle pointer-following chakra spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ background: cursorGlow }}
          className="absolute inset-0"
        />
      )}

      {/* Whole-page interactive chakra particle network */}
      <NeuralCanvasBackdrop theme={theme} />
    </div>
  );
}
