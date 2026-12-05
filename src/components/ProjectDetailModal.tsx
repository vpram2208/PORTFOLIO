import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ExternalLink, Github, Play, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

const LAYER_LABELS: Record<'input' | 'processing' | 'intelligence' | 'output', string> = {
  input: 'Ingestion & Client Interface',
  processing: 'Feature / Data Processing',
  intelligence: 'AI Reasoning & Retrieval',
  output: 'Delivery & Visualization',
};

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    setActiveStageIdx(0);
    setSimulating(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleSimulate = () => {
    if (!project || simulating) return;
    setSimulating(true);
    setActiveStageIdx(0);
    project.architectureNodes.forEach((_, idx) => {
      if (idx === 0) return;
      window.setTimeout(() => setActiveStageIdx(idx), idx * 550);
    });
    window.setTimeout(
      () => setSimulating(false),
      project.architectureNodes.length * 550 + 250
    );
  };

  const activeNode =
    project?.architectureNodes[activeStageIdx] ?? project?.architectureNodes[0];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 dark:border-[#FF7A00]/40 bg-white/95 dark:bg-[#121624]/95 backdrop-blur-2xl shadow-[0_0_70px_rgba(255,122,0,0.2)]"
          >
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#121624]/95 backdrop-blur-md px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span className="rounded border border-[#FF7A00]/40 bg-[#FF7A00]/15 px-2 py-0.5 font-mono text-[11px] font-medium text-[#C2410C] dark:text-[#FDE68A]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {project.duration}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
                  {project.subtitle}
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 dark:border-white/10 text-[#475569] dark:text-[#94A3B8] transition-colors hover:border-[#FF7A00]/50 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="p-6 space-y-7">
              <ProjectVisual projectId={project.id} />

              <section>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#EA580C] dark:text-[#FF7A00] mb-2">
                  Problem Statement
                </h4>
                <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  {project.problemStatement}
                </p>
              </section>

              {/* Interactive System Architecture Diagram */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                    Interactive System Architecture
                  </h4>
                  <button
                    type="button"
                    onClick={handleSimulate}
                    disabled={simulating}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#FF7A00]/45 bg-[#FF7A00]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C2410C] dark:text-[#FDE68A] transition-colors hover:bg-[#FF7A00]/25 disabled:opacity-60"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>{simulating ? 'Tracing Flow...' : 'Trace Pipeline'}</span>
                  </button>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/90 bg-engineering-dots p-4 mb-3">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
                    {project.architectureNodes.map((node, i) => {
                      const isSelected = activeStageIdx === i;
                      return (
                        <motion.div
                          key={node.id}
                          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 280,
                            damping: 22,
                            delay: 0.08 + i * 0.07,
                          }}
                          className="relative flex items-center"
                        >
                          <button
                            type="button"
                            onClick={() => setActiveStageIdx(i)}
                            onMouseEnter={() => !simulating && setActiveStageIdx(i)}
                            className={`w-full text-left rounded-md border p-3 transition-all ${
                              isSelected
                                ? 'border-[#FF7A00] bg-orange-50/90 dark:bg-[#181E30] shadow-[0_0_18px_rgba(255,122,0,0.22)]'
                                : 'border-slate-200 dark:border-white/15 bg-white dark:bg-[#121624] hover:border-[#38BDF8]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                              <span>Stage 0{i + 1}</span>
                              {isSelected && (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
                              )}
                            </div>
                            <div className="mt-1 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              {node.label}
                            </div>
                            {node.sublabel && (
                              <div className="mt-0.5 font-mono text-[10px] text-[#0284C7] dark:text-[#38BDF8]">
                                {node.sublabel}
                              </div>
                            )}
                          </button>

                          {i < project.architectureNodes.length - 1 && (
                            <motion.div
                              animate={
                                prefersReducedMotion
                                  ? undefined
                                  : isSelected
                                    ? { x: [0, 4, 0], opacity: 1 }
                                    : { opacity: 0.45 }
                              }
                              transition={{ duration: 0.9, repeat: isSelected ? Infinity : 0 }}
                              className="hidden sm:block shrink-0 -mr-2 ml-1"
                            >
                              <ArrowRight
                                className={`h-4 w-4 ${
                                  isSelected ? 'text-[#FF7A00]' : 'text-[#94A3B8]'
                                }`}
                                aria-hidden="true"
                              />
                            </motion.div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Active Stage Inspector */}
                  {activeNode && (
                    <div className="mt-3 rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121624] px-3 py-2 font-mono text-[11px] flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#EA580C] dark:text-[#FF7A00] font-semibold">
                        0{activeStageIdx + 1} · {activeNode.label}
                      </span>
                      <span className="text-[#475569] dark:text-[#CBD5E1]">
                        {LAYER_LABELS[activeNode.layer]}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  {project.architectureOverview}
                </p>
              </section>

              <section>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8] mb-2.5">
                  Implementation Details
                </h4>
                <ul className="space-y-2">
                  {project.implementationDetails.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <section className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/80 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#EA580C] dark:text-[#FF7A00] mb-2.5">
                    Engineering Challenges
                  </h4>
                  <ul className="space-y-2">
                    {project.engineeringChallenges.map((challenge, idx) => (
                      <li key={idx} className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        • {challenge}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/80 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8] mb-2.5">
                    Key Technical Decisions
                  </h4>
                  <ul className="space-y-2">
                    {project.keyTechnicalDecisions.map((decision, idx) => (
                      <li key={idx} className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        • {decision}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {project.results && project.results.length > 0 && (
                <section className="rounded-lg border border-[#FF7A00]/35 bg-gradient-to-r from-[#FF7A00]/15 to-[#FACC15]/10 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#C2410C] dark:text-[#FDE68A] mb-2">
                    Mission Outcomes
                  </h4>
                  <ul className="space-y-1.5">
                    {project.results.map((result, idx) => (
                      <li key={idx} className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        • {result}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/80 px-2.5 py-1 font-mono text-xs text-[#334155] dark:text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {(project.githubUrl || project.liveUrl) && (
                <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B0D14] px-4 py-2 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#FF7A00] hover:text-[#EA580C]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#FF7A00] to-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0B0D14]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demonstration</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
