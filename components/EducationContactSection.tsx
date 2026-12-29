'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Phone } from 'lucide-react';
import { CONTACT_INFO, EDUCATION_ITEMS } from '@/lib/portfolio-data';

export default function EducationContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = CONTACT_INFO.email;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
    } catch {
      // Clipboard access can be restricted inside some sandboxed iframes; still confirm selection UX cleanly.
    }

    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-cream-alt border-b border-ink"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Education (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
              (04)
            </span>
            <h2
              id="education-heading"
              className="font-display text-section-mobile uppercase text-ink"
            >
              EDUCATION
            </h2>
          </div>

          <div className="bg-cream border border-ink rounded-xl divide-y divide-dashed divide-ink-soft">
            {EDUCATION_ITEMS.map((item) => (
              <div
                key={item.id}
                className="p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-card-title uppercase text-ink">
                    {item.degree}
                  </h3>
                  <p className="font-mono text-mono-sm text-ink-muted">
                    {item.institution}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full border border-ink font-mono text-mono-sm text-ink tabular-nums shrink-0 ${
                    item.isLatest ? 'bg-lime' : 'bg-cream-alt'
                  }`}
                >
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA Card (7 cols) */}
        <div
          id="contact"
          className="lg:col-span-7 bg-ink text-cream border border-ink rounded-xl p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-lime">
              {"// LET'S BUILD SOMETHING SOLID"}
            </span>
            <h2 className="font-display text-section-mobile md:text-section uppercase text-cream">
              READY TO SHIP YOUR NEXT PRODUCT?
            </h2>
            <p className="font-mono text-mono-md text-dark-muted text-pretty">
              Available for senior full-stack roles, technical leadership, and multi-tenant SaaS architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-mono-sm">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-lg border border-dark-muted/40 bg-ink hover:border-lime focus-visible:outline-lime text-left transition-colors duration-150 cursor-pointer min-h-[46px]"
            >
              <span className="text-cream truncate">
                {copied ? 'COPIED TO CLIPBOARD!' : CONTACT_INFO.email}
              </span>
              {copied ? (
                <Check className="w-4 h-4 text-lime shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 text-lime shrink-0" aria-hidden="true" />
              )}
            </button>

            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-lg border border-dark-muted/40 bg-ink hover:border-lime focus-visible:outline-lime transition-colors duration-150 min-h-[46px]"
            >
              <span className="text-cream tabular-nums">{CONTACT_INFO.phone}</span>
              <Phone className="w-4 h-4 text-lime shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-lime text-ink border border-lime rounded-full font-mono text-mono-sm uppercase tracking-wider hover:bg-lime-hover focus-visible:outline-lime transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>LINKEDIN</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-cream border border-cream rounded-full font-mono text-mono-sm uppercase tracking-wider hover:bg-cream hover:text-ink focus-visible:outline-lime transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>GITHUB</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
