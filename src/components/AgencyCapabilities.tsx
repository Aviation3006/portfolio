import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BezierCurve, Cpu, GitBranch, ShieldCheck } from '@phosphor-icons/react';
import { AGENCY_CAPABILITIES } from '../data/portfolioData';
import { useScrollControl } from '../lib/lenisContext';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITY_ICONS = [ShieldCheck, BezierCurve, Cpu, GitBranch];

export function AgencyCapabilities() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = useScrollControl();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      gsap.from('.capability-cell-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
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

  return (
    <section
      id="agencies"
      ref={sectionRef}
      className="bg-[#0E192D] border-b border-[rgba(244,237,224,0.12)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 sm:pb-12">
          <div>
            <p className="font-mono text-xs text-[#A7B4C9] mb-3">FOR AGENCIES</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.04] text-[#F4EDE0]">
              Built for Agencies
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] leading-[1.58] text-[#A7B4C9]">
            Structured for creative directors and agency producers who need senior build precision without hiring overhead.
          </p>
        </div>

        {/* 4 Frosted Glass Architectural Cells */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {AGENCY_CAPABILITIES.map((cell, idx) => {
            const Icon = CAPABILITY_ICONS[idx] ?? ShieldCheck;
            return (
              <div
                key={cell.index}
                className="capability-cell-reveal group flex flex-col justify-between rounded-2xl border border-[rgba(244,237,224,0.12)] bg-[rgba(20,34,59,0.65)] backdrop-blur-md p-6 sm:p-9 lg:p-10 transition-colors hover:border-[rgba(244,237,224,0.24)] hover:bg-[rgba(20,34,59,0.82)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="font-mono text-xs text-[#A7B4C9]">
                      {cell.index} // {cell.specLabel}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,237,224,0.14)] bg-[rgba(14,25,45,0.55)] text-[#F4EDE0] group-hover:border-[rgba(242,100,73,0.45)] group-hover:text-[#F26449] transition-colors">
                      <Icon size={18} weight="regular" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[#F4EDE0]">
                    {cell.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.6] text-[#A7B4C9] max-w-lg">
                    {cell.description}
                  </p>
                </div>

                <p className="mt-8 pt-4 border-t border-[rgba(244,237,224,0.1)] font-mono text-xs text-[#A7B4C9]">
                  {cell.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
