import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { ENGAGEMENT_MODELS } from '../data/portfolioData';
import { useScrollControl } from '../lib/lenisContext';

gsap.registerPlugin(ScrollTrigger);

interface EngagementModelsProps {
  onSelectModel: (modelTitle: string) => void;
}

export function EngagementModels({ onSelectModel }: EngagementModelsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollTo, prefersReducedMotion } = useScrollControl();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      gsap.from('.engagement-col-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.5,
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

  const handleModelAction = (title: string) => {
    onSelectModel(title);
    scrollTo('#contact');
  };

  return (
    <section
      id="engagement"
      ref={sectionRef}
      className="bg-[#0E192D] border-b border-[rgba(244,237,224,0.12)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 sm:pb-12">
          <div>
            <p className="font-mono text-xs text-[#A7B4C9] mb-3">HOW WE CAN WORK TOGETHER</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.04] text-[#F4EDE0]">
              Two simple ways to start.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A7B4C9]">
            CLEAR SCOPE · FAST TURNAROUND
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="engagement-col-reveal flex flex-col justify-between rounded-2xl border border-[rgba(244,237,224,0.12)] bg-[rgba(20,34,59,0.65)] backdrop-blur-md p-6 sm:p-10 lg:p-12"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-xs text-[#A7B4C9]">{model.index}</span>
                  <span className="rounded-full border border-[rgba(244,237,224,0.14)] bg-[rgba(14,25,45,0.65)] px-3 py-1 font-mono text-[11px] text-[#A7B4C9]">
                    {model.cadence}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#F4EDE0]">
                  {model.title}
                </h3>

                <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.6] text-[#A7B4C9] max-w-xl">
                  {model.summary}
                </p>

                <div className="mt-8 border-t border-[rgba(244,237,224,0.1)] pt-6">
                  <p className="font-mono text-[11px] text-[#A7B4C9] mb-4">WHAT&apos;S INCLUDED</p>
                  <ul className="space-y-3">
                    {model.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-[#F4EDE0]"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                            model.isPrimary ? 'bg-[#F26449]' : 'bg-[#A7B4C9]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[rgba(244,237,224,0.1)]">
                <button
                  type="button"
                  onClick={() => handleModelAction(model.title)}
                  className={
                    model.isPrimary
                      ? 'inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F26449] hover:bg-[#FF765C] px-7 py-3.5 min-h-[48px] text-sm sm:text-[15px] font-medium text-[#F4EDE0] shadow-[0_10px_28px_rgba(242,100,73,0.24)] transition-colors cursor-pointer'
                      : 'inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[rgba(244,237,224,0.2)] bg-[rgba(14,25,45,0.65)] px-7 py-3.5 min-h-[48px] text-sm sm:text-[15px] font-medium text-[#F4EDE0] hover:border-[rgba(244,237,224,0.42)] transition-colors cursor-pointer'
                  }
                >
                  <span>{model.ctaLabel}</span>
                  <ArrowUpRight
                    size={17}
                    className={model.isPrimary ? 'text-[#F4EDE0]' : 'text-[#F26449]'}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
