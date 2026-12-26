import { Compass, Microscope } from 'lucide-react';
import { RESEARCH_INTERESTS, RESEARCH_TOPIC } from '../../data/portfolio';

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#040b19]/65 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
            Research &amp; Technical Interests
          </h2>
          <p className="mt-4 text-base text-[#9cb4d2]">
            Areas of ongoing academic curiosity and structured technical inquiry across defensive security and software engineering.
          </p>
        </div>

        {/* Highlighted Ongoing Interest Topic */}
        <div className="glass-panel relative mt-10 overflow-hidden p-7 sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-blue-500/12 blur-3xl"
          />
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <Microscope className="h-4 w-4" />
              Potential Research Topic
            </span>
            <span className="status-badge status-badge-simulated">
              {RESEARCH_TOPIC.status}
            </span>
          </div>
          <h3 className="mt-4 max-w-4xl text-xl font-bold leading-snug text-[#f0f6ff] sm:text-2xl">
            &ldquo;{RESEARCH_TOPIC.title}&rdquo;
          </h3>
          <p className="mt-4 max-w-[78ch] text-[0.97rem] leading-relaxed text-[#a8c0dd]">
            {RESEARCH_TOPIC.summary}
          </p>
        </div>

        {/* 6 Technical Interest Themes */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_INTERESTS.map((interest) => (
            <div
              key={interest.title}
              className="rounded-2xl border border-blue-300/12 bg-[#061226]/55 p-6 backdrop-blur-sm transition-colors hover:border-cyan-400/35"
            >
              <Compass className="h-5 w-5 text-cyan-300" strokeWidth={1.6} />
              <h3 className="mt-4 text-base font-semibold text-[#e8f1ff]">
                {interest.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#95aecf]">
                {interest.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
