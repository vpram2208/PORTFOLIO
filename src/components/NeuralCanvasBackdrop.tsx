import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { ThemeMode } from '../hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  colorIndex: number;
}

const DARK_COLORS = [
  '255, 122, 0',   // Naruto Chakra Orange
  '56, 189, 248',  // Rasengan Blue
  '250, 204, 21',  // Sage Gold
  '239, 68, 68',   // Kurama Crimson
  '14, 165, 233',  // Deep Chakra Cyan
];

const LIGHT_COLORS = [
  '234, 88, 12',   // Deep Chakra Orange
  '2, 132, 199',   // Deep Rasengan Blue
  '202, 138, 4',   // Deep Sage Gold
  '220, 38, 38',   // Deep Crimson
  '37, 99, 235',   // Royal Cobalt
];

interface NeuralCanvasBackdropProps {
  theme: ThemeMode;
}

export function NeuralCanvasBackdrop({ theme }: NeuralCanvasBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const particles: Particle[] = [];
    const MAX_LINK_DIST = 175;

    const initParticles = (w: number, h: number) => {
      particles.length = 0;
      const count = Math.min(84, Math.max(38, Math.floor((w * h) / 17000)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.52,
          vy: (Math.random() - 0.5) * 0.52,
          radius: i % 4 === 0 ? 2.7 : 1.75,
          colorIndex: i % DARK_COLORS.length,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
      const linkOpacityFactor = isDark ? 0.34 : 0.25;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        const c1 = palette[p1.colorIndex];
        if (!prefersReducedMotion) {
          p1.x += p1.vx;
          p1.y += p1.vy;

          if (p1.x < 0 || p1.x > width) p1.vx *= -1;
          if (p1.y < 0 || p1.y > height) p1.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - p1.x;
            const dy = pointer.y - p1.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 195 && dist > 1) {
              p1.x += (dx / dist) * 0.36;
              p1.y += (dy / dist) * 0.36;
            }
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const c2 = palette[p2.colorIndex];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < MAX_LINK_DIST) {
            const alpha = (1 - dist / MAX_LINK_DIST) * linkOpacityFactor;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${c1}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            if (!prefersReducedMotion && (i + j) % 7 === 0) {
              const t = (time * 0.00055 + (i + j) * 0.17) % 1;
              const px = p1.x + (p2.x - p1.x) * t;
              const py = p1.y + (p2.y - p1.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.85, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${c2}, ${Math.min(0.95, alpha * 3.2)})`;
              ctx.fill();
            }
          }
        }

        if (pointer.active) {
          const pdx = p1.x - pointer.x;
          const pdy = p1.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 200) {
            const pAlpha = (1 - pdist / 200) * (isDark ? 0.62 : 0.45);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${c1}, ${pAlpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const c = palette[p.colorIndex];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c}, ${isDark ? 0.88 : 0.72})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${c}, ${isDark ? 0.24 : 0.18})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const tick = (time: number) => {
      if (!document.hidden) {
        drawFrame(time);
      }
      if (!prefersReducedMotion) animationId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    resize();
    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animationId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
}
