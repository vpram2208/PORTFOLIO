import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Flame, Terminal, UserCheck } from 'lucide-react';

type VisitorMode = 'guest' | 'recruiter' | 'engineer' | 'founder';

interface ClientGreetingProps {
  visitorName: string;
  onVisitorNameChange: (name: string) => void;
  onOpenTerminal: () => void;
}

const VISITOR_MODES: {
  id: VisitorMode;
  label: string;
  shinobiRank: string;
  suggestion: string;
  targetSection: string;
  ctaLabel: string;
}[] = [
  {
    id: 'guest',
    label: 'Visitor',
    shinobiRank: 'Ally',
    suggestion: 'Explore agentic LLM jutsu, RAG pipelines, and deployed full-stack web applications.',
    targetSection: 'projects',
    ctaLabel: 'View Missions',
  },
  {
    id: 'recruiter',
    label: 'Recruiter',
    shinobiRank: 'Scout',
    suggestion: 'Review AI Engineer experience at Qualizeal and full-stack web delivery.',
    targetSection: 'experience',
    ctaLabel: 'Inspect Dossier',
  },
  {
    id: 'engineer',
    label: 'Engineer',
    shinobiRank: 'Jonin',
    suggestion: 'Inspect Kafka + Socket.IO streams, LangGraph agents, and full-stack cloud systems.',
    targetSection: 'skills',
    ctaLabel: 'Jutsu Stack',
  },
  {
    id: 'founder',
    label: 'Founder',
    shinobiRank: 'Kage',
    suggestion: 'See end-to-end AI websites and products built with React, FastAPI, and deployed to GCP.',
    targetSection: 'projects',
    ctaLabel: 'Shipped Systems',
  },
];

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function ClientGreeting({
  visitorName,
  onVisitorNameChange,
  onOpenTerminal,
}: ClientGreetingProps) {
  const [mode, setMode] = useState<VisitorMode>('guest');
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(visitorName);
  const prefersReducedMotion = useReducedMotion();

  const timeGreeting = useMemo(() => getTimeGreeting(), []);
  const activeMode = VISITOR_MODES.find((m) => m.id === mode) ?? VISITOR_MODES[0];

  const handleSaveName = () => {
    onVisitorNameChange(draftName.trim());
    setEditingName(false);
  };

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 rounded-xl bg-gradient-to-r from-[#FF7A00]/45 via-[#FACC15]/35 to-[#38BDF8]/45 p-[1px] shadow-[0_6px_30px_rgba(255,122,0,0.1)]"
    >
      <div className="rounded-[11px] bg-white/90 dark:bg-[#121624]/85 p-4 backdrop-blur-2xl transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 2, 1], opacity: [0.85, 0, 0.85] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inline-flex h-full w-full rounded-full bg-[#FF7A00]"
                />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF7A00]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider bg-gradient-to-r from-[#EA580C] to-[#CA8A04] dark:from-[#FF7A00] dark:to-[#FACC15] bg-clip-text text-transparent font-semibold">
              chakra.link.greet() // rank: {activeMode.shinobiRank}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Select visitor mode">
            {VISITOR_MODES.map((item) => {
              const isActive = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`relative rounded-md px-2.5 py-0.5 font-mono text-[10.5px] transition-colors ${
                    isActive
                      ? 'text-[#0B0D14] font-semibold'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="visitor-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-gradient-to-r from-[#FF7A00] to-[#FACC15]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] flex flex-wrap items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#EA580C] dark:text-[#FF7A00] shrink-0" aria-hidden="true" />
              <span>
                {timeGreeting},{' '}
                <span className="bg-gradient-to-r from-[#EA580C] via-[#CA8A04] to-[#0284C7] dark:from-[#FF7A00] dark:via-[#FACC15] dark:to-[#38BDF8] bg-clip-text text-transparent font-bold">
                  {visitorName || activeMode.label}
                </span>
                . Welcome to Pram&apos;s Shinobi AI &amp; Web Dojo!
              </span>
            </p>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeMode.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8] font-mono"
              >
                {activeMode.suggestion}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {editingName ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveName();
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="Your name..."
                  aria-label="Enter your name for greeting"
                  autoFocus
                  maxLength={28}
                  className="w-28 rounded-md border border-[#FF7A00]/50 bg-slate-50 dark:bg-[#0B0D14] px-2 py-1 font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#FF7A00]"
                />
                <button
                  type="submit"
                  className="rounded-md bg-gradient-to-r from-[#FF7A00] to-[#FACC15] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0B0D14]"
                >
                  Set
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraftName(visitorName);
                  setEditingName(true);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#334155] dark:text-[#CBD5E1] transition-colors hover:border-[#FF7A00]/60 hover:text-[#EA580C] dark:hover:text-[#FF7A00]"
              >
                <UserCheck className="h-3 w-3 text-[#CA8A04] dark:text-[#FACC15]" aria-hidden="true" />
                <span>{visitorName ? 'Rename' : 'Personalize'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollTo(activeMode.targetSection)}
              className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-2.5 py-1 font-mono text-[11px] text-[#0284C7] dark:text-[#7DD3FC] transition-colors hover:bg-[#38BDF8]/25"
            >
              {activeMode.ctaLabel}
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1 rounded-md border border-[#FF7A00]/40 bg-[#FF7A00]/15 px-2.5 py-1 font-mono text-[11px] text-[#C2410C] dark:text-[#FDE68A] transition-colors hover:bg-[#FF7A00]/25"
            >
              <Terminal className="h-3 w-3 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />
              <span>Sage AI</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
