import { motion } from 'framer-motion';
import { profile } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function IntroSection() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-rule/60 bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="grid items-start gap-12 lg:grid-cols-12"
        >
          {/* Personal Portrait Moved Here (Below Works) */}
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-xs lg:mx-0">
              <div className="aspect-[4/5] w-full overflow-hidden border border-rule bg-pane">
                <img
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-ink">{profile.fullName}</p>
              <p className="text-xs text-muted">{profile.locationShort}</p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink">
              {profile.about.heading}
            </h2>

            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-2xl text-[15px] leading-[1.8] text-muted sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid gap-6 border-t border-rule pt-7 sm:grid-cols-3">
              {profile.capabilities.map((cap) => (
                <div key={cap.title}>
                  <h3 className="font-display text-sm font-semibold text-ink">{cap.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{cap.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 border-t border-rule pt-6 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs text-muted">Pendidikan</p>
                <p className="mt-1 font-medium text-ink">{profile.about.education.institution}</p>
                <p className="text-xs text-muted">
                  {profile.about.education.degree} ({profile.about.education.period})
                </p>
                {profile.about.education.scholarship && (
                  <p className="mt-1 text-xs font-medium text-ink/80">
                    {profile.about.education.scholarship}
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs text-muted">Tools</p>
                <p className="mt-1 text-ink">{profile.about.tools.join(', ')}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Bahasa</p>
                <p className="mt-1 text-ink">{profile.about.languages.join(', ')}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
