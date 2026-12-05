import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Zap } from 'lucide-react';

interface ChakraModule {
  id: string;
  title: string;
  jutsu: string;
  short: string;
  trace: string;
  color: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'middle' | 'start' | 'end';
}

const MODULES: ChakraModule[] = [
  {
    id: 'agents',
    title: 'LLM Agents & RAG',
    jutsu: 'Sage Knowledge Mode',
    short: 'AGENTS',
    trace: 'sage_graph.invoke() -> rag.retrieve(top_k=4)',
    color: '#FF7A00',
    x: 190,
    y: 48,
    labelX: 190,
    labelY: 22,
    anchor: 'middle',
  },
  {
    id: 'stream',
    title: 'Kafka & Socket.IO',
    jutsu: 'Lightning Event Stream',
    short: 'STREAM',
    trace: 'kafka.dispatch() -> socket.emit("ack")',
    color: '#38BDF8',
    x: 332,
    y: 190,
    labelX: 332,
    labelY: 220,
    anchor: 'middle',
  },
  {
    id: 'fullstack',
    title: 'React & FastAPI',
    jutsu: 'Scroll UI & API Craft',
    short: 'WEB/API',
    trace: 'fastapi.route() -> react.render(state)',
    color: '#FACC15',
    x: 190,
    y: 332,
    labelX: 190,
    labelY: 364,
    anchor: 'middle',
  },
  {
    id: 'cloud',
    title: 'Cloud & Security',
    jutsu: 'Summoning Seal (GCP)',
    short: 'CLOUD',
    trace: 'gcp.deploy(service) -> sec.verify()',
    color: '#EF4444',
    x: 48,
    y: 190,
    labelX: 48,
    labelY: 220,
    anchor: 'middle',
  },
];

