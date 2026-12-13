import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, List, X } from '@phosphor-icons/react';
import { SITE_CONFIG } from '../data/portfolioData';
import { useScrollControl } from '../lib/lenisContext';
import { Magnetic } from './Magnetic';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'For Agencies', href: '#agencies' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { scrollTo, prefersReducedMotion } = useScrollControl();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#work');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveHref(href);
    scrollTo(href);
  };

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 py-3.5 sm:py-5 transition-colors duration-300 ${
        isScrolled
          ? 'bg-gradient-to-b from-[rgba(14,25,45,0.9)] via-[rgba(14,25,45,0.48)] to-transparent'
          : ''
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 sm:px-8 lg:px-12 gap-3">
        {/* Left: Clean wordmark with minimal geometric mark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          aria-label={SITE_CONFIG.brandMarkLabel}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full glass-nav-pill px-3.5 py-1.5 min-h-[42px] shrink-0 text-[#F4EDE0] hover:border-[rgba(244,237,224,0.34)] transition-colors shadow-[0_12px_36px_rgba(7,14,28,0.32)]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="0.75"
              y="0.75"
              width="22.5"
              height="22.5"
              rx="6"
              fill="rgba(18, 31, 56, 0.55)"
              stroke="rgba(244, 237, 224, 0.22)"
              strokeWidth="1.2"
            />
            <path
              d="M6.2 17V7H9.8L14.2 14.1V7H16.8V17H13.2L8.8 9.9V17H6.2Z"
              fill="#F4EDE0"
            />
            <circle cx="18.6" cy="15.6" r="1.6" fill="#F26449" />
          </svg>
          <span className="font-display text-sm sm:text-[15px] font-medium tracking-[-0.025em] text-[#F4EDE0] whitespace-nowrap">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Center: Floating translucent frosted-glass pill bar with Motion layoutId slider */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full glass-nav-pill px-2 py-1.5 shadow-[0_12px_36px_rgba(7,14,28,0.38)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 min-h-[36px] text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#F4EDE0]' : 'text-[#A7B4C9] hover:text-[#F4EDE0]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[rgba(244,237,224,0.09)] border border-[rgba(244,237,224,0.12)]"
                    aria-hidden="true"
                  />
                )}
                {isActive && (
                  <span
                    className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#F26449] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Magnetic action pill + mobile menu trigger */}
        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <Magnetic maxOffset={5}>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="group inline-flex items-center gap-2 rounded-full glass-nav-pill px-3.5 sm:px-4 py-2 min-h-[42px] text-xs sm:text-[13px] font-medium text-[#F4EDE0] hover:border-[rgba(244,237,224,0.34)] transition-colors whitespace-nowrap"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#F26449] status-dot-pulse shrink-0"
                aria-hidden="true"
              />
              <span>Start a Project</span>
              <ArrowUpRight
                size={14}
                className="text-[#F26449] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-[42px] w-[42px] rounded-full glass-nav-pill text-[#F4EDE0] hover:border-[rgba(244,237,224,0.34)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={17} aria-hidden="true" /> : <List size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible frosted navigation card */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden mx-4 mt-2.5 rounded-2xl glass-surface border border-[rgba(244,237,224,0.16)] p-2 shadow-[0_20px_50px_rgba(7,14,28,0.55)]"
        >
          <div className="flex flex-col divide-y divide-[rgba(244,237,224,0.1)]">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between px-3 min-h-[48px] text-sm font-medium text-[#F4EDE0]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#F26449]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight size={15} className="text-[#A7B4C9]" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
