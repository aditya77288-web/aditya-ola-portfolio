import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Info, Sparkles } from "lucide-react";
import { AT_A_GLANCE, PROFILE } from "../data/portfolioData";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { state, editMode, openEditorTab } = usePortfolioEditor();
  const spineRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !spineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-list",
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [state.timeline.length]);

  return (
    <section
      className={`section-block about-section ${editMode ? "is-editable-section" : ""}`}
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      onClick={(e) => {
        if (!editMode) return;
        if ((e.target as HTMLElement).closest("a, button")) return;
        openEditorTab("about");
      }}
    >
      {editMode && (
        <button
          type="button"
          className="section-edit-badge"
          onClick={(e) => {
            e.stopPropagation();
            openEditorTab("about");
          }}
        >
          Edit About &amp; Timeline
        </button>
      )}
      <div className="shell">
        <div className="glance-grid" aria-label="Portfolio at a glance">
          {AT_A_GLANCE.map((item) => (
            <div className="glance-card glass-panel" key={item.label}>
              <span className="glance-label">{item.label}</span>
              <strong className="glance-value">{item.value}</strong>
              <span className="glance-detail">{item.detail}</span>
            </div>
          ))}
        </div>

        <div className="about-narrative">
          <div className="about-narrative-meta">
            <span className="section-kicker">01 / About &amp; Education</span>
            <h2 id="about-heading" className="about-heading">
              {state.profile.aboutHeading}
            </h2>
            <p className="about-positioning">{PROFILE.purpose}</p>
          </div>

          <div className="about-narrative-copy">
            <p className="about-statement">{state.profile.summary}</p>
            {PROFILE.paragraphs.map((para, idx) => (
              <p className="about-subcopy" key={idx}>
                {para}
              </p>
            ))}

            <div className="ai-workflow-box glass-panel">
              <div className="ai-workflow-head">
                <Sparkles size={15} aria-hidden="true" />
                <span>{PROFILE.aiWorkflow.title}</span>
              </div>
              <p>{PROFILE.aiWorkflow.text}</p>
            </div>

            <dl className="about-quick-facts">
              <div>
                <dt>Base</dt>
                <dd>{state.profile.location}</dd>
              </div>
              <div>
                <dt>Institution</dt>
                <dd>{state.profile.institution}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd className="mono-val">{state.profile.focusWindow}</dd>
              </div>
              <div>
                <dt>CGPA</dt>
                <dd className="mono-val">{state.profile.cgpa}</dd>
              </div>
              <div>
                <dt>IELTS</dt>
                <dd className="mono-val">{PROFILE.ielts}</dd>
              </div>
              <div>
                <dt>Next Goal</dt>
                <dd>MSc Cyber Security (UK · Sept 2027)</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="academic-block">
          <div className="academic-header">
            <span className="section-kicker">Education &amp; Recognition</span>
            <h3 className="academic-title">Academic Record &amp; Service</h3>
            <p className="academic-objective">{PROFILE.academicObjective}</p>
          </div>

          <div className="timeline-list">
            <div className="timeline-track" aria-hidden="true">
              <div className="timeline-track-fill" ref={spineRef}>
                <span className="timeline-track-dot" />
              </div>
            </div>

            {state.timeline.map((item, idx) => (
              <article
                className="timeline-item"
                key={`${item.period}-${item.title}-${idx}`}
              >
                <div className="timeline-period">
                  <span className="mono-val">{item.period}</span>
                  {item.meta && (
                    <span className="timeline-meta-chip">{item.meta}</span>
                  )}
                </div>

                <div className="timeline-body">
                  <h4>{item.title}</h4>
                  <p className="timeline-inst">{item.institution}</p>
                  <p className="timeline-detail">{item.detail}</p>
                  {item.note && (
                    <p className="timeline-note">
                      <Info size={14} aria-hidden="true" />
                      <span>{item.note}</span>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
