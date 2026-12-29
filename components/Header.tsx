'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/portfolio-data';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-cream border-b border-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-card-title uppercase tracking-tight text-ink hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
        >
          SOURABH JINGAR®
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-mono-sm uppercase tracking-wider text-ink px-3 py-1 rounded-full border border-transparent hover:border-ink hover:bg-lime transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 md:px-5 py-2 bg-lime text-ink border border-ink rounded-full font-mono text-mono-sm uppercase tracking-wider hover:bg-lime-hover transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span>SAY HELLO</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink bg-cream text-ink hover:bg-cream-alt transition-colors duration-150 shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-ink bg-cream-alt px-6 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-mono-sm uppercase tracking-wider text-ink px-4 py-2.5 rounded-full border border-ink bg-cream hover:bg-lime transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
