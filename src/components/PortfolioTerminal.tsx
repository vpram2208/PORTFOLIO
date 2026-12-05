import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CornerDownLeft, Sparkles, Terminal, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { experienceList } from '../data/experience';
import { projectsList } from '../data/projects';
import { skillCategories } from '../data/skills';
import type { ProjectCaseStudy } from '../types/portfolio';

interface TerminalEntry {
  id: string;
  query: string;
  title: string;
  lines: string[];
  actionLabel?: string;
  actionTarget?: string;
  projectToOpen?: ProjectCaseStudy;
}

interface PortfolioTerminalProps {
  open: boolean;
  visitorName: string;
  onClose: () => void;
  onOpenProject: (project: ProjectCaseStudy) => void;
}

const SUGGESTED_PROMPTS = [
  'Summarize Qualizeal experience',
  'Tell me about TerraScope AI',
  'Explain Handwritten OCR RAG',
  'Show NutritionMeasure details',
  'List AI & backend skills',
  'Contact info',
];

function resolvePortfolioQuery(rawQuery: string, visitorName: string): Omit<TerminalEntry, 'id' | 'query'> {
  const q = rawQuery.trim().toLowerCase();
  const who = visitorName || 'there';

  if (!q || q === 'help' || q === 'hi' || q === 'hello') {
    return {
      title: `AI Assistant Ready — Hello, ${who}`,
      lines: [
        `I am Pram Chand Vanka's interactive portfolio assistant, grounded directly in his resume data.`,
        `Try asking about: Qualizeal experience, website building & deployment, TerraScope AI, Handwritten Document QA, NutritionMeasure, LangChain/Kafka skills, or contact info.`,
      ],
      actionLabel: 'Explore Featured Projects',
      actionTarget: 'projects',
    };
  }

  if (q.includes('qualizeal') || q.includes('experience') || q.includes('work') || q.includes('kafka') || q.includes('socket')) {
    const exp = experienceList[0];
    return {
      title: `${exp.role} @ ${exp.company} (${exp.duration})`,
      lines: [
        exp.summary,
        ...exp.contributions.map((c) => `• ${c.title}: ${c.detail}`),
      ],
      actionLabel: 'Jump to Experience Section',
      actionTarget: 'experience',
    };
  }

  if (q.includes('terra') || q.includes('climate') || q.includes('earth') || q.includes('hdbscan')) {
    const p = projectsList[0];
    return {
      title: `${p.title} — ${p.subtitle} (${p.duration})`,
      lines: [
        p.shortDescription,
        `Architecture: ${p.architectureOverview}`,
        `Stack: ${p.technologies.join(', ')}`,
      ],
      projectToOpen: p,
      actionLabel: 'Open Full Case Study',
    };
  }

  if (q.includes('handwritten') || q.includes('ocr') || q.includes('telugu') || q.includes('rag') || q.includes('chroma')) {
    const p = projectsList[1];
    return {
      title: `${p.title} (${p.duration})`,
      lines: [
        p.shortDescription,
        ...(p.results ?? []),
        `Stack: ${p.technologies.join(', ')}`,
      ],
      projectToOpen: p,
      actionLabel: 'Open Full Case Study',
    };
  }

  if (q.includes('nutrition') || q.includes('food') || q.includes('paddle') || q.includes('inception')) {
    const p = projectsList[2];
    return {
      title: `${p.title} — ${p.subtitle} (${p.duration})`,
      lines: [
        p.shortDescription,
        `Architecture: ${p.architectureOverview}`,
        `Stack: ${p.technologies.join(', ')}`,
      ],
      projectToOpen: p,
      actionLabel: 'Open Full Case Study',
    };
  }

  if (q.includes('project')) {
    return {
      title: `Featured Engineering Case Studies (${projectsList.length})`,
      lines: projectsList.map(
        (p) => `• ${p.title} (${p.duration}): ${p.subtitle}`
      ),
      actionLabel: 'Go to Projects',
      actionTarget: 'projects',
    };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('langchain') || q.includes('langgraph') || q.includes('python') || q.includes('security')) {
    return {
      title: 'Technical Skills Matrix',
      lines: skillCategories.map(
        (cat) => `• ${cat.title}: ${cat.skills.join(', ')}`
      ),
      actionLabel: 'Inspect Interactive Skills',
      actionTarget: 'skills',
    };
  }

  if (q.includes('web') || q.includes('website') || q.includes('deploy') || q.includes('frontend') || q.includes('full-stack') || q.includes('fullstack')) {
    return {
      title: 'Web Development & Deployment Capabilities',
      lines: [
        '• Builds responsive, interactive websites and web applications using React, HTML5, CSS3, and JavaScript.',
        '• Integrates frontends with FastAPI, Flask, Node.js, REST APIs, Socket.IO, and relational/vector databases.',
        '• Deploys full-stack web platforms and AI services to cloud infrastructure (e.g., TerraScope AI deployed on Google Cloud Platform).',
      ],
      actionLabel: 'Inspect Web & Deployment Stack',
      actionTarget: 'skills',
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('resume')) {
    return {
      title: `Direct Contact — ${profileData.name}`,
      lines: [
        `Email: ${profileData.email}`,
        `Location: ${profileData.location}`,
      ],
      actionLabel: 'Jump to Contact',
      actionTarget: 'contact',
    };
  }

  return {
    title: `Overview — ${profileData.name}`,
    lines: [
      profileData.heroStatement,
      `Current Role: AI Engineer @ Qualizeal (${experienceList[0].duration})`,
      `Based In: ${profileData.location}`,
      `Tip: Ask specifically about "Qualizeal", "TerraScope AI", "OCR RAG", "NutritionMeasure", "skills", or "contact".`,
    ],
    actionLabel: 'Jump to About',
    actionTarget: 'about',
  };
}

export function PortfolioTerminal({
  open,
  visitorName,
  onClose,
  onOpenProject,
}: PortfolioTerminalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>(() => [
    {
      id: 'welcome',
      query: 'whoami',
      ...resolvePortfolioQuery('help', visitorName),
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [history, prefersReducedMotion]);

  const submitQuery = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const response = resolvePortfolioQuery(trimmed, visitorName);
    setHistory((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        query: trimmed,
        ...response,
      },
    ]);
    setInput('');
  };

  const handleAction = (entry: TerminalEntry) => {
    if (entry.projectToOpen) {
      onClose();
      onOpenProject(entry.projectToOpen);
      return;
    }
    if (entry.actionTarget) {
      onClose();
      document
        .getElementById(entry.actionTarget)
        ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive AI Portfolio Terminal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/45 dark:bg-[#04060B]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 310, damping: 28 }}
            className="relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-[#FF7A00]/45 bg-white/95 dark:bg-[#121624]/95 backdrop-blur-2xl shadow-2xl dark:shadow-[0_0_70px_rgba(255,122,0,0.22)]"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold bg-gradient-to-r from-[#EA580C] via-[#D97706] to-[#0284C7] dark:from-[#FF7A00] dark:via-[#FACC15] dark:to-[#38BDF8] bg-clip-text text-transparent">
                  sage.ai — Interactive Shinobi Console
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline font-mono text-[10px] text-[#64748B]">
                  ESC to close
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 dark:border-white/10 text-[#64748B] dark:text-[#94A3B8] hover:border-[#0284C7]/50 dark:hover:border-[#38BDF8]/50 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#090E17] px-4 py-2.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitQuery(prompt)}
                  className="rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#334155] dark:text-[#CBD5E1] transition-colors hover:border-[#FF7A00]/50 hover:bg-[#FF7A00]/10 dark:hover:bg-[#FF7A00]/15 hover:text-[#C2410C] dark:hover:text-[#FDE68A]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Output Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {history.map((entry) => (
                <motion.div
                  key={entry.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#070A10]/80 p-3.5"
                >
                  <div className="font-mono text-[11px] text-[#EA580C] dark:text-[#FF7A00] mb-1.5">
                    &gt; {entry.query}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FACC15] shrink-0" aria-hidden="true" />
                    <span>{entry.title}</span>
                  </div>
                  <div className="space-y-1.5">
                    {entry.lines.map((line, i) => (
                      <p key={i} className="text-xs sm:text-[13px] text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                  {entry.actionLabel && (
                    <button
                      type="button"
                      onClick={() => handleAction(entry)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[#FF7A00]/45 bg-[#FF7A00]/10 dark:bg-[#FF7A00]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#C2410C] dark:text-[#FDE68A] transition-colors hover:bg-[#FF7A00]/20 dark:hover:bg-[#FF7A00]/25"
                    >
                      <span>{entry.actionLabel}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input Prompt */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuery(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#070A10] px-4 py-3"
            >
              <span className="font-mono text-xs text-[#0284C7] dark:text-[#38BDF8]">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Qualizeal, TerraScope AI, OCR RAG, skills, contact..."
                className="flex-1 bg-transparent font-mono text-xs sm:text-[13px] text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-[#FF7A00] to-[#FACC15] px-3 py-1.5 font-mono text-xs font-semibold text-[#0B0D14] transition-opacity hover:opacity-90"
              >
                <span>Run</span>
                <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
