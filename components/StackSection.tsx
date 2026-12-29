import { STACK_ITEMS } from '@/lib/portfolio-data';

export default function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="bg-cream border-b border-ink"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
              (01)
            </span>
            <h2
              id="stack-heading"
              className="font-display text-section-mobile md:text-section uppercase text-ink"
            >
              WHAT I WORK WITH
            </h2>
          </div>
          <span className="font-mono text-mono-sm uppercase tracking-wider text-ink-muted">
            {'// LANGUAGES & TOOLS'}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-dashed divide-ink-soft border-y border-dashed border-ink-soft">
          {STACK_ITEMS.map((item) => (
            <div
              key={item.index}
              className="py-6 px-4 -mx-4 rounded-lg hover:bg-lime transition-colors duration-150 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center group"
            >
              <div className="lg:col-span-6 flex items-baseline gap-5">
                <span className="font-display text-row-title text-ink-muted/60 group-hover:text-ink transition-colors duration-150 tabular-nums shrink-0">
                  {item.index}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-row-title uppercase text-ink">
                    {item.title}
                  </h3>
                  <p className="font-mono text-mono-sm text-ink-muted group-hover:text-ink transition-colors duration-150 text-pretty">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full border border-ink bg-cream font-mono text-mono-sm uppercase text-ink whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
