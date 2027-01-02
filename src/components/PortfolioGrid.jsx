import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories, projects } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function PortfolioGrid({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map = { Semua: projects.length };
    categories.slice(1).forEach((cat) => {
      map[cat] = projects.filter((p) => p.category === cat).length;
    });
    return map;
  }, []);

  return (
    <section id="work" className="scroll-mt-16 overflow-x-clip border-b border-rule/60 bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Karya Terpilih
            </h2>
            <p className="mt-2 text-sm text-muted">
              Proyek klien, kampanye pemasaran, fotografi komersial, dan media sosial.
            </p>
          </div>
          <p className="text-xs text-muted tabular-nums">
            {filteredProjects.length} dari {projects.length} proyek
          </p>
        </div>

        {/* Filter Kategori */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-3 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span>
                  {category}{' '}
                  <span className="text-xs text-muted tabular-nums">({counts[category]})</span>
                </span>
                {isActive && (
                  <motion.span
                    layoutId="activeFilter"
                    transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-ink"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Grid Proyek (accessible stretched-link pattern) */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.3,
                  ease: EASE,
                  layout: { duration: 0.35, ease: EASE },
                }}
                className="group relative flex min-w-0 max-w-full flex-col"
              >
                <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden border border-rule bg-pane">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} - ${project.client}`}
                    loading="lazy"
                    style={{ objectPosition: project.objectPosition || '50% 50%' }}
                    className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                      project.posterFrame ? 'object-contain p-3 sm:p-4' : 'object-cover'
                    }`}
                  />
                </div>

                <div className="mt-4 flex w-full min-w-0 items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left group-hover:underline after:absolute after:inset-0 focus:outline-none"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <span className="shrink-0 text-xs text-muted tabular-nums">
                    {String(index + 1).padStart(2, '0')} · {project.year}
                  </span>
                </div>

                <p className="mt-1 text-xs text-muted">
                  {project.category} - {project.role}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <span
                  aria-hidden="true"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-ink"
                >
                  <span>Lihat detail</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
