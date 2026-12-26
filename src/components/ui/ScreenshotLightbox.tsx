import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '../../data/portfolio';

interface ScreenshotLightboxProps {
  screenshots: ProjectScreenshot[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export function ScreenshotLightbox({
  screenshots,
  currentIndex,
  onClose,
  onChangeIndex,
}: ScreenshotLightboxProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % screenshots.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + screenshots.length) % screenshots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, onChangeIndex, onClose, screenshots.length]);

  const item = currentIndex !== null ? screenshots[currentIndex] : null;

  return (
    <AnimatePresence>
      {item && currentIndex !== null && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#01040a]/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot preview: ${item.title}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-semibold text-[#e8f1ff]">{item.title}</h3>
                <p className="text-xs text-[#98b0d0]">{item.caption}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono-evidence text-xs text-cyan-300/90">
                  {currentIndex + 1} / {screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-white/15 bg-white/[0.04] p-1.5 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  aria-label="Close screenshot preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#02060f] p-3">
              <img
                src={item.src}
                alt={`${item.title} — ${item.caption}`}
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((currentIndex - 1 + screenshots.length) % screenshots.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#040c1d]/85 p-2.5 text-white backdrop-blur hover:border-cyan-400/60"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((currentIndex + 1) % screenshots.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#040c1d]/85 p-2.5 text-white backdrop-blur hover:border-cyan-400/60"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
