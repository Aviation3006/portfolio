import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { useScrollControl } from '../lib/lenisContext';

export function StudioBenchCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useScrollControl();
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(0, { stiffness: 220, damping: 24, mass: 0.45 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 24, mass: 0.45 });
  const pointerX = useMotionValue(220);
  const pointerY = useMotionValue(110);
  const smoothX = useSpring(pointerX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 260, damping: 28 });

  const surfaceSheen = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(242, 100, 73, 0.14), rgba(244, 237, 224, 0.04) 44%, transparent 74%)`;
  const borderSheen = useMotionTemplate`radial-gradient(220px circle at ${smoothX}px ${smoothY}px, rgba(242, 100, 73, 0.62), rgba(244, 237, 224, 0.22) 45%, transparent 74%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    pointerX.set(localX);
    pointerY.set(localY);

    // Normalize to -0.5..0.5 and cap 3D tilt at +/- 3.5 degrees
    const normX = localX / rect.width - 0.5;
    const normY = localY / rect.height - 0.5;
    rotateY.set(Math.max(-3.5, Math.min(3.5, normX * 7)));
    rotateX.set(Math.max(-3.5, Math.min(3.5, -normY * 7)));
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    pointerX.jump(e.clientX - rect.left);
    pointerY.jump(e.clientY - rect.top);
    setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="w-full max-w-md">
      <motion.div
        ref={cardRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="hero-bench-reveal relative w-full overflow-hidden rounded-2xl border border-[rgba(244,237,224,0.14)] bg-[rgba(14,25,45,0.58)] backdrop-blur-[20px] p-5 sm:p-6 shadow-[0_24px_60px_rgba(7,14,28,0.45)] will-change-transform"
      >
        {/* Cursor-aware surface specular sheen */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: surfaceSheen,
            }}
          />
        )}

        {/* Cursor-aware masked 1px glass border rim sheen */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl p-[1px] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: borderSheen,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[rgba(244,237,224,0.12)]">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full bg-[#F26449] status-dot-pulse shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] sm:text-xs text-[#F4EDE0]">
                Available for New Projects · Remote
              </span>
            </div>
          </div>

          {/* Two clean frosted inner rows */}
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(244,237,224,0.12)] bg-[rgba(20,34,59,0.55)] px-3.5 py-3">
              <div>
                <p className="text-sm font-medium text-[#F4EDE0]">Websites &amp; Landing Pages</p>
                <p className="text-xs text-[#A7B4C9]">Design to live site with smooth motion</p>
              </div>
              <span className="rounded-full border border-[rgba(244,237,224,0.16)] bg-[rgba(14,25,45,0.6)] px-3 py-1 font-mono text-[11px] text-[#F4EDE0] whitespace-nowrap shrink-0">
                3-5 days
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(244,237,224,0.12)] bg-[rgba(20,34,59,0.55)] px-3.5 py-3">
              <div>
                <p className="text-sm font-medium text-[#F4EDE0]">Web Apps &amp; AI Tools</p>
                <p className="text-xs text-[#A7B4C9]">Dashboards, backends &amp; automation</p>
              </div>
              <span className="rounded-full border border-[rgba(244,237,224,0.16)] bg-[rgba(14,25,45,0.6)] px-3 py-1 font-mono text-[11px] text-[#F4EDE0] whitespace-nowrap shrink-0">
                1-2 weeks
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-[rgba(244,237,224,0.1)]">
            <span className="font-mono text-[11px] text-[#A7B4C9]">FIRST PREVIEW</span>
            <span className="rounded-full bg-[rgba(242,100,73,0.16)] border border-[rgba(242,100,73,0.35)] px-3 py-1 font-mono text-[11px] text-[#F4EDE0]">
              Live link in 48h
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
