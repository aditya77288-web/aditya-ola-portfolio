import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import {
  EVIDENCE_MAP,
  PROJECTS_TOGETHER_NARRATIVE,
  type ProjectItem,
  type ProjectMediaItem,
} from "../data/portfolioData";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import "./Projects.css";

function ProjectSchematic({ type }: { type: ProjectItem["schematicType"] }) {
  if (type === "soc") {
    return (
      <div className="schematic schematic--soc" aria-hidden="true">
        <div className="schematic-topbar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="schematic-label">cyberguard / 10-modules</span>
        </div>
        <div className="soc-grid">
          <div className="soc-tile">
            <span className="soc-k">Modules</span>
            <span className="soc-v">10 Integrated</span>
          </div>
          <div className="soc-tile">
            <span className="soc-k">Modes</span>
            <span className="soc-v">Sim + Wazuh</span>
          </div>
          <div className="soc-tile soc-tile--wide">
            <span className="soc-k">Sigma Rules &amp; MITRE ATT&amp;CK Mapping</span>
            <div className="soc-bars">
              <span style={{ width: "78%" }} />
              <span style={{ width: "56%" }} />
              <span style={{ width: "88%" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "url") {
    return (
      <div className="schematic schematic--url" aria-hidden="true">
        <div className="schematic-topbar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="schematic-label">fraud-link / 361-tests</span>
        </div>
        <div className="url-pipeline">
          <div className="pipe-step">
            <span>11 Rules</span>
            <strong>Local Parse</strong>
          </div>
          <div className="pipe-arrow" />
          <div className="pipe-step">
            <span>5 Hops</span>
            <strong>DNS / RDAP</strong>
          </div>
          <div className="pipe-arrow" />
          <div className="pipe-step pipe-step--accent">
            <span>SSRF-Safe</span>
            <strong>Intel Feeds</strong>
          </div>
        </div>
        <div className="url-note">0–100 score · 361 CI tests / 16 specs</div>
      </div>
    );
  }

  return (
    <div className="schematic schematic--webapp" aria-hidden="true">
      <div className="schematic-topbar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="schematic-label">sentinelx / loopback-local</span>
      </div>
      <div className="webapp-lines">
        <div className="code-row">
          <span className="tag-http">CVSS v3.1</span>
          <span>Server-authoritative scoring</span>
        </div>
        <div className="code-row">
          <span className="tag-ok">SHA-256</span>
          <span>UUID Evidence Vault integrity</span>
        </div>
        <div className="code-row">
          <span className="tag-muted">RETEST</span>
          <span>Gated Verified Fixed workflow</span>
        </div>
        <div className="code-row">
          <span className="tag-http">75 TESTS</span>
          <span>20 suites · 0 failures · PDF/HTML</span>
        </div>
      </div>
    </div>
  );
}

const Projects = () => {
  const { state, editMode, openEditorTab } = usePortfolioEditor();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    title: string;
    items: ProjectMediaItem[];
    index: number;
  } | null>(null);
  const lastModalTriggerRef = useRef<HTMLElement | null>(null);

  const selected = state.projects.items.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedId) {
      if (!lightboxState) lastModalTriggerRef.current?.focus();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, lightboxState]);

  useEffect(() => {
    if (!lightboxState) {
      lastModalTriggerRef.current?.focus();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxState(null);
      if (e.key === "ArrowRight") {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxState]);

  return (
    <section
      className={`section-block projects-section ${editMode ? "is-editable-section" : ""}`}
      id="projects"
      aria-labelledby="projects-heading"
      onClick={(e) => {
        if (!editMode) return;
        if ((e.target as HTMLElement).closest("a, button")) return;
        openEditorTab("projects");
      }}
    >
      {editMode && (
        <button
          type="button"
          className="section-edit-badge"
          onClick={(e) => {
            e.stopPropagation();
            openEditorTab("projects");
          }}
        >
          Edit Projects
        </button>
      )}
      <div className="shell">
        <div className="section-header">
          <span className="section-kicker">Featured Work</span>
          <h2 id="projects-heading" className="section-title">
            {state.projects.heading}
          </h2>
          <p className="section-lead">{state.projects.lead}</p>
        </div>

        <div className="projects-grid">
          {state.projects.items.map((project, idx) => (
            <article
              key={project.id}
              className="project-card glass-panel"
            >
              <div className="project-spotlight" aria-hidden="true" />

              <div className="project-card-top">
                <span className="project-number">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={`status-pill status-pill--${project.badgeTone}`}>
                  <span className="status-pill-dot" aria-hidden="true" />
                  {project.badge}
                </span>
              </div>

              {project.media && project.media.find((m) => m.kind === "image") ? (
                <button
                  type="button"
                  className="project-preview-frame"
                  aria-label={`Open ${project.title} screenshots and demo GIF`}
                  onClick={() =>
                    setLightboxState({
                      title: project.title,
                      items: project.media!,
                      index: 0,
                    })
                  }
                >
                  <img
                    src={project.media.find((m) => m.kind === "image")!.src}
                    alt={`${project.title} interface preview`}
                    loading="eager"
                    decoding="async"
                    className="project-preview-img"
                  />
                  {project.demoGif && (
                    <span className="project-demo-chip">
                      <Play size={11} fill="currentColor" aria-hidden="true" />
                      Demo GIF + {project.media.length - 1} shots
                    </span>
                  )}
                </button>
              ) : (
                <ProjectSchematic type={project.schematicType} />
              )}

              <div className="project-card-body">
                <h3>{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-summary">{project.summary}</p>

                <div className="project-tools">
                  {project.tools.map((tool, ti) => (
                    <span key={`${tool}-${ti}`} className="tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-compact"
                    onClick={(e) => {
                      lastModalTriggerRef.current = e.currentTarget;
                      setSelectedId(project.id);
                    }}
                  >
                    <Info size={14} aria-hidden="true" />
                    Scope &amp; Details
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-link"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>Repo</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-link icon-link--accent"
                      aria-label={`${project.title} live application`}
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="project-demos-block">
          <div className="project-demos-head">
            <span className="section-kicker">Project Demonstrations</span>
            <h3>Recorded Project Walkthroughs</h3>
            <p>
              Recorded walkthroughs from all three repositories. Note: CyberGuard
              defaults to synthetic simulation telemetry and SentinelX runs as a
              local-only workspace. Click any walkthrough or screenshot for full resolution.
            </p>
          </div>
          <div className="project-demos-grid">
            {state.projects.items
              .filter((p) => p.demoGif && p.media?.length)
              .map((project) => (
                <article className="demo-tile glass-panel" key={`gif-${project.id}`}>
                  <button
                    type="button"
                    className="demo-tile-frame"
                    aria-label={`Expand ${project.title} walkthrough GIF`}
                    onClick={() =>
                      setLightboxState({
                        title: project.title,
                        items: project.media!,
                        index: 0,
                      })
                    }
                  >
                    <img
                      src={project.demoGif}
                      alt={`${project.title} testing walkthrough GIF`}
                      loading="lazy"
                      decoding="async"
                      className="demo-tile-img"
                    />
                    <span className="demo-tile-badge">
                      <Maximize2 size={12} aria-hidden="true" />
                      Full View
                    </span>
                  </button>
                  <div className="demo-tile-meta">
                    <strong>{project.title}</strong>
                    <span>{project.media!.length - 1} screenshots · animated GIF</span>
                  </div>
                </article>
              ))}
          </div>
        </div>

        <div className="projects-synthesis glass-panel">
          <div className="projects-synthesis-head">
            <span className="section-kicker">Cross-Project Narrative</span>
            <h3>How the Three Projects Work Together</h3>
            <p>{PROJECTS_TOGETHER_NARRATIVE}</p>
          </div>
          <div className="evidence-table" role="table" aria-label="Skills to project evidence map">
            <div className="evidence-row evidence-row--head" role="row">
              <div role="columnheader">Competency</div>
              <div role="columnheader">Project Evidence</div>
            </div>
            {EVIDENCE_MAP.map((row) => (
              <div className="evidence-row" role="row" key={row.competency}>
                <div className="evidence-comp" role="cell">{row.competency}</div>
                <div className="evidence-val" role="cell">{row.evidence}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selected &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedId(null)}
          >
            <div
              className="modal-panel glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className={`status-pill status-pill--${selected.badgeTone}`}>
                    <span className="status-pill-dot" aria-hidden="true" />
                    {selected.badge}
                  </span>
                  <h3 id="project-modal-title">{selected.title}</h3>
                  <p className="modal-subtitle">
                    {selected.subtitle}
                    {selected.dateNote ? ` · ${selected.dateNote}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close project details"
                  onClick={() => setSelectedId(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-scroll">
                <div className="modal-section">
                  <h4>Overview</h4>
                  <p>{selected.summary}</p>
                </div>

                {selected.media && selected.media.length > 0 && (
                  <div className="modal-section">
                    <h4>Demo GIF &amp; Screenshots ({selected.media.length})</h4>
                    <div className="modal-gallery-grid">
                      {selected.media.map((m, mi) => (
                        <button
                          key={m.src}
                          type="button"
                          className={`modal-gallery-item ${m.kind === "gif" ? "is-gif" : ""}`}
                          onClick={() =>
                            setLightboxState({
                              title: selected.title,
                              items: selected.media!,
                              index: mi,
                            })
                          }
                        >
                          <img src={m.src} alt={m.caption} loading="lazy" />
                          <span className="modal-gallery-cap">
                            {m.kind === "gif" && (
                              <Play size={10} fill="currentColor" aria-hidden="true" />
                            )}
                            {m.caption}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selected.problem && (
                  <div className="modal-section">
                    <h4>Problem Addressed</h4>
                    <p>{selected.problem}</p>
                  </div>
                )}

                {selected.modules && selected.modules.length > 0 && (
                  <div className="modal-section">
                    <h4>Modules &amp; Capabilities ({selected.modules.length})</h4>
                    <div className="modal-module-list">
                      {selected.modules.map((m) => (
                        <div className="modal-module-row" key={m.name}>
                          <strong>{m.name}</strong>
                          <span>{m.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="modal-section">
                  <h4>Implementation &amp; Security Highlights</h4>
                  <ul>
                    {selected.features.map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {selected.testingEvidence && (
                  <div className="modal-section modal-callout">
                    <h4>Testing &amp; Verification Evidence</h4>
                    <p>{selected.testingEvidence}</p>
                  </div>
                )}

                {selected.operatingModel && (
                  <div className="modal-section modal-callout">
                    <h4>Operating Model</h4>
                    <p>{selected.operatingModel}</p>
                  </div>
                )}

                {selected.outcome && (
                  <div className="modal-section">
                    <h4>Outcome</h4>
                    <p>{selected.outcome}</p>
                  </div>
                )}

                <div className="modal-section modal-callout modal-callout--warn">
                  <h4>Scope &amp; Notes</h4>
                  <p>{selected.limitation}</p>
                </div>
              </div>

              <div className="modal-footer">
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-compact"
                >
                  <Github size={15} aria-hidden="true" />
                  View Repository
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-compact"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    Open Live App
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
      {lightboxState &&
        createPortal(
          <div
            className="modal-backdrop media-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxState.title} media gallery`}
            onClick={() => setLightboxState(null)}
          >
            <div
              className="media-lightbox glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="media-lightbox-head">
                <div>
                  <span className="cert-issuer">
                    {lightboxState.title} · {lightboxState.index + 1} / {lightboxState.items.length}
                  </span>
                  <h3>{lightboxState.items[lightboxState.index].caption}</h3>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close media viewer"
                  onClick={() => setLightboxState(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="media-lightbox-stage">
                <img
                  src={lightboxState.items[lightboxState.index].src}
                  alt={lightboxState.items[lightboxState.index].caption}
                  className="media-lightbox-img"
                />
              </div>
              <div className="media-lightbox-foot media-lightbox-foot--nav">
                <button
                  type="button"
                  className="btn btn-ghost btn-compact"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.items.length) % prev.items.length,
                          }
                        : null
                    )
                  }
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>
                <div className="lightbox-dots">
                  {lightboxState.items.map((it, di) => (
                    <button
                      key={it.src}
                      type="button"
                      className={`lightbox-dot ${di === lightboxState.index ? "is-active" : ""}`}
                      aria-label={`View item ${di + 1}`}
                      onClick={() =>
                        setLightboxState((prev) => (prev ? { ...prev, index: di } : null))
                      }
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-compact"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
                    )
                  }
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Projects;
