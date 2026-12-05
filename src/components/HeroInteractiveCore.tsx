import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Atom, Check, Code2, Copy, Flame, Layers, Play } from 'lucide-react';
import { ShinobiDevEntity } from './ShinobiDevEntity';
import { TiltCard } from './TiltCard';

type CoreTab = 'entity' | 'stack' | 'code';
type SnippetKey = 'agent' | 'kafka' | 'web';

interface StackLayer {
  id: string;
  index: string;
  name: string;
  role: string;
  tech: string;
  trace: string;
  accent: string;
  border: string;
  glow: string;
  bg: string;
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: 'interface',
    index: 'L3',
    name: 'Web & Real-Time Interface',
    role: 'Rasengan UI Layer',
    tech: 'React · TypeScript · Socket.IO · HTML5/CSS3',
    trace: 'ui.dispatch -> socket.emit("query")',
    accent: '#38BDF8',
    border: 'border-[#38BDF8]/50',
    glow: 'shadow-[0_0_24px_rgba(56,189,248,0.22)]',
    bg: 'from-sky-100/90 to-white dark:from-[#38BDF8]/15 dark:to-[#121624]/90',
  },
  {
    id: 'intelligence',
    index: 'L2',
    name: 'AI Agents, RAG & Governance',
    role: 'Sage Intelligence Layer',
    tech: 'LangGraph · LangChain · Chroma · RAG',
    trace: 'agent.route() -> rag.retrieve(top_k=4)',
    accent: '#FF7A00',
    border: 'border-[#FF7A00]/50',
    glow: 'shadow-[0_0_24px_rgba(255,122,0,0.25)]',
    bg: 'from-orange-100/90 to-white dark:from-[#FF7A00]/18 dark:to-[#121624]/90',
  },
  {
    id: 'infra',
    index: 'L1',
    name: 'Backend, Event Bus & Cloud',
    role: 'Chakra Core & Deploy',
    tech: 'FastAPI · Apache Kafka · MySQL · GCP Deploy',
    trace: 'kafka.consume() -> cloud_service.ack()',
    accent: '#FACC15',
    border: 'border-[#FACC15]/50',
    glow: 'shadow-[0_0_24px_rgba(250,204,21,0.2)]',
    bg: 'from-amber-100/90 to-white dark:from-[#FACC15]/15 dark:to-[#121624]/90',
  },
];

const CODE_SNIPPETS: Record<
  SnippetKey,
  { filename: string; badge: string; accent: string; lines: { text: string; tone: string }[] }
> = {
  agent: {
    filename: 'agent_rag.py',
    badge: 'LangGraph + Chroma',
    accent: '#FF7A00',
    lines: [
      { text: 'from langgraph.graph import StateGraph', tone: 'text-orange-700 dark:text-[#FDBA74]' },
      { text: 'from langchain_chroma import Chroma', tone: 'text-orange-700 dark:text-[#FDBA74]' },
      { text: '', tone: '' },
      { text: 'def retrieve_and_answer(state):', tone: 'text-sky-700 dark:text-[#38BDF8]' },
      { text: '    docs = chroma_db.similarity_search(state["q"], k=4)', tone: 'text-amber-700 dark:text-[#FACC15]' },
      { text: '    context = "\\n".join(d.page_content for d in docs)', tone: 'text-slate-800 dark:text-[#F8FAFC]' },
      { text: '    return {"answer": llm.invoke(context), "docs": docs}', tone: 'text-[#EA580C] dark:text-[#FF7A00]' },
    ],
  },
  kafka: {
    filename: 'realtime_bus.py',
    badge: 'Kafka + Socket.IO',
    accent: '#38BDF8',
    lines: [
      { text: 'async def process_stream_event(event):', tone: 'text-sky-700 dark:text-[#38BDF8]' },
      { text: '    await kafka_consumer.commit(event.offset)', tone: 'text-slate-800 dark:text-[#F8FAFC]' },
      { text: '    await sio.emit(', tone: 'text-[#EA580C] dark:text-[#FF7A00]' },
      { text: '        "stream_update", {"status": "ready"},', tone: 'text-amber-700 dark:text-[#FACC15]' },
      { text: '        to=event.session_id', tone: 'text-sky-600 dark:text-[#7DD3FC]' },
      { text: '    )', tone: 'text-[#EA580C] dark:text-[#FF7A00]' },
      { text: '    await db.save_event_state(event.id)', tone: 'text-slate-800 dark:text-[#F8FAFC]' },
    ],
  },
  web: {
    filename: 'deploy_app.tsx',
    badge: 'React + FastAPI + GCP',
    accent: '#FACC15',
    lines: [
      { text: 'export async function analyzeZone(zoneId: string) {', tone: 'text-amber-700 dark:text-[#FACC15]' },
      { text: '  const res = await fetch(`/api/zones/${zoneId}`, {', tone: 'text-slate-800 dark:text-[#F8FAFC]' },
      { text: '    method: "POST",', tone: 'text-sky-700 dark:text-[#38BDF8]' },
      { text: '    headers: { "Content-Type": "application/json" },', tone: 'text-slate-600 dark:text-[#CBD5E1]' },
      { text: '  });', tone: 'text-slate-800 dark:text-[#F8FAFC]' },
      { text: '  return res.json(); // Cloud + FastAPI', tone: 'text-[#EA580C] dark:text-[#FF7A00]' },
      { text: '}', tone: 'text-amber-700 dark:text-[#FACC15]' },
    ],
  },
};

