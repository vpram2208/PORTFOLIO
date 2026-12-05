import { AnimatedSection } from './AnimatedSection';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';
import { projectsList } from '../data/projects';
import type { ProjectCaseStudy } from '../types/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <AnimatedSection id="projects" ariaLabel="Featured Projects">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          title="S-Rank Engineering Missions"
          subtitle="Selected case studies across LLM orchestration, domain-adapted RAG, geospatial clustering, and multimodal AI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projectsList.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
