'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/lib/portfolio-data';
import ProjectModal from './ProjectModal';

const badgeBgClass: Record<ProjectItem['badgeColor'], string> = {
  lime: 'bg-lime',
  mint: 'bg-mint',
  yellow: 'bg-yellow',
};

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-cream border-b border-ink"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
              (03)
            </span>
            <h2
              id="work-heading"
              className="font-display text-section-mobile md:text-section uppercase text-ink"
            >
              SELECTED WORK
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-1.5 rounded-full border border-ink font-mono text-mono-sm uppercase text-ink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    isActive
                      ? 'bg-lime'
                      : 'bg-cream hover:bg-cream-alt'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="bg-cream-alt border border-ink rounded-xl p-6 flex flex-col justify-between gap-5 hover:bg-yellow/20 transition-colors duration-150"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full border border-ink font-mono text-mono-sm uppercase text-ink whitespace-nowrap ${badgeBgClass[project.badgeColor]}`}
                    >
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-ink-muted whitespace-nowrap">
                      {project.scopeLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-card-title uppercase text-ink">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-ink-muted text-pretty">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-dashed border-ink-soft">
                  <span className="font-mono text-mono-sm text-ink">
                    {project.stackSummary}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-ink bg-cream font-mono text-mono-sm uppercase text-ink hover:bg-lime transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
                  >
                    <span>DETAILS</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
