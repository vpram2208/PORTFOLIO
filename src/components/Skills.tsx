import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { SectionHeading } from './SectionHeading';
import { SkillVisual } from './SkillVisual';
import { skillCategories } from '../data/skills';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Jutsu', ids: [] as string[] },
  {
    id: 'ai-ml',
    label: 'AI, LLMs & ML',
    ids: ['generative-agentic-ai', 'ml-data-science'],
  },
  {
    id: 'systems',
    label: 'Backend & Distributed',
    ids: ['backend-databases', 'distributed-messaging'],
  },
  {
    id: 'web-deploy',
    label: 'Web, Cloud & Security',
    ids: ['web-technologies', 'developer-tools', 'languages-core', 'cybersecurity'],
  },
];

const CATEGORY_THEMES: Record<
  string,
  { border: string; badge: string; titleHover: string; pillHover: string }
> = {
  'generative-agentic-ai': {
    border: 'hover:border-[#FF7A00]/55 hover:shadow-[0_0_28px_rgba(255,122,0,0.14)]',
    badge: 'border-[#FF7A00]/45 bg-[#FF7A00]/15 text-[#C2410C] dark:text-[#FDBA74]',
    titleHover: 'group-hover:text-[#EA580C] dark:group-hover:text-[#FF7A00]',
    pillHover: 'hover:border-[#FF7A00]/55 hover:bg-[#FF7A00]/15 hover:text-[#C2410C] dark:hover:text-[#FDE68A]',
  },
  'ml-data-science': {
    border: 'hover:border-[#FACC15]/55 hover:shadow-[0_0_28px_rgba(250,204,21,0.12)]',
    badge: 'border-[#FACC15]/50 bg-[#FACC15]/15 text-[#A16207] dark:text-[#FEF08A]',
    titleHover: 'group-hover:text-[#CA8A04] dark:group-hover:text-[#FACC15]',
    pillHover: 'hover:border-[#FACC15]/55 hover:bg-[#FACC15]/15 hover:text-[#A16207] dark:hover:text-[#FEF08A]',
  },
  'languages-core': {
    border: 'hover:border-[#F97316]/55 hover:shadow-[0_0_28px_rgba(249,115,22,0.12)]',
    badge: 'border-[#F97316]/45 bg-[#F97316]/15 text-[#C2410C] dark:text-[#FED7AA]',
    titleHover: 'group-hover:text-[#EA580C] dark:group-hover:text-[#F97316]',
    pillHover: 'hover:border-[#F97316]/55 hover:bg-[#F97316]/15 hover:text-[#C2410C] dark:hover:text-[#FED7AA]',
  },
  'backend-databases': {
    border: 'hover:border-[#38BDF8]/55 hover:shadow-[0_0_28px_rgba(56,189,248,0.14)]',
    badge: 'border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#0369A1] dark:text-[#BAE6FD]',
    titleHover: 'group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8]',
    pillHover: 'hover:border-[#38BDF8]/55 hover:bg-[#38BDF8]/15 hover:text-[#0369A1] dark:hover:text-[#BAE6FD]',
  },
  'distributed-messaging': {
    border: 'hover:border-[#0EA5E9]/55 hover:shadow-[0_0_28px_rgba(14,165,233,0.14)]',
    badge: 'border-[#0EA5E9]/45 bg-[#0EA5E9]/15 text-[#0369A1] dark:text-[#BAE6FD]',
    titleHover: 'group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8]',
    pillHover: 'hover:border-[#0EA5E9]/55 hover:bg-[#0EA5E9]/15 hover:text-[#0369A1] dark:hover:text-[#BAE6FD]',
  },
  'web-technologies': {
    border: 'hover:border-[#FACC15]/55 hover:shadow-[0_0_28px_rgba(250,204,21,0.12)]',
    badge: 'border-[#FACC15]/50 bg-[#FACC15]/15 text-[#A16207] dark:text-[#FEF08A]',
    titleHover: 'group-hover:text-[#CA8A04] dark:group-hover:text-[#FACC15]',
    pillHover: 'hover:border-[#FACC15]/55 hover:bg-[#FACC15]/15 hover:text-[#A16207] dark:hover:text-[#FEF08A]',
  },
  'developer-tools': {
    border: 'hover:border-[#38BDF8]/55 hover:shadow-[0_0_28px_rgba(56,189,248,0.12)]',
    badge: 'border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#0369A1] dark:text-[#BAE6FD]',
    titleHover: 'group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8]',
    pillHover: 'hover:border-[#38BDF8]/55 hover:bg-[#38BDF8]/15 hover:text-[#0369A1] dark:hover:text-[#BAE6FD]',
  },
  cybersecurity: {
    border: 'hover:border-[#EF4444]/55 hover:shadow-[0_0_28px_rgba(239,68,68,0.14)]',
    badge: 'border-[#EF4444]/45 bg-[#EF4444]/15 text-[#B91C1C] dark:text-[#FCA5A5]',
    titleHover: 'group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444]',
    pillHover: 'hover:border-[#EF4444]/55 hover:bg-[#EF4444]/15 hover:text-[#B91C1C] dark:hover:text-[#FCA5A5]',
  },
};

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const filteredCategories = useMemo(() => {
    const group = FILTER_GROUPS.find((g) => g.id === activeGroup);
    const q = searchQuery.trim().toLowerCase();

    return skillCategories
      .filter((cat) => {
        if (group && group.ids.length > 0 && !group.ids.includes(cat.id)) {
          return false;
        }
        if (!q) return true;
        return (
          cat.title.toLowerCase().includes(q) ||
          cat.description.toLowerCase().includes(q) ||
          cat.skills.some((s) => s.toLowerCase().includes(q))
        );
      })
      .map((cat) => {
        if (!q) return cat;
        const matchingSkills = cat.skills.filter((s) => s.toLowerCase().includes(q));
        return matchingSkills.length > 0 ? { ...cat, skills: matchingSkills } : cat;
      });
  }, [activeGroup, searchQuery]);

  return (
    <AnimatedSection id="skills" ariaLabel="Technical Skills">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          title="Jutsu Stack & Technical Skills"
          subtitle="Core languages, AI/LLM frameworks, full-stack web & deployment, distributed messaging, and security tooling."
        />

        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skill domains">
            {FILTER_GROUPS.map((group) => {
              const isSelected = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`relative rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                    isSelected
                      ? 'text-[#0B0D14] font-semibold'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-gradient-to-r from-[#FF7A00] via-[#F97316] to-[#FACC15]"
                    />
                  )}
                  <span className="relative z-10">{group.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#EA580C] dark:text-[#FF7A00]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter jutsu (e.g. React, Kafka)..."
              aria-label="Filter technical skills"
              className="w-full rounded-md border border-slate-300 dark:border-white/10 bg-white/85 dark:bg-[#121624]/85 pl-8 pr-8 py-1.5 font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#64748B] backdrop-blur-xl focus:border-[#FF7A00] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredCategories.map((category, idx) => {
            const theme = CATEGORY_THEMES[category.id] ?? CATEGORY_THEMES['distributed-messaging'];
            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 24,
                  delay: idx * 0.04,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`group rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#121624]/80 p-6 backdrop-blur-2xl transition-all duration-200 ${theme.border}`}
              >
                <SkillVisual categoryId={category.id} />

                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className={`text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] transition-colors ${theme.titleHover}`}>
                    {category.title}
                  </h3>
                  <span className={`rounded border px-1.5 py-0.5 font-mono text-[11px] ${theme.badge}`}>
                    {String(category.skills.length).padStart(2, '0')}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-4">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
                      className={`inline-flex items-center rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0D14]/85 px-2.5 py-1 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] transition-colors ${theme.pillHover}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#121624]/80 p-8 text-center backdrop-blur-2xl">
            <p className="font-mono text-sm text-[#475569] dark:text-[#94A3B8]">
              No matching skills found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveGroup('all');
                setSearchQuery('');
              }}
              className="mt-3 rounded-md border border-[#FF7A00]/45 bg-[#FF7A00]/15 px-3 py-1 font-mono text-xs text-[#C2410C] dark:text-[#FDE68A] hover:bg-[#FF7A00]/25"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
