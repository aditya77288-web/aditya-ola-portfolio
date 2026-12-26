import { motion } from 'motion/react';
import { CalendarDays, Users } from 'lucide-react';
import { EXTRACURRICULAR_TIMELINE } from '../../data/portfolio';

export function ExtracurricularSection() {
  return (
    <section
      id="extracurricular"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#040b19]/65 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
              Extracurricular Activities
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Users className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-[var(--font-display)] text-base font-semibold text-[#e8f1ff]">
                  C Square Club
                </p>
                <p className="text-sm text-[#95aecf]">University Volunteer</p>
              </div>
            </div>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#9cb4d2]">
              Sustained campus volunteering focused on coordinating college events, supporting operations, and collaborating effectively across student teams.
            </p>
          </div>

          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[11px] top-2 w-[1px] bg-gradient-to-b from-cyan-400/50 via-blue-400/30 to-transparent"
            />
            <div className="space-y-6">
              {EXTRACURRICULAR_TIMELINE.map((entry, idx) => (
                <motion.div
                  key={entry.role}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/50 bg-[#040d20]"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                  </span>
                  <div className="glass-panel p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono-evidence text-xs text-cyan-300">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {entry.period}
                      </span>
                      <span className="text-xs text-[#89a5c9]">{entry.organization}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-semibold text-[#eef4ff]">
                      {entry.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9cb4d2]">
                      {entry.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
