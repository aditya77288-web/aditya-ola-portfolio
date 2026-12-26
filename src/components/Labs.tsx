import { CheckCircle2, FileWarning, FlaskConical } from "lucide-react";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import "./Labs.css";

const Labs = () => {
  const { state, editMode, openEditorTab } = usePortfolioEditor();

  return (
    <section
      className={`section-block labs-section ${editMode ? "is-editable-section" : ""}`}
      id="labs"
      aria-labelledby="labs-heading"
      onClick={(e) => {
        if (!editMode) return;
        if ((e.target as HTMLElement).closest("a, button")) return;
        openEditorTab("labs");
      }}
    >
      {editMode && (
        <button
          type="button"
          className="section-edit-badge"
          onClick={(e) => {
            e.stopPropagation();
            openEditorTab("labs");
          }}
        >
          Edit Labs
        </button>
      )}
      <div className="shell">
        <div className="section-header">
          <span className="section-kicker">Practical Security Labs</span>
          <h2 id="labs-heading" className="section-title">
            {state.labs.heading}
          </h2>
          <p className="section-lead">{state.labs.lead}</p>
        </div>

        <div className="labs-layout">
          <div className="glass-panel ledger-card">
            <div className="ledger-head">
              <div className="ledger-head-title">
                <FlaskConical size={18} aria-hidden="true" />
                <div>
                  <h3>{state.labs.ledgerTitle}</h3>
                  <p>{state.labs.ledgerSubtitle}</p>
                </div>
              </div>
              <span className="status-pill status-pill--lab">Local Only</span>
            </div>

            <div className="ledger-rows">
              {state.labs.observations.map((obs, idx) => (
                <div className="ledger-row" key={`${obs.activity}-${idx}`}>
                  <span className={`status-pill status-pill--${obs.tone}`}>
                    <span className="status-pill-dot" aria-hidden="true" />
                    {obs.status}
                  </span>
                  <div className="ledger-row-body">
                    <h4>{obs.activity}</h4>
                    <p>{obs.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="ledger-footnote">
              <FileWarning size={15} aria-hidden="true" />
              <span>
                Findings reflect strictly what the recorded local tests
                establish: the database-error observation is labelled provisional
                and the basic XSS checks are recorded as not demonstrated.
              </span>
            </div>
          </div>

          <div className="learning-areas-panel">
            <h3>TryHackMe Practical Rooms (7)</h3>
            <p className="learning-sub">
              Completed guided rooms and practical exercises — presented here as
              hands-on learning, not as additional formal certifications.
            </p>
            <ul className="learning-list">
              {state.labs.learningAreas.map((area, i) => (
                <li key={`${area}-${i}`}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Labs;
