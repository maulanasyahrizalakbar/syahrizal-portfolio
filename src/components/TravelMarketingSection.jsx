import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { travelFlagship } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function TravelMarketingSection() {
  const [activeGroupId, setActiveGroupId] = useState(travelFlagship.groups[0].id);

  const activeGroup =
    travelFlagship.groups.find((g) => g.id === activeGroupId) || travelFlagship.groups[0];

  useEffect(() => {
    travelFlagship.groups.forEach((g) => {
      g.posters.forEach((p) => {
        const img = new Image();
        img.src = p.src;
      });
    });
  }, []);

  return (
    <section
      id="travel-marketing"
      className="scroll-mt-16 border-b border-rule/60 bg-canvas"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Big Header + Giant Metrics */}
        <div className="grid gap-10 border-b border-rule pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-muted">{travelFlagship.eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              {travelFlagship.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px]">
              {travelFlagship.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 min-[460px]:grid-cols-3 sm:gap-6 lg:col-span-6">
            {travelFlagship.stats.map((s, idx) => (
              <div
                key={s.label}
                className={`border border-rule/75 bg-pane p-4 sm:p-5 ${
                  idx === 2 ? 'col-span-2 min-[460px]:col-span-1' : ''
                }`}
              >
                <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three Honest Scope Blocks: Tourism Board (End-to-End), Airlines (Travel Fair), Inbound (Monas) */}
        <div className="grid gap-8 border-b border-rule py-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="md:border-r md:border-rule md:pr-8">
            <h3 className="font-display text-base font-semibold text-ink">
              {travelFlagship.tourismScope.heading}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.75] text-muted">
              {travelFlagship.tourismScope.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {travelFlagship.tourismScope.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-rule bg-pane px-3 py-1 text-xs font-medium text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:border-r lg:border-rule lg:pr-8">
            <h3 className="font-display text-base font-semibold text-ink">
              {travelFlagship.airlineScope.heading}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.75] text-muted">
              {travelFlagship.airlineScope.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {travelFlagship.airlineScope.partners.map((partner) => (
                <span
                  key={partner}
                  className="border border-ink/20 bg-canvas px-3 py-1 text-xs font-medium text-ink"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-ink">
              {travelFlagship.inboundScope.heading}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.75] text-muted">
              {travelFlagship.inboundScope.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {travelFlagship.inboundScope.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-rule bg-pane px-3 py-1 text-xs font-medium text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Partner Poster Gallery Tabs */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Pilih mitra kampanye pariwisata"
            className="flex flex-wrap gap-x-6 gap-y-2 border-b border-rule"
          >
            {travelFlagship.groups.map((group) => {
              const isActive = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveGroupId(group.id)}
                  className={`relative pb-3 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{group.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTravelGroup"
                      transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeGroup.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeGroup.posters.map((poster) => (
              <figure key={poster.src} className="flex flex-col">
                <div className="aspect-[4/5] w-full overflow-hidden border border-rule bg-pane p-2.5">
                  <img
                    src={poster.src}
                    alt={poster.caption}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs leading-relaxed text-muted">
                  {poster.caption}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
