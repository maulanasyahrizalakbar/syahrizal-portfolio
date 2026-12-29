import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Check, ChevronLeft, ChevronRight, Copy, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const slides = profile.heroSlides;
  const activeSlide = slides[slideIdx];

  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, [slides]);

  const prevSlide = () => setSlideIdx((p) => (p - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((p) => (p + 1) % slides.length);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = profile.contact.emailHref;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-rule bg-canvas"
    >
      {/* Ultra-subtle architectural grid illustration (anti-slop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #111111 1px, transparent 1px), linear-gradient(to bottom, #111111 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Left: Hook, Metrics & Email Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="min-w-0 lg:col-span-6"
        >
          <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 shrink-0 bg-emeraldDot" aria-hidden="true" />
            <span>
              {profile.availability} · {profile.locationShort}
            </span>
          </p>

          <h1 className="mt-5 font-display text-[clamp(1.95rem,5.2vw,3.55rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-[1.75] text-muted sm:text-base">
            {profile.subheadline}
          </p>

          {/* Verified Opening Achievements */}
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-rule py-5 sm:grid-cols-4">
            {profile.heroMetrics.map((m) => (
              <div key={m.label}>
                <p className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {m.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.ctaPrimary.href}
              className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
            >
              <span>{profile.ctaPrimary.label}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.ctaSecondary.href}
              className="inline-flex items-center gap-2 border border-rule bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <Mail className="h-4 w-4" />
              <span>{profile.ctaSecondary.label}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Salin alamat email"
              className="inline-flex items-center gap-1.5 border border-rule bg-canvas px-4 py-3 text-xs font-medium text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emeraldDot" />
                  <span className="text-ink">Email Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right: Work-First Interactive Slider (No personal portrait at top) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="min-w-0 lg:col-span-6"
        >
          <div className="border border-rule bg-canvas p-3 sm:p-4">
            <div
              className="relative aspect-[4/3] w-full touch-pan-y overflow-hidden border border-rule bg-pane"
              onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchStartX === null) return;
                const diff = e.changedTouches[0].clientX - touchStartX;
                if (diff > 40) prevSlide();
                else if (diff < -40) nextSlide();
                setTouchStartX(null);
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSlide.src}
                  src={activeSlide.src}
                  alt={activeSlide.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className={`h-full w-full ${
                    activeSlide.posterFrame ? 'object-contain p-3 sm:p-4' : 'object-cover object-center'
                  }`}
                />
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="min-w-0"
                >
                  <p className="text-[11px] font-medium text-muted">{activeSlide.tag}</p>
                  <p className="mt-0.5 truncate font-display text-base font-semibold text-ink">
                    {activeSlide.title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{activeSlide.subtitle}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex shrink-0 items-center gap-2">
                <span className="text-xs text-muted tabular-nums">
                  {String(slideIdx + 1).padStart(2, '0')} /{' '}
                  {String(slides.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Karya sebelumnya"
                  className="inline-flex h-8 w-8 items-center justify-center border border-rule bg-canvas text-ink transition-colors hover:border-ink"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Karya berikutnya"
                  className="inline-flex h-8 w-8 items-center justify-center border border-rule bg-canvas text-ink transition-colors hover:border-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
