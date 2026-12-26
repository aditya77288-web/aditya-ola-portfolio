import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Beaker, CheckCircle2, FileText, Wrench } from 'lucide-react';
import { PRACTICAL_LABS } from '../../data/portfolio';

export function LabsSection() {
  const [activeId, setActiveId] = useState(PRACTICAL_LABS[0].id);
  const activeLab = PRACTICAL_LABS.find((l) => l.id === activeId) ?? PRACTICAL_LABS[0];

  return (
    <section id="labs" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
            Practical Security Labs
          </h2>
          <p className="mt-4 text-base text-[#9cb4d2]">
            Completed hands-on exercises and repository-evidenced laboratory work. Entries clearly distinguish repo-evidenced captures from study exercises.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Interactive Lab Selector Rail */}
          <div
            className="flex flex-col gap-2.5 lg:col-span-4"
            role="tablist"
            aria-label="Practical security labs"
          >
            {PRACTICAL_LABS.map((lab) => {
              const selected = lab.id === activeLab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(lab.id)}
                  className={`rounded-xl border p-4 text-left transition-[background-color,border-color] duration-150 ${
                    selected
                      ? 'border-cyan-400/45 bg-cyan-400/[0.09] text-[#f2f7ff]'
                      : 'border-white/[0.08] bg-[#061226]/55 text-[#a9c0dc] hover:border-blue-300/28 hover:bg-[#091a36]/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-cyan-300">{lab.category}</span>
                    <span
                      className={`text-[11px] font-medium ${
                        lab.evidenceStatus === 'Repo-Evidenced'
                          ? 'text-emerald-300'
                          : 'text-[#8ea7c7]'
                      }`}
                    >
                      {lab.evidenceStatus}
                    </span>
                  </div>
                  <div className="mt-1.5 font-[var(--font-display)] text-sm font-semibold">
                    {lab.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Lab Technical Presentation */}
          <div className="glass-panel p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                      <Beaker className="h-4 w-4" />
                      <span>{activeLab.category}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-[#eef4ff]">
                      {activeLab.title}
                    </h3>
                  </div>
                  <span
                    className={`status-badge ${
                      activeLab.evidenceStatus === 'Repo-Evidenced'
                        ? 'status-badge-verified'
                        : 'status-badge-info'
                    }`}
                  >
                    {activeLab.evidenceStatus}
                  </span>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#8fb0d6]">
                      Objective
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#d0def0]">
                      {activeLab.objective}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#8fb0d6]">
                      <Wrench className="h-3.5 w-3.5 text-cyan-300" />
                      Tools Used
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeLab.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-blue-300/18 bg-[#0a1a36]/80 px-2.5 py-1 text-xs font-medium text-[#d8e6f7]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-[#8fb0d6]">
                        Methodology
                      </h4>
                      <ol className="mt-2.5 space-y-2 text-sm text-[#b9cde6]">
                        {activeLab.methodology.map((step, i) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="font-mono-evidence mt-0.5 text-xs text-cyan-300">
                              {i + 1}.
                            </span>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#8fb0d6]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                        Learning Outcomes
                      </h4>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#b9cde6]">
                        {activeLab.outcomes.map((o) => (
                          <li key={o} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span className="leading-relaxed">{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                        <FileText className="h-3.5 w-3.5" />
                        Evidence Record
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#b9cde6]">
                        {activeLab.evidence}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                      <h4 className="text-xs font-semibold text-amber-200">
                        Observations &amp; Findings
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#b9cde6]">
                        {activeLab.findings}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
