import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Maximize2,
  ShieldAlert,
  UserCheck,
  Workflow,
} from 'lucide-react';
import { PROJECTS, type ProjectId } from '../../data/portfolio';
import { DisclosureBanner } from '../ui/DisclosureBanner';
import { ScreenshotLightbox } from '../ui/ScreenshotLightbox';
import { UrlAnalyzerVisual } from './UrlAnalyzerVisual';
import { CyberGuardPreview } from './CyberGuardPreview';
import { SqlPreventionLab } from './SqlPreventionLab';

interface ProjectDetailPageProps {
  projectId: ProjectId;
  onBack: () => void;
  onOpenProject: (id: ProjectId) => void;
}

export function ProjectDetailPage({
  projectId,
  onBack,
  onOpenProject,
}: ProjectDetailPageProps) {
  const project = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLightboxIdx(null);
  }, [projectId]);

  const badgeClass =
    project.statusTone === 'simulated'
      ? 'status-badge status-badge-simulated'
      : project.statusTone === 'verified'
        ? 'status-badge status-badge-verified'
        : 'status-badge status-badge-info';

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen pb-24 pt-[calc(var(--nav-height)+2rem)]"
    >
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-300/20 bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-[#d6e4f7] transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenProject(p.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  p.id === project.id
                    ? 'border border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                    : 'border border-white/10 bg-white/[0.02] text-[#9bb3d1] hover:text-white'
                }`}
              >
                {p.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Header */}
        <header className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className={badgeClass}>{project.statusLabel}</span>
              <span className="text-sm font-medium text-cyan-300">{project.subtitle}</span>
            </div>
            <h1 className="mt-4 text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold leading-[1.08] text-[#f2f7ff]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[66ch] text-[1.02rem] leading-relaxed text-[#a8c0dd]">
              {project.overview}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-blue-300/18 bg-[#091833]/80 px-2.5 py-1 text-xs font-medium text-[#d6e4f7]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
              {project.liveDemoUrl && (
                <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#020816] text-left shadow-2xl"
              aria-label={`Inspect ${project.title} main screenshot`}
            >
              <img
                src={project.coverImage}
                alt={project.title}
                className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#02060f]/80 px-2.5 py-1 text-xs text-white backdrop-blur">
                <Maximize2 className="h-3.5 w-3.5 text-cyan-300" />
                Enlarge
              </span>
            </button>
          </div>
        </header>

        {/* Honest AI / Simulation / Findings Disclosure */}
        <div className="mt-12">
          <DisclosureBanner title={project.disclosureTitle} body={project.disclosureBody} />
        </div>

        {/* Project-Specific Interactive Visual */}
        <div className="mt-10">
          {project.id === 'fraud-link-detector' && <UrlAnalyzerVisual />}
          {project.id === 'cyberguard-soc-lab' && <CyberGuardPreview />}
          {project.id === 'web-application-security-lab' && <SqlPreventionLab />}
        </div>

        {/* Architecture Diagram */}
        {project.architectureImage && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-[#eef4ff]">Project Architecture</h2>
            <p className="mt-2 text-sm text-[#9cb4d2]">
              Source architecture diagram from the project repository.
            </p>
            <div className="glass-panel mt-4 overflow-hidden bg-[#040c1d] p-4 sm:p-6">
              <img
                src={project.architectureImage}
                alt={`${project.title} system architecture diagram`}
                className="mx-auto max-h-[540px] w-full rounded-xl bg-white/[0.96] object-contain p-3"
              />
            </div>
          </section>
        )}

        {/* Methodology */}
        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-xl font-bold text-[#eef4ff]">
            <Workflow className="h-5 w-5 text-cyan-300" />
            <span>Technical Methodology</span>
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {project.methodology.map((item, idx) => (
              <div
                key={item.step}
                className="glass-panel flex flex-col p-5"
              >
                <span className="font-mono-evidence text-xs text-cyan-300">
                  Stage {idx + 1}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-[#eef4ff]">{item.step}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9cb4d2]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contribution / Testing Evidence / Limitations */}
        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="glass-panel p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#eef4ff]">
              <UserCheck className="h-4.5 w-4.5 text-cyan-300" />
              <span>My Contribution</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b2c6e0]">
              {project.contribution.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span className="leading-relaxed">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#eef4ff]">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-300" />
              <span>Testing Evidence</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b2c6e0]">
              {project.testingEvidence.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#eef4ff]">
              <ShieldAlert className="h-4.5 w-4.5 text-amber-300" />
              <span>Known Limitations</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b2c6e0]">
              {project.limitations.map((l) => (
                <li key={l} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                  <span className="leading-relaxed">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Full Genuine Screenshot Gallery */}
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#eef4ff]">
                Repository Screenshots &amp; Evidence ({project.screenshots.length})
              </h2>
              <p className="mt-1.5 text-sm text-[#9cb4d2]">
                Click any capture to inspect at full resolution.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="glass-panel-interactive group overflow-hidden text-left"
              >
                <div className="relative aspect-video overflow-hidden bg-[#020713]">
                  <img
                    src={shot.src}
                    alt={`${shot.title} — ${shot.caption}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {shot.theme && (
                    <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-[#02060f]/80 px-2.5 py-0.5 text-[11px] text-slate-200 backdrop-blur">
                      {shot.theme}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#e8f1ff]">{shot.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#92aac9]">{shot.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <ScreenshotLightbox
        screenshots={project.screenshots}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </motion.article>
  );
}
