import { GraduationCap, BookOpenCheck, Languages } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';

export function AcademicSection() {
  return (
    <section
      id="academic"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#040b19]/65 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
            Academic Background
          </h2>
          <p className="mt-4 text-base text-[#9cb4d2]">
            Formal undergraduate foundation in computer science, information technology, programming, and security fundamentals.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="glass-panel relative overflow-hidden p-7 sm:p-9 lg:col-span-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl"
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <GraduationCap className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#eef4ff] sm:text-2xl">
                    {PERSONAL_INFO.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-cyan-300">
                    {PERSONAL_INFO.institution}
                  </p>
                </div>
              </div>
              <span className="status-badge status-badge-info font-mono-evidence">
                {PERSONAL_INFO.studyPeriod}
              </span>
            </div>

            <div className="mt-7 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#849ec0]">Institution Location</p>
                <p className="mt-1 text-sm font-medium text-[#e8f1ff]">Punjab, India</p>
              </div>
              <div>
                <p className="text-xs text-[#849ec0]">Cumulative Grade Point Average</p>
                <p className="font-mono-evidence mt-1 text-sm font-semibold text-cyan-300">
                  {PERSONAL_INFO.cgpa}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#849ec0]">Academic Focus Areas</p>
                <p className="mt-1 text-sm font-medium text-[#e8f1ff]">
                  Systems, Networks &amp; Security
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="glass-panel flex-1 p-6">
              <Languages className="h-5 w-5 text-cyan-300" strokeWidth={1.7} />
              <h3 className="mt-3.5 text-lg font-semibold text-[#e8f1ff]">
                English Language Assessment
              </h3>
              <p className="font-mono-evidence mt-2 text-2xl font-semibold text-cyan-300">
                {PERSONAL_INFO.ielts}
              </p>
              <p className="mt-1.5 text-sm text-[#9cb4d2]">
                IELTS Overall Band Score
              </p>
            </div>

            <div className="glass-panel flex-1 p-6">
              <BookOpenCheck className="h-5 w-5 text-blue-400" strokeWidth={1.7} />
              <h3 className="mt-3.5 text-lg font-semibold text-[#e8f1ff]">
                Academic Integrity Standard
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9cb4d2]">
                All listed coursework labs, personal projects, and AI-assisted prototypes are documented transparently with exact limitations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
