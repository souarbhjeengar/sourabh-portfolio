export default function ManifestoSection() {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className="bg-ink text-cream border-b border-ink"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20 flex flex-col gap-8">
        <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-muted">
          {'// MANIFESTO'}
        </span>

        <h2
          id="manifesto-heading"
          className="font-display text-manifesto-mobile md:text-manifesto uppercase tracking-tight flex flex-col gap-2"
        >
          <span className="flex flex-wrap items-center gap-3">
            <span>I BUILD</span>
            <span className="px-4 py-1 bg-lime text-ink">FRONT.</span>
            <span className="px-4 py-1 bg-mint text-ink">BACK.</span>
          </span>
          <span className="flex flex-wrap items-center gap-3">
            <span>I LEAD</span>
            <span className="px-4 py-1 bg-yellow text-ink">SHIPPING.</span>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-2">
          <p className="md:col-span-7 font-mono text-mono-md text-dark-muted text-pretty">
            Full-stack developer and team lead with 5+ years of experience across Laravel, React.js, Next.js, Node.js, and MySQL. From SRS and multi-tenant database isolation to Linux servers, WebSockets, and payment checkouts—one accountable owner end to end.
          </p>
          <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
            <div className="px-4 py-3 border border-dark-muted/40 rounded-lg flex flex-col">
              <span className="font-mono text-mono-sm text-dark-muted">
                EXPERIENCE
              </span>
              <span className="font-display text-row-title text-lime tabular-nums">
                5+ YEARS
              </span>
            </div>
            <div className="px-4 py-3 border border-dark-muted/40 rounded-lg flex flex-col">
              <span className="font-mono text-mono-sm text-dark-muted">
                SYSTEMS
              </span>
              <span className="font-display text-row-title text-yellow tabular-nums">
                MULTI-TENANT
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
