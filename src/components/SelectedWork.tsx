import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useSpring } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { PROJECTS, type ProjectSpec } from '../data/portfolioData';
import { useScrollControl } from '../lib/lenisContext';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkProps {
  onSelectProject: (project: ProjectSpec, triggerEl: HTMLElement | null) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = useScrollControl();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const previewX = useSpring(0, { stiffness: 360, damping: 34, mass: 0.45 });
  const previewY = useSpring(0, { stiffness: 360, damping: 34, mass: 0.45 });

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      gsap.from('.work-row-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const getClampedPreviewCoords = (e: React.PointerEvent<HTMLButtonElement>) => {
    const previewWidth = 360;
    const previewHeight = 264;
    const margin = 24;
    const clampedX = Math.min(
      e.clientX + 28,
      window.innerWidth - previewWidth - margin,
    );
    const clampedY = Math.max(
      84,
      Math.min(e.clientY - previewHeight / 2, window.innerHeight - previewHeight - margin),
    );
    return { clampedX, clampedY };
  };

  const handleRowPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch' || prefersReducedMotion) return;
    const { clampedX, clampedY } = getClampedPreviewCoords(e);
    previewX.set(clampedX);
    previewY.set(clampedY);
  };

  const handleRowPointerEnter = (projectId: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    const wasIdle = hoveredId === null;
    setHoveredId(projectId);
    if (prefersReducedMotion) return;
    const { clampedX, clampedY } = getClampedPreviewCoords(e);
    if (wasIdle) {
      previewX.jump(clampedX);
      previewY.jump(clampedY);
    } else {
      previewX.set(clampedX);
      previewY.set(clampedY);
    }
  };

  const activePreview = PROJECTS.find((p) => p.id === hoveredId) ?? null;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#0E192D] border-b border-[rgba(244,237,224,0.12)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 sm:pb-12 border-b border-[rgba(244,237,224,0.12)]">
          <div>
            <p className="font-mono text-xs text-[#A7B4C9] mb-3">SELECTED WORK</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.04] text-[#F4EDE0]">
              Production builds shipped to spec.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A7B4C9] sm:text-right">
            CLICK ANY BUILD FOR ARCHITECTURE + MOTION SPEC
          </p>
        </div>

        {/* Editorial Frosted Project Rows */}
        <div className="divide-y divide-[rgba(244,237,224,0.12)]">
          {PROJECTS.map((project) => {
            const isHovered = hoveredId === project.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={(e) => onSelectProject(project, e.currentTarget)}
                onPointerEnter={(e) => handleRowPointerEnter(project.id, e)}
                onPointerMove={handleRowPointerMove}
                onPointerLeave={() => setHoveredId((curr) => (curr === project.id ? null : curr))}
                className="work-row-reveal group relative w-full text-left py-8 sm:py-11 px-2 sm:px-4 transition-colors hover:bg-[rgba(20,34,59,0.52)] focus-visible:bg-[rgba(20,34,59,0.52)] cursor-pointer"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center">
                  {/* Index + Title */}
                  <div className="lg:col-span-5 flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-[#A7B4C9] shrink-0">
                      {project.index}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F4EDE0] group-hover:translate-x-1 transition-transform duration-200">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs text-[#A7B4C9]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Summary + Tags */}
                  <div className="lg:col-span-5 space-y-3.5 pl-0 sm:pl-10 lg:pl-0">
                    <p className="text-sm sm:text-[15px] leading-[1.58] text-[#A7B4C9] max-w-xl">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[rgba(244,237,224,0.14)] bg-[rgba(20,34,59,0.65)] px-3 py-1 font-mono text-[11px] text-[#F4EDE0]/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metric + Action cue */}
                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-4 pl-0 sm:pl-10 lg:pl-0">
                    <span className="font-mono text-xs text-[#A7B4C9] lg:hidden">
                      {project.metric}
                    </span>
                    <span className="inline-flex items-center gap-2.5 font-mono text-xs text-[#F4EDE0] shrink-0">
                      <span className="hidden sm:inline">Case Study</span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,237,224,0.18)] bg-[rgba(20,34,59,0.65)] text-[#F4EDE0] group-hover:border-[#F26449] group-hover:bg-[#F26449] group-hover:text-[#F4EDE0] transition-colors">
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </div>

                {/* Mobile/Tablet project preview */}
                <div className="mt-5 lg:hidden rounded-xl border border-[rgba(244,237,224,0.14)] bg-[#14223B] aspect-[16/10] overflow-hidden">
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Coral active left indicator */}
                {isHovered && !prefersReducedMotion && (
                  <motion.span
                    layoutId="work-row-indicator"
                    className="hidden lg:block absolute left-0 top-3 bottom-3 w-[2px] rounded-full bg-[#F26449]"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Motion Floating Hover Preview */}
      <AnimatePresence>
        {activePreview && !prefersReducedMotion && (
          <motion.div
            key="hover-preview-frame"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: previewX,
              y: previewY,
            }}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block w-[360px] overflow-hidden rounded-2xl border border-[rgba(244,237,224,0.18)] bg-[rgba(14,25,45,0.92)] backdrop-blur-xl shadow-[0_28px_70px_rgba(7,14,28,0.68)]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[rgba(244,237,224,0.12)] bg-[#14223B]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreview.id}
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.14 }}
                  className="h-full w-full"
                >
                  <img
                    src={activePreview.imageSrc}
                    alt=""
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 bg-[rgba(20,34,59,0.72)]">
              <span className="font-mono text-[11px] text-[#F4EDE0]">
                {activePreview.index} // {activePreview.title}
              </span>
              <span className="font-mono text-[11px] text-[#A7B4C9]">
                {activePreview.metric}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