export function ShinobiDevEntity() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % MODULES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const active = MODULES[activeIdx] ?? MODULES[0];

  const triggerRasenganSurge = () => {
    setPulseCount((c) => c + 1);
    setActiveIdx((prev) => (prev + 1) % MODULES.length);
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#FF7A00]/35 bg-slate-50/95 dark:bg-[#0B0D14] bg-engineering-dots transition-colors">
      {/* Top HUD */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#121624]/85 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#475569] dark:text-[#FDE68A]">
          <span
            style={{ backgroundColor: active.color }}
            className="h-2 w-2 rounded-full transition-colors"
          />
          <span>SHINOBI.DEV // RASENGAN ENGINE</span>
        </div>

        <motion.button
          type="button"
          onClick={triggerRasenganSurge}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          className="inline-flex items-center gap-1 rounded border border-[#FF7A00]/45 bg-[#FF7A00]/10 dark:bg-[#FF7A00]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C2410C] dark:text-[#FDE68A] hover:bg-[#FF7A00]/20"
        >
          <Zap className="h-3 w-3" aria-hidden="true" />
          <span>Channel</span>
        </motion.button>
      </div>

      {/* Fusion SVG Canvas */}
      <div className="relative flex items-center justify-center p-2">
        <svg
          viewBox="0 0 380 380"
          className="w-full max-w-[332px] h-auto block select-none"
          role="img"
          aria-label="Interactive Naruto and Software Engineering Rasengan Compiler visualization connecting AI Agents, Event Streaming, Full-Stack Web, and Cloud Deployment"
        >
          <defs>
            <radialGradient id="rasenganGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={active.color} stopOpacity="0.48" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.2" />
              <stop offset="100%" stopColor={active.color} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF7A00" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Outer Ambient Aura */}
          <circle cx="190" cy="190" r="148" fill="url(#rasenganGlow)" />

          {/* Outer Sealing Matrix Ring */}
          <circle
            cx="190"
            cy="190"
            r="142"
            fill="none"
            stroke="var(--svg-border)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Rotating Chakra Sealing Rings */}
          {!prefersReducedMotion && (
            <>
              <motion.circle
                cx="190"
                cy="190"
                r="122"
                fill="none"
                stroke="#FF7A00"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="18 14 5 14"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '190px 190px' }}
              />
              <motion.circle
                cx="190"
                cy="190"
                r="94"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="1.3"
                strokeDasharray="12 18"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '190px 190px' }}
              />
            </>
          )}

          {/* Cardinal Circuit Beams connecting Modules to Rasengan Core */}
          {MODULES.map((mod, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <g key={mod.id}>
                <line
                  x1="190"
                  y1="190"
                  x2={mod.x}
                  y2={mod.y}
                  stroke={isSelected ? mod.color : 'var(--svg-border)'}
                  strokeWidth={isSelected ? 2 : 1.1}
                  strokeOpacity={isSelected ? 0.85 : 0.65}
                  strokeDasharray={isSelected ? '5 4' : undefined}
                />
                {isSelected && !prefersReducedMotion && (
                  <motion.circle
                    r="4"
                    fill={mod.color}
                    animate={{
                      cx: [mod.x, 190],
                      cy: [mod.y, 190],
                      opacity: [0, 1, 0],
                    }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </g>
            );
          })}

          {/* Rotating 4-Blade Chakra Shuriken Frame around Center Core */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '190px 190px' }}
          >
            <path
              d="M 190 120 L 204 168 L 260 190 L 204 212 L 190 260 L 176 212 L 120 190 L 176 168 Z"
              fill="var(--svg-node-bg)"
              fillOpacity="0.88"
              stroke="url(#bladeGrad)"
              strokeWidth="1.6"
            />
          </motion.g>

          {/* Interactive Center Rasengan Core (Click to Surge) */}
          <g onClick={triggerRasenganSurge} className="cursor-pointer">
            <motion.circle
              key={`surge-${pulseCount}`}
              cx="190"
              cy="190"
              fill="none"
              stroke={active.color}
              strokeWidth="2"
              initial={{ r: 34, opacity: 0.9 }}
              animate={prefersReducedMotion ? { r: 44, opacity: 0 } : { r: 78, opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            />

            <circle
              cx="190"
              cy="190"
              r="38"
              fill="var(--svg-node-bg)"
              stroke={active.color}
              strokeWidth="2.2"
            />

            {!prefersReducedMotion && (
              <motion.circle
                cx="190"
                cy="190"
                r="31"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.7"
                strokeWidth="1.4"
                strokeDasharray="14 8 4 8"
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '190px 190px' }}
              />
            )}

            <text
              x="190"
              y="188"
              textAnchor="middle"
              fill="var(--svg-text)"
              fontSize="15"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              &lt;/&gt;
            </text>
            <text
              x="190"
              y="204"
              textAnchor="middle"
              fill={active.color}
              fontSize="8.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              CHAKRA
            </text>
          </g>

          {/* 4 Interactive Kunai-Circuit Satellite Nodes */}
          {MODULES.map((mod, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <g
                key={mod.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="cursor-pointer"
              >
                {/* Diamond Kunai Seal Node */}
                <polygon
                  points={`${mod.x},${mod.y - 16} ${mod.x + 16},${mod.y} ${mod.x},${mod.y + 16} ${mod.x - 16},${mod.y}`}
                  fill={isSelected ? mod.color : 'var(--svg-node-bg)'}
                  stroke={mod.color}
                  strokeWidth={isSelected ? 2 : 1.4}
                />
                <circle
                  cx={mod.x}
                  cy={mod.y}
                  r="4"
                  fill={isSelected ? '#0B0D14' : mod.color}
                />
                <text
                  x={mod.labelX}
                  y={mod.labelY}
                  textAnchor={mod.anchor}
                  fill={isSelected ? mod.color : 'var(--svg-muted)'}
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {mod.short}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Interactive Telemetry HUD */}
      <div className="border-t border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#121624]/90 px-3.5 py-2.5 backdrop-blur-md transition-colors">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {active.title}
            </div>
            <div style={{ color: active.color }} className="font-mono text-[10.5px] font-medium">
              {active.jutsu}
            </div>
          </div>
          <span className="rounded border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-[#0B0D14]/85 px-2 py-0.5 font-mono text-[10px] text-[#334155] dark:text-[#CBD5E1]">
            AI · Web · Cloud
          </span>
        </div>
        <div className="mt-1.5 font-mono text-[10.5px] text-[#475569] dark:text-[#94A3B8] truncate">
          &gt; {active.trace}
        </div>
      </div>
    </div>
  );
}
