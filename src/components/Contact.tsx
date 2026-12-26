import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import "./Contact.css";

const Contact = () => {
  const { state, editMode, openEditorTab } = usePortfolioEditor();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(state.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${state.profile.email}`;
    }
  };

  return (
    <footer
      className={`contact-footer ${editMode ? "is-editable-section" : ""}`}
      id="contact"
      aria-labelledby="contact-heading"
      onClick={(e) => {
        if (!editMode) return;
        if ((e.target as HTMLElement).closest("a, button")) return;
        openEditorTab("contact");
      }}
    >
      {editMode && (
        <button
          type="button"
          className="section-edit-badge"
          onClick={(e) => {
            e.stopPropagation();
            openEditorTab("contact");
          }}
        >
          Edit Contact &amp; Footer
        </button>
      )}
      <div className="shell">
        <div className="contact-top">
          <span className="section-kicker">Contact</span>
          <h2 id="contact-heading" className="contact-heading">
            {state.contact.heading}
          </h2>
        </div>

        <div className="contact-grid">
          <div className="contact-col">
            <h3>Direct</h3>
            <div className="email-row">
              <a href={`mailto:${state.profile.email}`} className="contact-main-link">
                <Mail size={16} aria-hidden="true" />
                {state.profile.email}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <p className="contact-location">
              <MapPin size={15} aria-hidden="true" />
              {state.profile.location}
            </p>

            <div className="contact-cv-row">
              <a
                href={PROFILE.cvUrl}
                download="Aditya_Ola_Cybersecurity_CV.pdf"
                className="btn btn-primary btn-compact"
                aria-label="Download Aditya Ola Cybersecurity CV (PDF)"
              >
                <Download size={14} aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          <div className="contact-col">
            <h3>Profiles &amp; Live Demos</h3>
            <a
              href={state.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social"
            >
              <span>GitHub</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href={state.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href="https://cyberguard-soc-lab-portfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social"
            >
              <span>CyberGuard Live</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href="https://fraud-link-detector-phi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social"
            >
              <span>Fraud Link Live</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/aditya77288-web/web-application-security-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social"
            >
              <span>SentinelX Repo</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-col contact-col--signoff">
            <h3>Portfolio</h3>
            <p className="signoff-name">{state.profile.name}</p>
            <p className="signoff-meta">{state.contact.signoffMeta}</p>
            <p className="signoff-copy">{state.contact.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
