import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Award, BookOpen, ExternalLink, Maximize2, ShieldAlert, X } from "lucide-react";
import { type CertificationItem, type CredentialCategory } from "../data/portfolioData";
import { usePortfolio } from "../context/PortfolioContext";
import { useFocusTrap } from "../hooks/useFocusTrap";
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
  const { state } = usePortfolio();
  const [filter, setFilter] = useState<GroupFilter>("All");
  const [showChecklist, setShowChecklist] = useState(false);
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);
  const certDialogRef = useRef<HTMLDivElement | null>(null);
  const closeCertLightbox = useCallback(() => setLightboxCert(null), []);

  useFocusTrap(Boolean(lightboxCert), certDialogRef, closeCertLightbox, {
    lockScroll: true,
  });

  const visibleCerts =
    filter === "All"
      ? state.credentials.certifications
      : state.credentials.certifications.filter((c) => c.group === filter);

  return (
    <section
      className="section-block credentials-section "
      id="credentials"
      aria-labelledby="credentials-heading"
    >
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
              8 Credentials &amp; Recognitions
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
              {FILTERS.map((item, fi) => {
                const tabId = `cred-tab-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="credentials-grid-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={`filter-pill ${isActive ? "is-active" : ""}`}
                    onClick={() => setFilter(item)}
                    onKeyDown={(e) => {
                      let nextIdx = -1;
                      if (e.key === "ArrowRight") nextIdx = (fi + 1) % FILTERS.length;
                      else if (e.key === "ArrowLeft") nextIdx = (fi - 1 + FILTERS.length) % FILTERS.length;
                      else if (e.key === "Home") nextIdx = 0;
                      else if (e.key === "End") nextIdx = FILTERS.length - 1;
                      if (nextIdx === -1) return;
                      e.preventDefault();
                      const next = FILTERS[nextIdx];
                      setFilter(next);
                      const nextId = `cred-tab-${next.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                      document.getElementById(nextId)?.focus();
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="credentials-grid-panel"
            role="tabpanel"
            aria-labelledby={`cred-tab-${filter.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            className="certs-grid certs-grid--3col"
          >
            {visibleCerts.map((cert, idx) => (
              <article className="cert-card glass-panel" key={`${cert.issuer}-${cert.name}-${idx}`}>
                {cert.imageUrl && (
                  <button
                    type="button"
                    className="cert-media-frame"
                    aria-label={`View full certificate: ${cert.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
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

        <div className="creds-bottom-row creds-bottom-row--single">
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
              ref={certDialogRef}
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
