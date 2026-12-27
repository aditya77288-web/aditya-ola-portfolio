import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Award, BookOpen, ExternalLink, Maximize2, ShieldAlert, Users, X } from "lucide-react";
import { type CertificationItem, type CredentialCategory } from "../data/portfolioData";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import "./Credentials.css";

type GroupFilter = "All" | CredentialCategory;

const FILTERS: GroupFilter[] = [
  "All",
  "Certification",
  "Job Simulation",
  "Technical Training",
  "Award & Recognition",
];

const Credentials = () => {
  const { state, editMode, openEditorTab } = usePortfolioEditor();
  const [filter, setFilter] = useState<GroupFilter>("All");
  const [showChecklist, setShowChecklist] = useState(false);
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lightboxCert) {
      lastTriggerRef.current?.focus();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxCert]);

  const visibleCerts =
    filter === "All"
      ? state.credentials.certifications
      : state.credentials.certifications.filter((c) => c.group === filter);

  return (
    <section
      className={`section-block credentials-section ${editMode ? "is-editable-section" : ""}`}
      id="credentials"
      aria-labelledby="credentials-heading"
      onClick={(e) => {
        if (!editMode) return;
        if ((e.target as HTMLElement).closest("a, button")) return;
        openEditorTab("credentials");
      }}
    >
      {editMode && (
        <button
          type="button"
          className="section-edit-badge"
          onClick={(e) => {
            e.stopPropagation();
            openEditorTab("credentials");
          }}
        >
          Edit Research &amp; Certs
        </button>
      )}
      <div className="shell">
        <div className="section-header">
          <span className="section-kicker">04 / Credentials &amp; Recognition</span>
          <h2 id="credentials-heading" className="section-title">
            {state.credentials.heading}
          </h2>
          <p className="section-lead">{state.credentials.lead}</p>
        </div>

        <article className="research-panel glass-panel">
          <div className="research-panel-top">
            <div className="research-title-row">
              <BookOpen size={18} aria-hidden="true" />
              <span>Combined Technical Identity</span>
            </div>
            <span className="status-pill status-pill--info">
              <span className="status-pill-dot" aria-hidden="true" />
              7 Credentials &amp; Recognitions
            </span>
          </div>
          <blockquote className="research-quote">
            &ldquo;{state.credentials.researchDirection}&rdquo;
          </blockquote>
          <p className="research-disclaimer">
            Formal cybersecurity certifications, virtual job simulations, bootcamp
            training, and university recognition are cleanly separated below.
          </p>
          <div className="research-chips">
            {state.credentials.researchInterests.map((topic, i) => (
              <span className="tool-tag" key={`${topic}-${i}`}>
                {topic}
              </span>
            ))}
          </div>
        </article>

        <div className="certs-full-column">
          <div className="certs-toolbar">
            <div className="certs-heading">
              <Award size={18} aria-hidden="true" />
              <h3>Documented Credentials ({visibleCerts.length})</h3>
            </div>
            <div className="filter-pills" role="tablist" aria-label="Filter credentials by category">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  className={`filter-pill ${filter === item ? "is-active" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="certs-grid certs-grid--3col">
            {visibleCerts.map((cert, idx) => (
              <article className="cert-card glass-panel" key={`${cert.issuer}-${cert.name}-${idx}`}>
                {cert.imageUrl && (
                  <button
                    type="button"
                    className="cert-media-frame"
                    aria-label={`View full certificate: ${cert.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      lastTriggerRef.current = e.currentTarget;
                      setLightboxCert(cert);
                    }}
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.name} certificate from ${cert.issuer}`}
                      loading="eager"
                      decoding="async"
                      className="cert-media-img"
                    />
                    <span className="cert-media-hint" aria-hidden="true">
                      <Maximize2 size={12} />
                      Inspect
                    </span>
                  </button>
                )}
                <div className="cert-card-body">
                  <div className="cert-card-head">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-group-badge">{cert.group}</span>
                  </div>
                  <h4>{cert.name}</h4>
                  <p className="cert-date">
                    {cert.dateLabel}
                    {cert.validUntil ? ` · ${cert.validUntil}` : ""}
                  </p>
                  {cert.detail && <p className="cert-detail">{cert.detail}</p>}
                  {cert.credentialId && (
                    <p className="cert-id font-mono-evidence">ID: {cert.credentialId}</p>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-verify-link"
                    >
                      Fortinet Verification Portal
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="cert-footnote">
            Move cursor over any certificate image to reveal full color, or
            click to inspect the original high-resolution scan. TryHackMe
            practical rooms (7 exercises) are listed separately under
            Practical Learning.
          </p>
        </div>

        <div className="creds-bottom-row">
          <div className="club-card glass-panel">
            <div className="club-head">
              <Users size={18} aria-hidden="true" />
              <span>Awards &amp; Recognition</span>
            </div>
            <h3>{state.credentials.clubTitle}</h3>
            <p className="club-role">{state.credentials.clubRole}</p>
            <ul className="club-list">
              {state.credentials.clubBullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <p className="club-note">{state.credentials.clubNote}</p>
          </div>

          <div className="accuracy-card glass-panel">
            <button
              type="button"
              className="accuracy-toggle"
              aria-expanded={showChecklist}
              onClick={() => setShowChecklist((p) => !p)}
            >
              <span className="accuracy-toggle-label">
                <ShieldAlert size={16} aria-hidden="true" />
                Publication Accuracy Standards
              </span>
              <span className="accuracy-chevron">
                {showChecklist ? "Hide" : "View"}
              </span>
            </button>
            {showChecklist && (
              <ul className="accuracy-list">
                {state.credentials.checklist.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {lightboxCert &&
        createPortal(
          <div
            className="modal-backdrop media-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxCert.name}
            onClick={() => setLightboxCert(null)}
          >
            <div
              className="media-lightbox glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="media-lightbox-head">
                <div>
                  <span className="cert-issuer">{lightboxCert.issuer}</span>
                  <h3>{lightboxCert.name}</h3>
                  <p className="media-lightbox-sub">
                    {lightboxCert.dateLabel}
                    {lightboxCert.validUntil ? ` · ${lightboxCert.validUntil}` : ""}
                    {lightboxCert.credentialId ? ` · ID: ${lightboxCert.credentialId}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close certificate preview"
                  onClick={() => setLightboxCert(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="media-lightbox-stage">
                <img
                  src={lightboxCert.imageUrl}
                  alt={lightboxCert.name}
                  className="media-lightbox-img"
                />
              </div>
              {lightboxCert.verifyUrl && (
                <div className="media-lightbox-foot">
                  <a
                    href={lightboxCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-compact"
                  >
                    Open Fortinet Verification Portal
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Credentials;
