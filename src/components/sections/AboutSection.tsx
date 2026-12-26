import { motion } from 'motion/react';
import { MapPin, Shield, Terminal, Search } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';

const FOCUS_PILLARS = [
  {
    icon: Shield,
    title: 'Security Operations',
    text: 'Studying monitoring pipelines, alert triage lifecycles, and structured incident investigation workflows.',
  },
  {
    icon: Search,
    title: 'Threat Detection',
    text: 'Exploring rule-based heuristics, Sigma-inspired logic, indicator defanging, and suspicious URL analysis.',
  },
  {
    icon: Terminal,
    title: 'Application Security',
    text: 'Practicing authorized local testing, HTTP inspection, SQL error analysis, and parameterized query defenses.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
              About Me
            </h2>
            <p className="mt-5 max-w-[66ch] text-[1.03rem] leading-[1.75] text-[#a9bfd9]">
              {PERSONAL_INFO.aboutIntro}
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {FOCUS_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-blue-300/12 bg-[#071329]/55 p-5 backdrop-blur-sm"
                  >
                    <Icon className="h-5 w-5 text-cyan-300" strokeWidth={1.7} />
                    <h3 className="mt-3.5 text-sm font-semibold text-[#e8f1ff]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#92aac9]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel p-6 sm:p-7 lg:col-span-5"
          >
            <h3 className="text-base font-semibold text-[#e8f1ff]">
              Profile Overview
            </h3>
            <dl className="mt-5 divide-y divide-white/[0.07] text-sm">
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[#86a1c4]">Name</dt>
                <dd className="text-right font-medium text-[#e8f1ff]">{PERSONAL_INFO.name}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="flex items-center gap-1.5 text-[#86a1c4]">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                  Location
                </dt>
                <dd className="text-right font-medium text-[#e8f1ff]">{PERSONAL_INFO.location}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[#86a1c4]">Degree</dt>
                <dd className="max-w-[230px] text-right font-medium text-[#e8f1ff]">
                  {PERSONAL_INFO.degree}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[#86a1c4]">Institution</dt>
                <dd className="text-right font-medium text-[#e8f1ff]">{PERSONAL_INFO.institution}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[#86a1c4]">Study Period</dt>
                <dd className="text-right font-medium text-[#e8f1ff]">{PERSONAL_INFO.studyPeriod}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[#86a1c4]">CGPA</dt>
                <dd className="font-mono-evidence text-right font-medium text-cyan-300">
                  {PERSONAL_INFO.cgpa}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[#86a1c4]">IELTS</dt>
                <dd className="font-mono-evidence text-right font-medium text-cyan-300">
                  {PERSONAL_INFO.ielts}
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
