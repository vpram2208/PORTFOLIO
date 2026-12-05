import type { ExperienceItem } from '../types/portfolio';

export const experienceList: ExperienceItem[] = [
  {
    id: 'qualizeal-ai-engineer',
    company: 'Qualizeal',
    role: 'AI Engineer',
    duration: '06/2026 – Present',
    summary:
      'Developing AI agent workflows, event-driven Python backend services, real-time communication pipelines, and full-stack application integrations.',
    technologies: [
      'Python',
      'AI Agents',
      'Apache Kafka',
      'Socket.IO',
      'REST APIs',
      'Databases',
    ],
    contributions: [
      {
        title: 'AI Agent Workflows',
        detail:
          'Built AI agents and integrated agent-based workflows to automate tasks and support intelligent application operations.',
      },
      {
        title: 'Event-Driven & Real-Time Systems',
        detail:
          'Worked with Apache Kafka and Socket.IO to support asynchronous event processing, real-time communication, and backend workflows.',
      },
      {
        title: 'Backend & Application Integration',
        detail:
          'Engineered backend services, RESTful API integrations, database operations, and frontend–backend integration across AI applications.',
      },
    ],
  },
];
