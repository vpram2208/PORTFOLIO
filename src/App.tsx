import { useEffect, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { Terminal } from 'lucide-react';
import { FuturisticBackdrop } from './components/FuturisticBackdrop';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { PortfolioTerminal } from './components/PortfolioTerminal';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import type { ProjectCaseStudy } from './types/portfolio';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const { theme, toggleTheme } = useTheme();
  const [visitorName, setVisitorName] = useState('');
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B0D14] dark:text-[#F8FAFC] transition-colors duration-300">
        <FuturisticBackdrop theme={theme} />
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#FF7A00] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0B0D14]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main id="main-content" className="relative z-10 flex-1">
          <Hero
            visitorName={visitorName}
            onVisitorNameChange={setVisitorName}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <About />
          <Skills />
          <Experience />
          <Projects onSelectProject={setSelectedProject} />
          <Contact
            visitorName={visitorName}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
        </main>

        <Footer />

        {/* Interactive Case Study Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Interactive Sage AI Console */}
        <PortfolioTerminal
          open={terminalOpen}
          visitorName={visitorName}
          onClose={() => setTerminalOpen(false)}
          onOpenProject={(project) => setSelectedProject(project)}
        />

        {/* Floating Naruto Sage AI Launcher */}
        <motion.button
          type="button"
          onClick={() => setTerminalOpen(true)}
          aria-label="Open interactive Sage AI console"
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="fixed bottom-5 right-5 z-30 rounded-full bg-gradient-to-r from-[#FF7A00] via-[#FACC15] to-[#38BDF8] p-[1.5px] shadow-[0_4px_24px_rgba(255,122,0,0.32)]"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-[#0B0D14]/95 px-4 py-2 font-mono text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC] backdrop-blur-md">
            <Terminal className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#FF7A00]" aria-hidden="true" />
            <span>Sage AI</span>
            <span className="hidden sm:inline text-[#CA8A04] dark:text-[#FACC15]">⌘K</span>
          </span>
        </motion.button>
      </div>
    </MotionConfig>
  );
}

export default App;
