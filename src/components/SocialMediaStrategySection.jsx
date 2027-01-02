import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { socialStrategy } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function SocialMediaStrategySection() {
  const [activeId, setActiveId] = useState(socialStrategy.comparisons[0].id);

  const activeCase =
    socialStrategy.comparisons.find((c) => c.id === activeId) ||
    socialStrategy.comparisons[0];

  useEffect(() => {
    socialStrategy.comparisons.forEach((c) => {
      [c.beforeImg, c.afterImg].forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  return (
    <section
      id="social-strategy"
      className="scroll-mt-16 border-b border-rule/60 bg-pane"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-muted">{socialStrategy.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {socialStrategy.heading}
          </h2>
          <p className="mt-3 text-sm leading-[1.75] text-muted sm:text-[15px]">
            {socialStrategy.description}
          </p>
        </div>

        {/* 4-Step End-to-End Concept Process */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {socialStrategy.steps.map((step) => (
            <div key={step.num} className="border border-rule/75 bg-canvas p-5">
              <p className="text-xs font-semibold text-muted tabular-nums">{step.num}</p>
              <h3 className="mt-2 font-display text-base font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Before - After Real Instagram Feed Proof */}
        <div className="mt-14 border-t border-rule pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                Transisi Feed: Sebelum &amp; Sesudah Di-handle
              </h3>
              <p className="mt-1 text-sm text-muted">
                Perbandingan langsung tampilan Instagram sebelum dan sesudah penerapan sistem visual.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih studi kasus Before After"
              className="flex gap-2"
            >
              {socialStrategy.comparisons.map((c) => {
                const isActive = c.id === activeCase.id;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(c.id)}
                    className={`border px-4 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-ink bg-ink text-white'
                        : 'border-rule bg-canvas text-ink hover:border-ink'
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-8 grid gap-8 lg:grid-cols-2"
          >
            {/* BEFORE */}
            <div className="border border-rule bg-canvas p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Before - Sebelum Sistem Visual
                </span>
                <span className="text-xs text-muted">{activeCase.name}</span>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-12 sm:items-start">
                <div className="mx-auto w-full max-w-[300px] overflow-hidden border border-rule bg-pane sm:col-span-6 sm:max-w-none">
                  <img
                    src={activeCase.beforeImg}
                    alt={`${activeCase.name} Instagram feed sebelum di-handle`}
                    loading="lazy"
                    className="w-full object-contain"
                  />
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-muted sm:col-span-6">
                  {activeCase.beforePoints.map((pt) => (
                    <li key={pt} className="border-l-2 border-rule pl-3">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AFTER */}
            <div className="border border-ink bg-canvas p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
                  <span className="h-2 w-2 bg-emeraldDot" aria-hidden="true" />
                  After - Sesudah Di-handle
                </span>
                <span className="text-xs text-muted">{activeCase.name}</span>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-12 sm:items-start">
                <div className="mx-auto w-full max-w-[300px] overflow-hidden border border-rule bg-pane sm:col-span-6 sm:max-w-none">
                  <img
                    src={activeCase.afterImg}
                    alt={`${activeCase.name} Instagram feed sesudah di-handle`}
                    loading="lazy"
                    className="w-full object-contain"
                  />
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-ink sm:col-span-6">
                  {activeCase.afterPoints.map((pt) => (
                    <li key={pt} className="border-l-2 border-ink pl-3">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
