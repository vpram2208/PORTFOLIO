import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface Pillar {
  id: string;
  label: string;
  short: string;
  stack: string;
  color: string;
  x: number;
  y: number;
}

const PILLARS: Pillar[] = [
  {
    id: 'agentic',
    label: 'Agentic AI & RAG',
    short: 'LLM / RAG',
    stack: 'LangChain · LangGraph · Tool Calling · Chroma',
    color: '#FF7A00',
    x: 160,
    y: 44,
  },
  {
    id: 'distributed',
    label: 'Event-Driven Systems',
    short: 'Kafka / IO',
    stack: 'Apache Kafka · Socket.IO · Async · IPC',
    color: '#38BDF8',
    x: 276,
    y: 160,
  },
  {
    id: 'backend',
    label: 'Web, Backend & Deployment',
    short: 'Web / Cloud',
    stack: 'React · FastAPI · Node.js · Cloud Deployment (GCP)',
    color: '#FACC15',
    x: 160,
    y: 276,
  },
  {
    id: 'mlsec',
    label: 'ML, OCR & Security',
    short: 'CV / Sec',
    stack: 'TensorFlow · Scikit-learn · EasyOCR · Cybersecurity',
    color: '#EF4444',
    x: 44,
    y: 160,
  },
];

export function AboutCapabilityRadar() {
  const [selectedId, setSelectedId] = useState<string>('agentic');
  const prefersReducedMotion = useReducedMotion();

  const selected = PILLARS.find((p) => p.id === selectedId) ?? PILLARS[0];

  return (
    <div className="rounded-xl bg-gradient-to-br from-[#FF7A00]/35 via-[#FACC15]/25 to-[#38BDF8]/35 p-[1px]">
      <div className="rounded-[11px] bg-white/90 dark:bg-[#121624]/85 p-5 backdrop-blur-2xl transition-colors">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3 mb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:text-[#CBD5E1]">
            Chakra Sealing Matrix
          </span>
          <span style={{ color: selected.color }} className="font-mono text-[11px] font-semibold">
            4 Core Pillars
          </span>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots p-2 transition-colors">
          <svg
            viewBox="0 0 320 320"
            className="w-full max-w-[290px] mx-auto h-auto block"
            role="img"
            aria-label="Chakra sealing capability radar showing Agentic AI and RAG, Event-Driven Systems, Web Backend and Deployment, and ML OCR and Security"
          >
            <defs>
              <linearGradient id="sealPolyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.24" />
                <stop offset="50%" stopColor="#FACC15" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="sealStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF7A00" />
                <stop offset="50%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>

            <circle cx="160" cy="160" r="116" fill="none" stroke="rgba(255,122,0,0.28)" strokeWidth="1.2" />
            <circle cx="160" cy="160" r="82" fill="none" stroke="rgba(56,189,248,0.28)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="160" cy="160" r="46" fill="rgba(255,122,0,0.08)" stroke={selected.color} strokeWidth="1.25" strokeOpacity="0.7" />

            {!prefersReducedMotion && (
              <>
                <motion.circle
                  cx="160"
                  cy="160"
                  r="98"
                  fill="none"
                  stroke="#FF7A00"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="18 22 6 22"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '160px 160px' }}
                />
                <motion.circle
                  cx="160"
                  cy="160"
                  r="64"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                  strokeDasharray="10 18"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '160px 160px' }}
                />
              </>
            )}

            <line x1="160" y1="44" x2="160" y2="276" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="44" y1="160" x2="276" y2="160" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />

            <motion.polygon
              points="160,58 262,160 160,262 58,160"
              fill="url(#sealPolyGrad)"
              stroke="url(#sealStrokeGrad)"
              strokeWidth="1.5"
              initial={prefersReducedMotion ? undefined : { scale: 0.75, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '160px 160px' }}
            />

            <text
              x="160"
              y="156"
              textAnchor="middle"
              fill="var(--svg-text)"
              fontSize="11"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              AI + WEB
            </text>
            <text
              x="160"
              y="171"
              textAnchor="middle"
              fill={selected.color}
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              SEAL
            </text>

            {PILLARS.map((pillar) => {
              const isActive = pillar.id === selectedId;
              return (
                <g
                  key={pillar.id}
                  onMouseEnter={() => setSelectedId(pillar.id)}
                  onClick={() => setSelectedId(pillar.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pillar.x}
                    cy={pillar.y}
                    r={isActive ? 30 : 25}
                    fill={isActive ? pillar.color : 'var(--svg-node-bg)'}
                    stroke={pillar.color}
                    strokeWidth={isActive ? 2 : 1.3}
                  />
                  <text
                    x={pillar.x}
                    y={pillar.y + 3}
                    textAnchor="middle"
                    fill={isActive ? '#0B0D14' : 'var(--svg-text)'}
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {pillar.short}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3.5 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-3.5 py-2.5">
          <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{selected.label}</div>
          <div style={{ color: selected.color }} className="mt-0.5 font-mono text-[11px]">
            {selected.stack}
          </div>
        </div>
      </div>
    </div>
  );
}
