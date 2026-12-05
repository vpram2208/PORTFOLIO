import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { ProjectCaseStudy } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { TiltCard } from './TiltCard';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  onSelect: (project: ProjectCaseStudy) => void;
}

const PROJECT_ACCENTS: Record<
  string,
  { badge: string; border: string; titleHover: string; button: string; arrow: string }
> = {
  'terrascope-ai': {
    badge: 'border-[#38BDF8]/40 bg-[#38BDF8]/12 text-[#0369A1] dark:text-[#BAE6FD]',
    border: 'group-hover:border-[#38BDF8]/55 group-hover:shadow-[0_0_38px_rgba(56,189,248,0.16)]',
    titleHover: 'group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8]',
    button: 'border-[#38BDF8]/40 hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-[#0369A1] dark:hover:text-[#BAE6FD]',
    arrow: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
  'handwritten-doc-qa': {
    badge: 'border-[#FF7A00]/40 bg-[#FF7A00]/15 text-[#C2410C] dark:text-[#FDE68A]',
    border: 'group-hover:border-[#FF7A00]/55 group-hover:shadow-[0_0_38px_rgba(255,122,0,0.18)]',
    titleHover: 'group-hover:text-[#EA580C] dark:group-hover:text-[#FF7A00]',
    button: 'border-[#FF7A00]/45 hover:border-[#FF7A00] hover:bg-[#FF7A00]/15 hover:text-[#C2410C] dark:hover:text-[#FDE68A]',
    arrow: 'text-[#EA580C] dark:text-[#FF7A00]',
  },
  'nutrition-measure': {
    badge: 'border-[#FACC15]/50 bg-[#FACC15]/15 text-[#A16207] dark:text-[#FEF08A]',
    border: 'group-hover:border-[#FACC15]/55 group-hover:shadow-[0_0_38px_rgba(250,204,21,0.15)]',
    titleHover: 'group-hover:text-[#CA8A04] dark:group-hover:text-[#FACC15]',
    button: 'border-[#FACC15]/50 hover:border-[#FACC15] hover:bg-[#FACC15]/15 hover:text-[#A16207] dark:hover:text-[#FEF08A]',
    arrow: 'text-[#CA8A04] dark:text-[#FACC15]',
  },
};

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const accent = PROJECT_ACCENTS[project.id] ?? PROJECT_ACCENTS['terrascope-ai'];

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 22,
        delay: index * 0.08,
      }}
      className="flex"
    >
      <TiltCard maxTilt={4.5} className="group w-full flex">
        <article
          className={`relative flex w-full flex-col justify-between rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#121624]/80 p-6 backdrop-blur-2xl transition-all duration-200 ${accent.border}`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${accent.badge}`}
              >
                <Layers className="h-3 w-3" aria-hidden="true" />
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                {project.duration}
              </span>
            </div>

            <ProjectVisual projectId={project.id} />

            <h3 className={`text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] transition-colors ${accent.titleHover}`}>
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              {project.subtitle}
            </p>

            <p className="mt-4 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
              {project.shortDescription}
            </p>

            <div className="mt-5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] mb-2">
                Pipeline Flow
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#334155] dark:text-[#CBD5E1]">
                {project.architectureNodes.map((node, i) => (
                  <span key={node.id} className="inline-flex items-center gap-1.5">
                    <span className="rounded bg-white dark:bg-[#121624] border border-slate-200 dark:border-white/10 px-2 py-0.5 transition-colors group-hover:border-slate-300 dark:group-hover:border-white/25">
                      {node.label}
                    </span>
                    {i < project.architectureNodes.length - 1 && (
                      <motion.span
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { x: [0, 2, 0], opacity: [0.5, 1, 0.5] }
                        }
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: i * 0.25,
                        }}
                        className={accent.arrow}
                        aria-hidden="true"
                      >
                        →
                      </motion.span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {project.results && project.results.length > 0 && (
              <div className="mt-4 rounded-lg border border-[#FF7A00]/35 bg-gradient-to-r from-[#FF7A00]/15 to-[#FACC15]/10 px-3.5 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#C2410C] dark:text-[#FDE68A] block mb-1">
                  Mission Outcomes
                </span>
                <p className="text-xs text-[#0F172A] dark:text-[#F8FAFC] leading-relaxed">
                  {project.results[0]}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-2 py-0.5 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 6 && (
                <span className="rounded border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-2 py-0.5 font-mono text-[11px] text-[#64748B]">
                  +{project.technologies.length - 6}
                </span>
              )}
            </div>

            <motion.button
              type="button"
              onClick={() => onSelect(project)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className={`relative z-20 inline-flex w-full items-center justify-between rounded-md border bg-slate-50 dark:bg-[#0B0D14]/90 px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] ${accent.button}`}
            >
              <span>Inspect Engineering Scroll</span>
              <ArrowUpRight
                className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${accent.arrow}`}
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
