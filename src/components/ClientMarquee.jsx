import { clients } from '../data/portfolioData';

export default function ClientMarquee() {
  return (
    <section
      aria-label="Klien dan kolaborasi"
      className="border-b border-rule bg-pane"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <p className="mb-5 text-xs font-medium text-muted">Klien &amp; kolaborasi</p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
          {clients.map((name) => (
            <p
              key={name}
              className="font-display text-sm font-medium tracking-[-0.01em] text-ink"
            >
              {name}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
