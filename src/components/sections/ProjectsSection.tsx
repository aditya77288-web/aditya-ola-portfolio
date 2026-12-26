import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS, type ProjectId } from '../../data/portfolio';
import { TiltCard3D } from '../ui/TiltCard3D';

interface ProjectsSectionProps {
  onOpenProject: (id: ProjectId) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#040b19]/65 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
            Featured Cybersecurity Projects
          </h2>
          <p className="mt-4 text-base text-[#9cb4d2]">
            Three documented technical projects with dedicated detail pages, architecture diagrams, real repository screenshots, testing evidence, AI-assistance disclosures, and known limitations.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-1">
          {PROJECTS.map((project, index) => {
            const badgeClass =
              project.statusTone === 'simulated'
                ? 'status-badge status-badge-simulated'
                : project.statusTone === 'verified'
                  ? 'status-badge status-badge-verified'
                  : 'status-badge status-badge-info';
            const reverse = index % 2 === 1;

            return (
              <TiltCard3D key={project.id} maxTilt={3.2}>
                <article className="glass-panel-interactive group overflow-hidden">
                  <div
                    className={`grid items-stretch gap-0 lg:grid-cols-12 ${
                      reverse ? 'lg:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Preview Image Frame */}
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="relative block min-h-[240px] overflow-hidden bg-[#030916] text-left lg:col-span-6 lg:min-h-[340px]"
                      aria-label={`Open detailed page for ${project.title}`}
                    >
                      <img
                        src={project.coverImage}
                        alt={`${project.title} — ${project.subtitle} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#030916]/85 via-transparent to-[#030916]/25"
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                        <span className={badgeClass}>{project.statusLabel}</span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#02060f]/75 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur">
                          <Layers className="h-3.5 w-3.5 text-cyan-300" />
                          {project.screenshots.length} screenshots
                        </span>
                      </div>
                    </button>

                    {/* Content Panel */}
                    <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                      <div>
                        <p className="text-sm font-medium text-cyan-300">
                          {project.subtitle}
                        </p>
                        <h3 className="mt-2 text-2xl font-bold text-[#eef4ff] sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-3.5 text-[0.97rem] leading-relaxed text-[#a6bdd8]">
                          {project.tagline}
                        </p>

                        <ul className="mt-5 grid gap-2 text-sm text-[#c7d7eb] sm:grid-cols-2">
                          {project.highlights.slice(0, 6).map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                              <span className="text-xs leading-relaxed sm:text-[13px]">{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-blue-300/15 bg-white/[0.03] px-2.5 py-1 text-xs text-[#b5c9e3]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project.id)}
                          className="btn-primary text-sm"
                        >
                          <span>View Project Details</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary text-sm"
                        >
                          <Github className="h-4 w-4" />
                          <span>GitHub</span>
                        </a>
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
