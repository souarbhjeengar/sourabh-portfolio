'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { ProjectItem } from '@/lib/portfolio-data';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-ink/70"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-cream border-2 border-ink rounded-xl max-w-xl w-full p-6 md:p-8 flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-dashed border-ink-soft pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-ink-muted">
                  {project.modalTag}
                </span>
                <h3
                  id="modal-title"
                  className="font-display text-row-title uppercase text-ink"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-ink bg-lime flex items-center justify-center text-ink hover:bg-lime-hover transition-colors duration-150 shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-md text-ink-muted text-pretty">
              {project.modalDescription}
            </p>

            <div className="bg-cream-alt border border-ink rounded-lg p-4 flex flex-col gap-2">
              <span className="font-mono text-mono-sm uppercase text-ink">
                KEY HIGHLIGHTS
              </span>
              <ul className="font-body text-body-md text-ink list-disc pl-5 flex flex-col gap-1.5">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="font-mono text-mono-sm uppercase text-ink-muted">
              {project.modalStack}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
