import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
            Contact
          </h2>
          <p className="mt-4 text-base text-[#9cb4d2]">
            Connect for academic correspondence, technical discussions, or feedback on any documented cybersecurity project.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {/* Email Card with in-place confirmation */}
          <div className="glass-panel-interactive flex flex-col justify-between p-6">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Mail className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#e8f1ff]">Email</h3>
              <p className="font-mono-evidence mt-1.5 break-all text-sm text-cyan-300">
                {PERSONAL_INFO.email}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary px-4 py-2 text-xs">
                Send email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary px-3.5 py-2 text-xs"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span className="text-emerald-200">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub Card */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="glass-panel-interactive flex flex-col justify-between p-6"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-400/10 text-blue-300">
                <Github className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#e8f1ff]">GitHub</h3>
              <p className="mt-1.5 text-sm text-[#9cb4d2]">
                Source repositories, screenshots, automated tests, and technical documentation.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <span className="font-mono-evidence">github.com/aditya77288-web</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </div>
          </a>

          {/* LinkedIn Card */}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass-panel-interactive flex flex-col justify-between p-6"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Linkedin className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#e8f1ff]">LinkedIn</h3>
              <p className="mt-1.5 text-sm text-[#9cb4d2]">
                Academic profile and learning updates connected to cybersecurity projects.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <span>View LinkedIn profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
