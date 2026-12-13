import { useRef } from 'react';
import { motion, useSpring } from 'motion/react';
import { useScrollControl } from '../lib/lenisContext';

interface MagneticProps {
  children: React.ReactNode;
  maxOffset?: number;
  className?: string;
}

/**
 * Applies subtle damped magnetic cursor pull (4-6px max) on pointer devices.
 * Automatically disabled on touch inputs and when prefers-reduced-motion is active.
 */
export function Magnetic({ children, maxOffset = 5, className = '' }: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useScrollControl();

  const x = useSpring(0, { stiffness: 280, damping: 22, mass: 0.35 });
  const y = useSpring(0, { stiffness: 280, damping: 22, mass: 0.35 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    x.set(Math.max(-maxOffset, Math.min(maxOffset, relX * maxOffset)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, relY * maxOffset)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
