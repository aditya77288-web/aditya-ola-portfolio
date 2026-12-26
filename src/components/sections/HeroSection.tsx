import { motion } from 'motion/react';
import { ArrowDown, User } from 'lucide-react';
import { CyberGlobe3D } from '../three/CyberGlobe3D';
import { PERSONAL_INFO } from '../../data/portfolio';

interface HeroSectionProps {
  onExploreWork: () => void;
  onAboutMe: () => void;
}

export function HeroSection({ onExploreWork, onAboutMe }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-[var(--nav-height)]"
    >
      {/* Subtle architectural background mesh */}
      <div
        aria-hidden="true"
        className="grid-backdrop pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_65%_50%,black,transparent)]"
      />

      {/* Full-bleed interactive 3D digital globe */}
      <div className="absolute inset-0 z-0">
        <CyberGlobe3D className="h-full w-full" />
      </div>

      {/* Atmospheric vignette ensuring sharp legibility over left typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(2,6,15,0.94)_0%,rgba(2,6,15,0.78)_40%,rgba(2,6,15,0.18)_78%,rgba(2,6,15,0.45)_100%)] lg:bg-[linear-gradient(90deg,rgba(2,6,15,0.92)_0%,rgba(2,6,15,0.72)_38%,rgba(2,6,15,0.08)_72%,rgba(2,6,15,0.28)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#02060f] to-transparent"
      />

      {/* Foreground typographic hero lockup */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--section-max-w)] px-5 py-20 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[600px]"
        >
          <p className="font-[var(--font-display)] text-sm font-semibold tracking-[0.22em] text-cyan-300 sm:text-base">
            ADITYA OLA
          </p>

          <h1 className="mt-4 text-[clamp(2.65rem,5.4vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#f2f7ff]">
            {PERSONAL_INFO.heroHeadline}
          </h1>

          <p className="mt-5 font-[var(--font-display)] text-base font-medium text-[#7dd3fc] sm:text-lg">
            {PERSONAL_INFO.heroSubline}
          </p>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#b2c6e0] sm:text-[1.06rem]">
            &ldquo;{PERSONAL_INFO.heroIntro}&rdquo;
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button type="button" onClick={onExploreWork} className="btn-primary">
              <span>Explore My Work</span>
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </button>
            <button type="button" onClick={onAboutMe} className="btn-secondary">
              <User className="h-4 w-4" strokeWidth={1.9} />
              <span>About Me</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