export function HeroInteractiveCore() {
  const [activeTab, setActiveTab] = useState<CoreTab>('entity');
  const [activeLayerIdx, setActiveLayerIdx] = useState<number>(1);
  const [isRunningFlow, setIsRunningFlow] = useState(false);
  const [snippetKey, setSnippetKey] = useState<SnippetKey>('agent');
  const [copied, setCopied] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || activeTab !== 'stack' || isRunningFlow) return;
    const timer = window.setInterval(() => {
      setActiveLayerIdx((prev) => (prev + 1) % STACK_LAYERS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, activeTab, isRunningFlow]);

  const handleRunFlow = () => {
    if (isRunningFlow) return;
    setIsRunningFlow(true);
    setActiveLayerIdx(0);
    window.setTimeout(() => setActiveLayerIdx(1), 650);
    window.setTimeout(() => setActiveLayerIdx(2), 1300);
    window.setTimeout(() => setIsRunningFlow(false), 2100);
  };

  const activeLayer = STACK_LAYERS[activeLayerIdx] ?? STACK_LAYERS[0];
  const activeSnippet = CODE_SNIPPETS[snippetKey];

  const handleCopyCode = async () => {
    const raw = activeSnippet.lines.map((l) => l.text).join('\n');
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <TiltCard maxTilt={4.5} className="group">
      <div className="relative rounded-xl bg-gradient-to-br from-[#FF7A00]/45 via-[#FACC15]/30 to-[#38BDF8]/45 p-[1px] shadow-[0_8px_40px_rgba(255,122,0,0.14)]">
        <div className="relative rounded-[11px] bg-white/90 dark:bg-[#121624]/85 p-5 backdrop-blur-2xl transition-colors">
          {/* Header + Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Flame className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                Shinobi Core
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0B0D14]/85 p-0.5">
              <button
                type="button"
                onClick={() => setActiveTab('entity')}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10.5px] transition-colors ${activeTab === 'entity'
                  ? 'bg-gradient-to-r from-[#FF7A00] to-[#FACC15] font-semibold text-[#0B0D14]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
              >
                <Atom className="h-3 w-3" aria-hidden="true" />
                <span>Chakra Core</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('stack')}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10.5px] transition-colors ${activeTab === 'stack'
                  ? 'bg-gradient-to-r from-[#FF7A00] to-[#FACC15] font-semibold text-[#0B0D14]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
              >
                <Layers className="h-3 w-3" aria-hidden="true" />
                <span>Chakra Stack</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('code')}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10.5px] transition-colors ${activeTab === 'code'
                  ? 'bg-gradient-to-r from-[#FF7A00] to-[#FACC15] font-semibold text-[#0B0D14]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
              >
                <Code2 className="h-3 w-3" aria-hidden="true" />
                <span>Jutsu Code</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'entity' ? (
              <motion.div
                key="entity"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
              >
                <ShinobiDevEntity />
              </motion.div>
            ) : activeTab === 'stack' ? (
              <motion.div
                key="stack"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    Click a chakra layer or run trace
                  </span>
                  <motion.button
                    type="button"
                    onClick={handleRunFlow}
                    disabled={isRunningFlow}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#FF7A00]/45 bg-[#FF7A00]/10 dark:bg-[#FF7A00]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C2410C] dark:text-[#FDE68A] transition-colors hover:bg-[#FF7A00]/20 dark:hover:bg-[#FF7A00]/25 disabled:opacity-60"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>{isRunningFlow ? 'Channeling...' : 'Run Flow'}</span>
                  </motion.button>
                </div>

                <div
                  style={{ perspective: 900 }}
                  className="relative rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots p-4 space-y-2.5 transition-colors"
                >
                  {STACK_LAYERS.map((layer, idx) => {
                    const isActive = activeLayerIdx === idx;
                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayerIdx(idx)}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                              scale: isActive ? 1.02 : 0.985,
                              x: isActive ? 4 : 0,
                              rotateX: isActive ? 0 : 4,
                            }
                        }
                        whileHover={prefersReducedMotion ? undefined : { x: 4, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        className={`w-full text-left rounded-lg border bg-gradient-to-r p-3.5 backdrop-blur-xl transition-all ${isActive
                          ? `${layer.border} ${layer.bg} ${layer.glow}`
                          : 'border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#121624]/75 hover:border-slate-300 dark:hover:border-white/25'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              style={{
                                borderColor: `${layer.accent}66`,
                                color: layer.accent,
                                backgroundColor: `${layer.accent}1A`,
                              }}
                              className="inline-flex h-6 w-7 items-center justify-center rounded border font-mono text-[10.5px] font-bold"
                            >
                              {layer.index}
                            </span>
                            <div>
                              <div className="text-xs sm:text-[13px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                {layer.name}
                              </div>
                              <div className="font-mono text-[10.5px] text-[#475569] dark:text-[#94A3B8]">
                                {layer.tech}
                              </div>
                            </div>
                          </div>

                          <span
                            style={{ backgroundColor: isActive ? layer.accent : '#94A3B8' }}
                            className="h-2 w-2 rounded-full shrink-0 transition-colors"
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-3 py-2.5 transition-colors">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span style={{ color: activeLayer.accent }} className="font-semibold">
                      {activeLayer.role}
                    </span>
                    <span className="text-[#64748B]">active</span>
                  </div>
                  <div className="mt-1 font-mono text-[11.5px] text-[#334155] dark:text-[#CBD5E1] truncate">
                    &gt; {activeLayer.trace}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="code"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {(['agent', 'kafka', 'web'] as SnippetKey[]).map((key) => {
                      const spec = CODE_SNIPPETS[key];
                      const active = snippetKey === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSnippetKey(key)}
                          className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${active
                            ? 'border-[#FF7A00]/55 bg-[#FF7A00]/10 dark:bg-[#FF7A00]/15 text-[#C2410C] dark:text-[#FDE68A]'
                            : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/80 text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                            }`}
                        >
                          {spec.filename}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1 rounded border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/80 px-2 py-1 font-mono text-[10.5px] text-[#334155] dark:text-[#CBD5E1] hover:border-[#FF7A00]/40 hover:text-[#EA580C] dark:hover:text-[#FF7A00]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                        <span className="text-[#0284C7] dark:text-[#38BDF8]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="h-[264px] overflow-auto rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/95 p-4 font-mono text-xs leading-relaxed transition-colors">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2 text-[10.5px]">
                    <span style={{ color: activeSnippet.accent }}>{activeSnippet.badge}</span>
                    <span className="text-[#64748B]">UTF-8</span>
                  </div>
                  <div className="space-y-1.5">
                    {activeSnippet.lines.map((line, i) => (
                      <div key={`${snippetKey}-${i}`} className="flex gap-3">
                        <span className="select-none text-[#94A3B8] dark:text-[#475569] w-4 text-right">
                          {i + 1}
                        </span>
                        <span className={line.tone || 'text-transparent'}>
                          {line.text || '\u00A0'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-3 py-2 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] transition-colors">
                  <span>runtime: python · react · gcp</span>
                  <span className="text-[#CA8A04] dark:text-[#FACC15]">ready</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </TiltCard>
  );
}
