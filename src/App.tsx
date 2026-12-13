import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { ProjectSpec } from './data/portfolioData';
import { ScrollProvider } from './lib/lenisContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { AgencyCapabilities } from './components/AgencyCapabilities';
import { EngagementModels } from './components/EngagementModels';
import { FooterCta } from './components/FooterCta';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectSpec | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenProject = useCallback((project: ProjectSpec, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    setActiveProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    const trigger = lastTriggerRef.current;
    window.requestAnimationFrame(() => {
      trigger?.focus();
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProvider>
        <div className="min-h-screen bg-[#0E192D] text-[#F4EDE0]">
          <Navbar />
          <main>
            <Hero />
            <SelectedWork onSelectProject={handleOpenProject} />
            <AgencyCapabilities />
            <EngagementModels onSelectModel={setSelectedInterest} />
          </main>
          <FooterCta selectedInterest={selectedInterest} />
          <CaseStudyDrawer project={activeProject} onClose={handleCloseProject} />
        </div>
      </ScrollProvider>
    </MotionConfig>
  );
}
