import { EXPERIENCE_ITEMS } from '@/lib/portfolio-data';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-cream-alt border-b border-ink"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
              (02)
            </span>
            <h2
              id="experience-heading"
              className="font-display text-section-mobile md:text-section uppercase text-ink"
            >
              EMPLOYMENT HISTORY
            </h2>
          </div>
          <span className="font-mono text-mono-sm uppercase tracking-wider text-ink-muted tabular-nums">
            {'// JAN 2022 — PRESENT'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-cream border border-ink rounded-xl p-6 md:p-8 flex flex-col gap-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-dashed border-ink-soft pb-4">
                <div>
                  <h3 className="font-display text-card-title uppercase text-ink">
                    {item.role} — {item.company}
                  </h3>
                  <span className="font-mono text-mono-sm text-ink-muted">
                    {item.stackSummary}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center px-4 py-1.5 rounded-full border border-ink font-mono text-mono-sm uppercase text-ink tabular-nums self-start md:self-auto whitespace-nowrap shrink-0 ${
                    item.isCurrent ? 'bg-lime' : 'bg-cream-alt'
                  }`}
                >
                  {item.period}
                </span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 font-body text-body-md text-ink-muted list-disc pl-5">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
