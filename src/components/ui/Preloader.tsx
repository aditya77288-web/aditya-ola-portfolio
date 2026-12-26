import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || sessionStorage.getItem('ao_intro_seen') === '1') {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1250;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / duration);
      // Smooth ease-out progression
      setProgress(Math.round((1 - Math.pow(1 - pct, 3)) * 100));
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('ao_intro_seen', '1');
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('ao_intro_seen', '1');
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02060f] px-6"
          role="dialog"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-cyan-400/25" />
              <div className="absolute inset-1.5 animate-spin rounded-full border-t border-r border-cyan-400/80" style={{ animationDuration: '2.2s' }} />
              <ShieldCheck className="h-7 w-7 text-cyan-300" strokeWidth={1.6} />
            </div>

            <div className="text-center">
              <p className="font-[var(--font-display)] text-lg font-semibold tracking-[0.18em] text-[#e8f1ff]">
                ADITYA OLA
              </p>
              <p className="mt-1.5 text-sm text-[#89a5c9]">
                Initializing cybersecurity research portfolio
              </p>
            </div>

            <div className="w-56 overflow-hidden rounded-full bg-white/10" style={{ height: '2px' }}>
              <div
                className="h-full bg-gradient-to-r from-[#2588ff] to-[#22d3ee] transition-transform duration-100 ease-out"
                style={{
                  transformOrigin: 'left center',
                  transform: `scaleX(${progress / 100})`,
                }}
              />
            </div>

            <div className="font-mono-evidence text-xs text-cyan-300/85">
              {progress}%
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-12 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
