import { motion } from 'framer-motion';
import { profile, timeline } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function AboutTimeline() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-rule/60 bg-pane">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Pengalaman
        </h2>

        <div className="mt-8 divide-y divide-rule border-y border-rule">
          {timeline.map((item, idx) => (
            <motion.article
              key={`${item.period}-${item.role}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE }}
              className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-3">
                <p className="text-sm font-medium text-ink tabular-nums">{item.period}</p>
                {item.current && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                    <span className="h-1.5 w-1.5 bg-emeraldDot" aria-hidden="true" />
                    Aktif
                  </p>
                )}
              </div>

              <div className="sm:col-span-4">
                <h3 className="font-display text-base font-semibold text-ink">{item.role}</h3>
                <p className="mt-0.5 text-sm text-muted">{item.company}</p>
              </div>

              <div className="sm:col-span-5">
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-10">
          <h3 className="text-xs font-medium text-muted">Sertifikasi</h3>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">
            {profile.certifications.map((cert) => (
              <div key={cert.title} className="border-t border-rule pt-4">
                <p className="text-xs text-muted tabular-nums">{cert.year}</p>
                <p className="mt-1 font-display text-sm font-semibold text-ink">{cert.title}</p>
                <p className="text-xs text-muted">{cert.issuer}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
