'use client';

import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/portfolio-data';

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-cream border-b border-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 max-w-4xl"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ink bg-cream-alt font-mono text-mono-sm uppercase tracking-wider text-ink">
              <span className="w-2 h-2 rounded-full bg-ink shrink-0" aria-hidden="true" />
              <span>FULL-STACK ENGINEER &amp; PROJECT LEAD</span>
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-ink bg-lime font-mono text-mono-sm uppercase tracking-wider text-ink tabular-nums">
              5+ YRS · BIKANER, INDIA
            </span>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-hero-mobile md:text-hero uppercase text-ink tracking-tight"
          >
            <span className="inline-flex items-center gap-3 flex-wrap">
              <span>SOURABH</span>
              <motion.span
                whileHover={{ rotate: 12, scale: 1.04 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-ink text-lime border-4 border-lime font-display text-2xl md:text-3xl font-extrabold tracking-normal select-none"
                aria-hidden="true"
              >
                DEV
              </motion.span>
            </span>
            <br />
            <span>JINGAR</span>
          </h1>

          <p className="font-mono text-mono-md text-ink-muted max-w-2xl text-pretty">
            Building multi-tenant SaaS platforms, real-time WebSocket systems, and high-craft Laravel + React/Next.js applications from architecture to production.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-lime text-ink border border-ink rounded-full font-mono text-mono-sm uppercase tracking-wider hover:bg-lime-hover transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>DISCUSS A PROJECT</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cream text-ink border border-ink rounded-full font-mono text-mono-sm uppercase tracking-wider hover:bg-cream-alt transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>6 SHIPPED PROJECTS</span>
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 bg-cream text-ink border border-ink rounded-full font-mono text-mono-sm uppercase tracking-wider hover:bg-lime transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
