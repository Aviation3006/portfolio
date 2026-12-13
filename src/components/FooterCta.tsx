import { useEffect, useState } from 'react';
import { ArrowSquareOut, Check, Copy, EnvelopeSimple } from '@phosphor-icons/react';
import { SITE_CONFIG } from '../data/portfolioData';
import { FlutedGlassBackdrop } from './FlutedGlassBackdrop';
import { Magnetic } from './Magnetic';

interface FooterCtaProps {
  selectedInterest: string | null;
}

export function FooterCta({ selectedInterest }: FooterCtaProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
    } catch {
      const input = document.createElement('input');
      input.value = SITE_CONFIG.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
    }
  };

  const mailSubject = encodeURIComponent(
    selectedInterest ? `${selectedInterest} — Agency Inquiry` : 'Agency Build Partner Inquiry',
  );

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#0E192D] pt-24 sm:pt-32 pb-12">
      <FlutedGlassBackdrop variant="footer" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="pb-14 sm:pb-20 border-b border-[rgba(244,237,224,0.14)]">
          <p className="font-mono text-xs text-[#A7B4C9] mb-5">
            {selectedInterest
              ? `SELECTED TRACK // ${selectedInterest.toUpperCase()}`
              : 'DIRECT INQUIRY // Q1 CAPACITY'}
          </p>

          <h2 className="font-display font-medium tracking-[-0.035em] leading-[0.98] text-[#F4EDE0] text-[clamp(2.4rem,6.2vw,5.4rem)] max-w-5xl">
            Need reliable dev capacity next week?
          </h2>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            {/* One-click Copy Email Button */}
            <Magnetic maxOffset={5} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#F26449] hover:bg-[#FF765C] px-7 py-3.5 min-h-[48px] text-sm sm:text-[15px] font-medium text-[#F4EDE0] shadow-[0_10px_28px_rgba(242,100,73,0.28)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check size={17} aria-hidden="true" />
                ) : (
                  <Copy size={17} aria-hidden="true" />
                )}
                <span>{copied ? 'Email copied to clipboard' : `Copy ${SITE_CONFIG.email}`}</span>
              </button>
            </Magnetic>

            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${mailSubject}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[rgba(244,237,224,0.2)] bg-[rgba(14,25,45,0.74)] backdrop-blur-md px-6 py-3.5 min-h-[48px] text-sm font-medium text-[#F4EDE0] hover:border-[rgba(244,237,224,0.42)] transition-colors"
            >
              <EnvelopeSimple size={17} className="text-[#F26449]" aria-hidden="true" />
              <span>Compose Brief</span>
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(244,237,224,0.16)] bg-[rgba(14,25,45,0.68)] backdrop-blur-md px-5 py-3.5 min-h-[48px] text-sm font-medium text-[#F4EDE0]/90 hover:text-[#F4EDE0] hover:border-[rgba(244,237,224,0.36)] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowSquareOut size={16} aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(244,237,224,0.16)] bg-[rgba(14,25,45,0.68)] backdrop-blur-md px-5 py-3.5 min-h-[48px] text-sm font-medium text-[#F4EDE0]/90 hover:text-[#F4EDE0] hover:border-[rgba(244,237,224,0.36)] transition-colors"
            >
              <span>GitHub</span>
              <ArrowSquareOut size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-[#A7B4C9]">
          <span>{SITE_CONFIG.brandName} // WHITE-LABEL ENGINEERING &amp; MOTION BUILD PARTNER</span>
          <span>REACT / TYPESCRIPT / GSAP / MOTION / LENIS</span>
        </div>
      </div>
    </footer>
  );
}
