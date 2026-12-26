import { Award, ExternalLink, ImagePlus } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolio';

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
            Certifications &amp; Training
          </h2>
          <p className="mt-4 text-base text-[#9cb4d2]">
            Completed foundational cybersecurity learning modules and introductory certifications. No certificate images, credential IDs, or personal verification links are fabricated.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="glass-panel-interactive flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <Award className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full border border-blue-300/20 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#9ec4f0]">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#eef4ff]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9bb3d1]">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4">
                <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-[#829bc0]">
                  <ImagePlus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300/80" />
                  <span>{cert.note}</span>
                </p>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  <span>{cert.verifyLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
