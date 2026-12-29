import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { trainingShowcase } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function TrainerShowcase() {
  const [selectedEventId, setSelectedEventId] = useState(trainingShowcase.events[0].id);

  const activeEvent =
    trainingShowcase.events.find((ev) => ev.id === selectedEventId) ||
    trainingShowcase.events[0];

  useEffect(() => {
    trainingShowcase.events.forEach((ev) => {
      ev.media.forEach((m) => {
        if (m.type === 'image') {
          const img = new Image();
          img.src = m.src;
        }
      });
    });
  }, []);

  return (
    <section id="training" className="scroll-mt-16 border-b border-rule bg-pane">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-muted">{trainingShowcase.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {trainingShowcase.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
            {trainingShowcase.description}
          </p>
        </div>

        {/* Simple Event Tabs */}
        <div
          role="tablist"
          aria-label="Pilih event pelatihan"
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-rule"
        >
          {trainingShowcase.events.map((ev) => {
            const isActive = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedEventId(ev.id)}
                className={`relative pb-3 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span>{ev.title}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeTrainingTab"
                    transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-ink"
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeEvent.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="mt-10 grid gap-10 lg:grid-cols-12"
          >
          <div className="lg:col-span-4">
            <h3 className="font-display text-xl font-semibold text-ink">
              {activeEvent.title}
            </h3>
            <p className="mt-1 text-sm text-ink/75">{activeEvent.subtitle}</p>
            <p className="mt-3 text-xs text-muted">
              {activeEvent.role} · {activeEvent.location} · {activeEvent.date}
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-muted">{activeEvent.summary}</p>

            <div className="mt-8 border-t border-rule pt-5">
              <p className="mb-3 text-xs font-medium text-muted">
                20+ Event &amp; Pelatihan Lintas Kota
              </p>
              <ul className="space-y-2.5 text-xs">
                {trainingShowcase.engagements.map((item) => (
                  <li key={item.name} className="flex flex-col gap-0.5">
                    <span className="font-medium text-ink">{item.name}</span>
                    <span className="text-muted">
                      {item.location} · {item.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {activeEvent.media.map((item) => (
                <figure key={item.src} className="flex flex-col">
                  <div
                    className={`relative w-full overflow-hidden border border-rule bg-canvas ${
                      item.type === 'video'
                        ? 'aspect-[9/14]'
                        : item.src.includes('photos/') ||
                            item.src.includes('fyep-') ||
                            item.src.includes('imarks-class-') ||
                            item.src.includes('event-series-')
                          ? 'aspect-[4/3]'
                          : 'aspect-[4/5]'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <video
                        controls
                        playsInline
                        preload="none"
                        poster={item.poster}
                        className="h-full w-full object-cover object-center"
                      >
                        <source src={item.src} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="eager"
                        className={`h-full w-full object-cover ${
                          item.src.includes('tuban') ? 'object-[50%_20%]' : 'object-center'
                        }`}
                      />
                    )}
                  </div>
                  <figcaption className="mt-2.5 text-xs leading-relaxed text-muted">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}

              {activeEvent.media.length === 1 && (
                <div className="flex flex-col justify-between border border-rule bg-canvas p-6">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                      Detail Kegiatan
                    </p>
                    <h4 className="mt-2 font-display text-lg font-semibold text-ink">
                      {activeEvent.subtitle}
                    </h4>
                  </div>

                  <dl className="mt-6 space-y-3 border-t border-rule pt-4 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Peran</dt>
                      <dd className="text-right font-medium text-ink">{activeEvent.role}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Lokasi</dt>
                      <dd className="text-right font-medium text-ink">{activeEvent.location}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Waktu</dt>
                      <dd className="text-right font-medium text-ink">{activeEvent.date}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Format</dt>
                      <dd className="text-right font-medium text-ink">Kelas &amp; Sesi Tanya Jawab</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
