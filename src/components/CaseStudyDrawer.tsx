import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowSquareOut, Code, X } from '@phosphor-icons/react';
import type { ProjectSpec } from '../data/portfolioData';
import { useScrollControl } from '../lib/lenisContext';

interface CaseStudyDrawerProps {
  project: ProjectSpec | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { pauseScroll, resumeScroll, prefersReducedMotion } = useScrollControl();

  useEffect(() => {
    if (!project) return;

    pauseScroll();
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      resumeScroll();
    };
  }, [project, onClose, pauseScroll, resumeScroll]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[rgba(7,14,28,0.78)] backdrop-blur-md"
          />

          {/* Slide-over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[rgba(244,237,224,0.14)] bg-[#0E192D] shadow-[-24px_0_80px_rgba(7,14,28,0.65)]"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(244,237,224,0.12)] bg-[rgba(14,25,45,0.9)] backdrop-blur-xl px-5 sm:px-8 py-4">
              <div className="flex items-center gap-3 font-mono text-xs text-[#A7B4C9]">
                <span>CASE STUDY {project.index}</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#F4EDE0]">{project.timeline}</span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,237,224,0.16)] bg-[rgba(20,34,59,0.65)] text-[#F4EDE0] hover:border-[rgba(244,237,224,0.38)] transition-colors cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 px-5 sm:px-8 py-7 sm:py-9 space-y-8">
              <div>
                <p className="font-mono text-xs text-[#A7B4C9] mb-2">
                  {project.deliveryRole}
                </p>
                <h2
                  id="drawer-project-title"
                  className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.06] text-[#F4EDE0]"
                >
                  {project.title}
                </h2>
                <p className="mt-2 font-mono text-xs sm:text-sm text-[#A7B4C9]">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-[1.6] text-[#A7B4C9]">
                  {project.summary}
                </p>
              </div>

              {/* Case-Study Drawer Header Hero Screenshot */}
              <div className="rounded-2xl border border-[rgba(244,237,224,0.16)] bg-[#14223B] aspect-[16/10] overflow-hidden">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Architecture Section */}
              <div className="border-t border-[rgba(244,237,224,0.12)] pt-6">
                <h3 className="font-mono text-xs text-[#F4EDE0] tracking-[0.04em] mb-4">
                  ARCHITECTURE
                </h3>
                <ul className="space-y-3">
                  {project.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-[1.6] text-[#A7B4C9]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#F26449]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Motion & UI Craft Section */}
              <div className="border-t border-[rgba(244,237,224,0.12)] pt-6">
                <h3 className="font-mono text-xs text-[#F4EDE0] tracking-[0.04em] mb-4">
                  MOTION / UI CRAFT
                </h3>
                <ul className="space-y-3">
                  {project.motionCraft.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-[1.6] text-[#A7B4C9]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#A7B4C9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="border-t border-[rgba(244,237,224,0.12)] pt-6">
                <h3 className="font-mono text-xs text-[#A7B4C9] mb-3">
                  PRODUCTION STACK
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[rgba(244,237,224,0.14)] bg-[rgba(20,34,59,0.65)] px-3 py-1 font-mono text-xs text-[#F4EDE0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Links */}
            <div className="sticky bottom-0 flex flex-col sm:flex-row gap-3 border-t border-[rgba(244,237,224,0.12)] bg-[rgba(14,25,45,0.92)] backdrop-blur-xl px-5 sm:px-8 py-4">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#F26449] hover:bg-[#FF765C] px-5 py-3 min-h-[44px] text-sm font-medium text-[#F4EDE0] transition-colors"
              >
                <span>{project.liveLabel}</span>
                <ArrowSquareOut size={16} aria-hidden="true" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(244,237,224,0.18)] bg-[rgba(20,34,59,0.65)] px-5 py-3 min-h-[44px] text-sm font-medium text-[#F4EDE0] hover:border-[rgba(244,237,224,0.4)] transition-colors"
              >
                <Code size={16} aria-hidden="true" />
                <span>GitHub Repository</span>
                <ArrowSquareOut size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
