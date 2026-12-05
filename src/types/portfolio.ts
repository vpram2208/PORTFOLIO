export interface SocialLink {
  label: string;
  href: string;
  type: 'github' | 'linkedin' | 'email';
  isPlaceholder?: boolean;
}

export interface ProfileData {
  name: string;
  monogram: string;
  headlineRole: string;
  positioning: string;
  location: string;
  email: string;
  heroStatement: string;
  heroFocusTags: string[];
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
  }[];
  socialLinks: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  summary: string;
  technologies: string[];
  contributions: {
    title: string;
    detail: string;
  }[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: 'input' | 'processing' | 'intelligence' | 'output';
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  category: string;
  shortDescription: string;
  technologies: string[];
  problemStatement: string;
  architectureOverview: string;
  architectureNodes: ArchitectureNode[];
  implementationDetails: string[];
  engineeringChallenges: string[];
  keyTechnicalDecisions: string[];
  results?: string[];
  githubUrl?: string;
  liveUrl?: string;
}
