import { motion, useReducedMotion } from 'motion/react';

interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  if (projectId === 'terrascope-ai') {
    return (
      <div className="relative mb-5 overflow-hidden rounded-lg border border-[#38BDF8]/35 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots transition-colors">
        <svg
          viewBox="0 0 360 132"
          className="w-full h-auto block"
          role="img"
          aria-label="Geospatial HDBSCAN city clustering and climate risk analytics visualization"
        >
          <g fill="none" stroke="rgba(52,211,153,0.22)" strokeWidth="1">
            <ellipse cx="118" cy="68" rx="76" ry="44" />
            <ellipse cx="118" cy="68" rx="52" ry="30" stroke="#22D3EE" strokeOpacity="0.3" strokeDasharray="4 3" />
            <ellipse cx="242" cy="62" rx="64" ry="38" stroke="#818CF8" strokeOpacity="0.28" />
            <ellipse cx="242" cy="62" rx="40" ry="23" strokeDasharray="3 3" />
          </g>

          <motion.path
            d="M 74 52 Q 116 26 160 54 Q 166 90 116 98 Q 70 92 74 52 Z"
            fill="#34D399"
            fillOpacity="0.14"
            stroke="#34D399"
            strokeWidth="1.4"
            initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />

          {[
            [98, 58, '#34D399'],
            [114, 52, '#22D3EE'],
            [128, 66, '#34D399'],
            [106, 76, '#67E8F9'],
            [138, 72, '#34D399'],
            [228, 54, '#818CF8'],
            [248, 48, '#22D3EE'],
            [256, 68, '#A855F7'],
            [236, 74, '#34D399'],
          ].map(([cx, cy, color], idx) => (
            <motion.circle
              key={idx}
              cx={cx as number}
              cy={cy as number}
              r={idx < 5 ? 3.6 : 3}
              fill={color as string}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      r: idx < 5 ? [3.4, 4.8, 3.4] : [2.8, 4.0, 2.8],
                      opacity: [0.75, 1, 0.75],
                    }
              }
              transition={{ duration: 2.2, delay: idx * 0.18, repeat: Infinity }}
            />
          ))}

          {!prefersReducedMotion && (
            <motion.line
              x1="0"
              y1="0"
              x2="0"
              y2="132"
              stroke="#22D3EE"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              animate={{ x1: [16, 344], x2: [16, 344] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          <rect x="14" y="12" width="138" height="22" rx="4" fill="var(--svg-node-bg)" stroke="rgba(52,211,153,0.45)" />
          <text x="22" y="26" fill="var(--svg-emerald-text)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            HDBSCAN · Earth Engine
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'handwritten-doc-qa') {
    return (
      <div className="relative mb-5 overflow-hidden rounded-lg border border-[#FF7A00]/35 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots transition-colors">
        <svg
          viewBox="0 0 360 132"
          className="w-full h-auto block"
          role="img"
          aria-label="Handwritten OCR recognition and Chroma semantic vector retrieval visualization"
        >
          <rect x="20" y="18" width="136" height="96" rx="6" fill="var(--svg-node-bg)" stroke="rgba(168,85,247,0.45)" strokeWidth="1.2" />
          <g fill="none" stroke="var(--svg-muted)" strokeWidth="1.6" strokeLinecap="round">
            <path d="M 34 42 Q 44 34 54 42 T 74 42 T 94 40 T 126 42" />
            <path d="M 34 62 Q 48 55 62 63 T 86 60 T 118 62" stroke="#A855F7" />
            <path d="M 34 82 Q 46 76 58 84 T 88 80 T 134 83" />
          </g>

          <rect x="29" y="52" width="96" height="18" rx="3" fill="#A855F7" fillOpacity="0.2" stroke="#C084FC" strokeWidth="1" />

          {!prefersReducedMotion && (
            <motion.line
              x1="24"
              x2="152"
              stroke="#F472B6"
              strokeWidth="1.8"
              strokeOpacity="0.9"
              animate={{ y1: [28, 102, 28], y2: [28, 102, 28] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          <motion.path
            d="M 156 66 C 180 66 184 66 208 66"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          />

          <rect x="208" y="18" width="132" height="96" rx="6" fill="var(--svg-node-bg)" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" />
          <g stroke="rgba(168,85,247,0.35)" strokeWidth="1">
            <line x1="234" y1="54" x2="274" y2="42" />
            <line x1="274" y1="42" x2="312" y2="66" />
            <line x1="234" y1="54" x2="262" y2="86" />
            <line x1="262" y1="86" x2="312" y2="66" />
          </g>
          <circle cx="234" cy="54" r="4" fill="#F472B6" />
          <circle cx="274" cy="42" r="5" fill="#22D3EE" />
          <circle cx="312" cy="66" r="4.5" fill="#34D399" />
          <circle cx="262" cy="86" r="3.8" fill="#A855F7" />

          <rect x="216" y="24" width="116" height="18" rx="4" fill="rgba(168,85,247,0.16)" />
          <text x="223" y="36" fill="var(--svg-purple-text)" fontSize="9" fontFamily="JetBrains Mono, monospace">
            EasyOCR · Chroma 90%+
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative mb-5 overflow-hidden rounded-lg border border-[#FACC15]/40 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots transition-colors">
      <svg
        viewBox="0 0 360 132"
        className="w-full h-auto block"
        role="img"
        aria-label="Multimodal food image recognition, label OCR, and barcode nutritional scoring visualization"
      >
        <g stroke="#F472B6" strokeWidth="1.5" fill="none">
          <path d="M 26 36 L 26 22 L 40 22" />
          <path d="M 122 22 L 136 22 L 136 36" />
          <path d="M 26 96 L 26 110 L 40 110" />
          <path d="M 122 110 L 136 110 L 136 96" />
        </g>

        <circle cx="81" cy="66" r="30" fill="var(--svg-node-bg)" stroke="var(--svg-border)" strokeWidth="1.4" />
        <circle cx="81" cy="66" r="21" fill="rgba(244,114,182,0.1)" stroke="#F472B6" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="74" cy="60" r="5" fill="#FB7185" />
        <circle cx="89" cy="63" r="6" fill="#FBBF24" />
        <circle cx="80" cy="75" r="4.5" fill="#34D399" />

        {!prefersReducedMotion && (
          <motion.circle
            cx="81"
            cy="66"
            r="35"
            fill="none"
            stroke="#FBBF24"
            strokeOpacity="0.5"
            strokeWidth="1.1"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '81px 66px' }}
          />
        )}

        <rect x="166" y="20" width="174" height="92" rx="6" fill="var(--svg-node-bg)" stroke="rgba(251,191,36,0.45)" strokeWidth="1.2" />
        <g fill="var(--svg-text)" opacity="0.88">
          <rect x="180" y="34" width="3" height="22" />
          <rect x="186" y="34" width="1.5" height="22" />
          <rect x="190" y="34" width="4" height="22" />
          <rect x="197" y="34" width="2" height="22" />
          <rect x="202" y="34" width="3.5" height="22" />
          <rect x="208" y="34" width="1.5" height="22" />
          <rect x="213" y="34" width="3" height="22" />
        </g>
        <text x="228" y="48" fill="var(--svg-amber-text)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          3,000+ Dishes
        </text>

        <rect x="180" y="70" width="144" height="6" rx="3" fill="var(--svg-track)" />
        <motion.rect
          x="180"
          y="70"
          height="6"
          rx="3"
          fill="#FB7185"
          initial={{ width: 24 }}
          whileInView={{ width: 112 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />

        <rect x="180" y="84" width="144" height="6" rx="3" fill="var(--svg-track)" />
        <motion.rect
          x="180"
          y="84"
          height="6"
          rx="3"
          fill="#22D3EE"
          initial={{ width: 20 }}
          whileInView={{ width: 88 }}
          viewport={{ once: true }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />

        <text x="180" y="103" fill="var(--svg-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          InceptionV3 · PaddleOCR · Gemini
        </text>
      </svg>
    </div>
  );
}
