import { editorialMockups } from '../data/portfolioData';

export default function EditorialMockupSection() {
  return (
    <section
      id="editorial-mockup"
      className="scroll-mt-16 border-b border-rule bg-canvas"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-muted">
            Editorial Preview · Annual Report
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Mockup Halaman Annual Report
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            Gambaran penempatan foto korporat dan kemitraan pada layout dua halaman laporan tahunan.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {editorialMockups.map((item) => (
            <div key={item.id} className="border border-rule bg-pane p-4 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span className="font-medium text-ink">{item.title}</span>
                <span>
                  {item.tag} · {item.year}
                </span>
              </div>

              {/* 2-Page Open Book Spread Simulation */}
              <div className="grid border border-rule bg-canvas shadow-sm lg:grid-cols-2">
                {/* Left Page */}
                <div className="flex flex-col justify-between border-b border-rule p-6 sm:p-8 lg:border-b-0 lg:border-r">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {item.edition}
                    </p>
                    <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink">
                      {item.headline}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>

                  <figure className="mt-6">
                    <div
                      className={`overflow-hidden border border-rule bg-pane ${
                        item.leftPhoto.includes('direksi-01')
                          ? 'mx-auto aspect-[4/5] w-full max-w-[260px]'
                          : 'aspect-[4/3] w-full'
                      }`}
                    >
                      <img
                        src={item.leftPhoto}
                        alt={item.captionLeft}
                        loading="lazy"
                        className={`h-full w-full object-cover ${
                          item.leftPhoto.includes('direksi-01') ? 'object-top' : 'object-center'
                        }`}
                      />
                    </div>
                    <figcaption
                      className={`mt-2 text-[11px] text-muted ${
                        item.leftPhoto.includes('direksi-01') ? 'text-center' : ''
                      }`}
                    >
                      {item.captionLeft}
                    </figcaption>
                  </figure>
                </div>

                {/* Right Page */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <figure>
                    <div className="aspect-[4/3] w-full overflow-hidden border border-rule bg-pane">
                      <img
                        src={item.rightPhoto}
                        alt={item.captionRight}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[11px] text-muted">
                      {item.captionRight}
                    </figcaption>
                  </figure>

                  <div className="mt-8 flex items-center justify-between border-t border-rule pt-4 text-[11px] text-muted">
                    <span>Fotografi asli oleh Syahrizal AM</span>
                    <span>{item.year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
