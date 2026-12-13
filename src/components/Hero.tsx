import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { useScrollControl } from '../lib/lenisContext';
import { FlutedGlassBackdrop } from './FlutedGlassBackdrop';
import { Magnetic } from './Magnetic';
import { StudioBenchCard } from './StudioBenchCard';

gsap.registerPlugin(ScrollTrigger);

const TRUST_INDICATORS = [
  '100% White-Label & NDA',
  'Pixel-Exact Figma Builds',
  '48-Hour Staging Links',
  'Fixed-Scope Test Sprints',
];

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollTo, prefersReducedMotion } = useScrollControl();

  useGSAP(
    () => {
      if (prefersReducedMotion || !heroRef.current) return;

      // Masked upward line-by-line headline reveal (expo ease)
      gsap.from('.hero-line-reveal', {
        yPercent: 110,
        duration: 0.92,
        stagger: 0.11,
        ease: 'expo.out',
        clearProps: 'transform',
      });

      // Staggered fade-in for subhead, CTAs, frosted card, and trust strip
      gsap.from('.hero-fade-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-bench-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.78,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-trust-reveal', {
        y: 10,
        opacity: 0,
        duration: 0.65,
        delay: 0.34,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // ScrollTrigger depth parallax transitioning into Selected Work
      gsap.to('.hero-parallax-text', {
        yPercent: -10,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('.hero-parallax-bench', {
        yPercent: -18,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    },
    { scope: heroRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 sm:pt-28"
    >
      <FlutedGlassBackdrop variant="hero" />

      {/* Main Hero Canvas: Upper-Right Frosted Card + Bottom-Left Headline + Bottom-Right CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between gap-10 px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12">
        {/* Upper-Right Frosted Floating Card */}
        <div className="hero-parallax-bench order-2 lg:order-1 flex justify-start lg:justify-end lg:pt-4">
          <StudioBenchCard />
        </div>

        {/* Bottom Anchor Row: Bottom-Left Headline/Subhead + Bottom-Right CTAs */}
        <div className="hero-parallax-text order-1 lg:order-2 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12 pt-4 lg:pt-0">
          <div className="max-w-3xl">
            <h1 className="font-display font-medium tracking-[-0.035em] leading-[1.05] text-[#F4EDE0] text-[clamp(2.55rem,6.1vw,5.65rem)]">
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span className="hero-line-reveal block">You own the design.</span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span className="hero-line-reveal block">I engineer the build.</span>
              </span>
            </h1>

            <p className="hero-fade-reveal mt-5 sm:mt-6 max-w-[38rem] text-base sm:text-[18px] leading-[1.55] text-[#A7B4C9]">
              Full-stack engineering and 60fps motion builds for design, branding, and Webflow studios scaling beyond in-house bandwidth.
            </p>
          </div>

          <div className="hero-fade-reveal flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-end xl:items-center gap-3.5 sm:gap-5 shrink-0">
            <Magnetic maxOffset={5} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollTo('#engagement')}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F26449] hover:bg-[#FF765C] px-7 py-3.5 min-h-[48px] text-[15px] font-medium text-[#F4EDE0] shadow-[0_10px_28px_rgba(242,100,73,0.28)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => scrollTo('#work')}
              className="group inline-flex items-center justify-center gap-1.5 px-3 py-3 min-h-[44px] text-[15px] font-normal text-[#F4EDE0] hover:text-[#FF765C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View selected work</span>
              <ArrowUpRight
                size={16}
                className="text-[#F26449] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip with comfortable viewport breathing room */}
      <div className="hero-trust-reveal relative z-10 border-t border-[rgba(244,237,224,0.12)] bg-[rgba(14,25,45,0.65)] backdrop-blur-md pb-5 sm:pb-6">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 lg:grid-cols-4 gap-y-2.5 gap-x-4 lg:gap-0 lg:divide-x lg:divide-[rgba(244,237,224,0.1)] px-4 pt-4 sm:px-8 lg:px-12 lg:pt-0">
          {TRUST_INDICATORS.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 lg:py-4 lg:px-5 lg:first:pl-0 lg:last:pr-0 font-mono text-[11px] sm:text-xs text-[#A7B4C9]"
            >
              <span className="h-1 w-1 rounded-full bg-[#F26449] shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
