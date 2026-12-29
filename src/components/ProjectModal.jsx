import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

export default function ProjectModal({ project, onClose }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);
  const gallery = project?.gallery || [];

  useEffect(() => {
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else onClose();
      } else if (lightboxIndex !== null && gallery.length > 1) {
        if (e.key === 'ArrowRight') setLightboxIndex((p) => (p + 1) % gallery.length);
        if (e.key === 'ArrowLeft') setLightboxIndex((p) => (p - 1 + gallery.length) % gallery.length);
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [project, lightboxIndex, gallery.length, onClose]);

  const activeSlide = lightboxIndex !== null ? gallery[lightboxIndex] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-3 w-full max-w-4xl border border-rule bg-canvas sm:my-6"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-rule bg-canvas px-5 py-3.5 sm:px-7">
              <p className="text-xs text-muted">
                {project.category} · <span className="tabular-nums">{project.year}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup"
                className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink transition-colors hover:border-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[82vh] overflow-y-auto">
              {project.thumbnail && (
                <button
                  type="button"
                  onClick={() => gallery.length > 0 && setLightboxIndex(0)}
                  className="block w-full border-b border-rule bg-pane"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      style={{ objectPosition: project.objectPosition || '50% 50%' }}
                      className={`h-full w-full ${
                        project.posterFrame ? 'object-contain p-4 sm:p-6' : 'object-cover'
                      }`}
                    />
                  </div>
                </button>
              )}

              <div className="p-5 sm:p-8">
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {project.client} · {project.role}
                </p>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-ink/85">
                  {project.summary}
                </p>

                <div className="mt-8 grid gap-8 border-t border-rule pt-7 md:grid-cols-12">
                  <div className="space-y-5 md:col-span-7">
                    <div>
                      <h3 className="text-xs font-medium text-muted">Tujuan</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                        {project.objective}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-medium text-muted">Hasil</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                        {project.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="text-xs font-medium text-muted">Cakupan kerja</h3>
                    <ul className="mt-2 divide-y divide-rule border-t border-rule">
                      {project.deliverables.map((item) => (
                        <li key={item} className="py-2.5 text-sm text-ink">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {gallery.length > 0 && (
                  <div className="mt-10 border-t border-rule pt-7">
                    <h3 className="mb-4 text-xs font-medium text-muted">
                      Galeri ({gallery.length}) - klik untuk perbesar atau putar
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="group flex flex-col border border-rule bg-canvas text-left transition-colors hover:border-ink"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-pane">
                            <img
                              src={item.type === 'video' ? item.poster : item.src}
                              alt={item.caption}
                              style={{
                                objectPosition:
                                  item.type === 'video' ? '50% 45%' : project.objectPosition || '50% 50%',
                              }}
                              className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                                project.posterFrame ||
                                (item.type === 'video' ? item.poster : item.src).includes('direksi-') ||
                                (item.type === 'video' ? item.poster : item.src).includes('podium-') ||
                                (item.type === 'video' ? item.poster : item.src).includes('-staff.jpg') ||
                                (item.type === 'video' ? item.poster : item.src).includes('-tambak.jpg')
                                  ? 'object-contain p-2'
                                  : 'object-cover'
                              }`}
                            />
                            {item.type === 'video' && (
                              <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                                <span className="flex h-10 w-10 items-center justify-center bg-ink text-white">
                                  <Play className="ml-0.5 h-4 w-4 fill-white" />
                                </span>
                              </span>
                            )}
                          </div>
                          <div className="p-3">
                            <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                              {item.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {activeSlide && (
              <motion.div
                key="lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(null);
                }}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/94 p-4 sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label="Penampil media layar penuh"
              >
                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-white sm:px-8">
                  <span className="text-xs text-white/70 tabular-nums">
                    {lightboxIndex + 1} / {gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(null);
                    }}
                    aria-label="Tutup layar penuh"
                    className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex((p) => (p - 1 + gallery.length) % gallery.length);
                      }}
                      aria-label="Sebelumnya"
                      className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/50 text-white hover:bg-white hover:text-ink sm:left-6"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex((p) => (p + 1) % gallery.length);
                      }}
                      aria-label="Berikutnya"
                      className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/50 text-white hover:bg-white hover:text-ink sm:right-6"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <div
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                  onTouchEnd={(e) => {
                    if (touchStartX === null || gallery.length <= 1) return;
                    const diff = e.changedTouches[0].clientX - touchStartX;
                    if (diff > 40) setLightboxIndex((p) => (p - 1 + gallery.length) % gallery.length);
                    else if (diff < -40) setLightboxIndex((p) => (p + 1) % gallery.length);
                    setTouchStartX(null);
                  }}
                  className="flex max-h-[82vh] max-w-5xl touch-pan-y flex-col items-center"
                >
                  {activeSlide.type === 'video' ? (
                    <video
                      controls
                      autoPlay
                      playsInline
                      poster={activeSlide.poster}
                      className="max-h-[72vh] w-auto max-w-full bg-black"
                    >
                      <source src={activeSlide.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.caption}
                      className="max-h-[72vh] w-auto object-contain"
                    />
                  )}
                  <p className="mt-4 max-w-xl text-center text-xs leading-relaxed text-white/80 sm:text-sm">
                    {activeSlide.caption}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
