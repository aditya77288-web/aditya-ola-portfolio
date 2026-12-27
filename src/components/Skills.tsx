import { useState } from "react";
import { Cpu, ShieldCheck, Terminal } from "lucide-react";
import { NINE_SKILL_DISCIPLINES } from "../data/portfolioData";
import { usePortfolio } from "../context/PortfolioContext";
import "./Skills.css";

interface SelectedSkill {
  groupLabel: string;
  name: string;
  context: string;
  projects?: string[];
}

const GROUP_ICONS = {
  security: ShieldCheck,
  development: Terminal,
  systems: Cpu,
};

const Skills = () => {
  const { state } = usePortfolio();
  const groups = state.skills.groups;
  const [activeGroupId, setActiveGroupId] = useState<"security" | "development" | "systems">("security");
  const fallbackGroup = groups[0];
  const fallbackSkill = fallbackGroup?.skills[0] ?? {
    name: "Wazuh",
    context: "SIEM monitoring learning lab.",
  };

  const [selectedName, setSelectedName] = useState<string>(
    groups[0]?.skills[2]?.name ?? fallbackSkill.name
  );

  let selectedSkill: SelectedSkill = {
    groupLabel: fallbackGroup.label,
    name: fallbackSkill.name,
    context: fallbackSkill.context,
    projects: fallbackSkill.projects,
  };
  for (const g of groups) {
    const found = g.skills.find((s) => s.name === selectedName);
    if (found) {
      selectedSkill = {
        groupLabel: g.label,
        name: found.name,
        context: found.context,
        projects: found.projects,
      };
      break;
    }
  }

  const centerX = 340;
  const centerY = 260;

  return (
    <section
      className="section-block skills-section "
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="shell">
        <div className="section-header">
          <span className="section-kicker">Technical Profile</span>
          <h2 id="skills-heading" className="section-title">
            {state.skills.heading}
          </h2>
          <p className="section-lead">{state.skills.lead}</p>
        </div>

        <div className="skill-tiers-grid" aria-label="Skill evidence classification">
          <article className="skill-tier-card glass-panel skill-tier-card--demo">
            <div className="skill-tier-head">
              <span className="status-pill status-pill--ok">
                <span className="status-pill-dot" aria-hidden="true" />
                Demonstrated in Projects
              </span>
            </div>
            <p className="skill-tier-note">
              Directly applied inside shipped repositories, tests, or documented lab work.
            </p>
            <div className="discipline-tags">
              {["React 18 & 19", "TypeScript", "Node.js", "Express", "Python", "SQL / SQLite", "Burp Suite", "OWASP ZAP", "Sigma Rules", "MITRE ATT&CK", "Wazuh Integration Path", "Playwright"].map((t) => (
                <span className="tool-tag" key={t}>{t}</span>
              ))}
            </div>
          </article>

          <article className="skill-tier-card glass-panel">
            <div className="skill-tier-head">
              <span className="status-pill status-pill--info">
                <span className="status-pill-dot" aria-hidden="true" />
                Foundational Knowledge
              </span>
            </div>
            <p className="skill-tier-note">
              Coursework, guided TryHackMe rooms, and core security concepts.
            </p>
            <div className="discipline-tags">
              {["TCP/IP & OSI", "DNS / HTTP(S)", "Linux & Kali CLI", "Windows Security", "CIA Triad & IAM", "OWASP Top 10", "Vulnerability Assessment", "Wireshark & Nmap"].map((t) => (
                <span className="tool-tag" key={t}>{t}</span>
              ))}
            </div>
          </article>

          <article className="skill-tier-card glass-panel">
            <div className="skill-tier-head">
              <span className="status-pill status-pill--simulation">
                <span className="status-pill-dot" aria-hidden="true" />
                Areas of Interest
              </span>
            </div>
            <p className="skill-tier-note">
              Emerging topics being explored — not yet backed by equivalent project evidence.
            </p>
            <div className="discipline-tags">
              {["Cloud Security", "Zero Trust Architecture", "LLM Security", "ML Threat Detection", "Container Security", "DevSecOps"].map((t) => (
                <span className="tool-tag" key={t}>{t}</span>
              ))}
            </div>
          </article>
        </div>

        <div className="constellation-layout">
          <div className="constellation-stage glass-panel">
            <div className="constellation-tabs" role="tablist" aria-label="Skill domains">
              {groups.map((group, gi) => {
                const Icon = GROUP_ICONS[group.id];
                const isActive = group.id === activeGroupId;
                return (
                  <button
                    key={group.id}
                    id={`skill-tab-${group.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls="skill-constellation-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={`domain-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveGroupId(group.id);
                      if (group.skills[0]) {
                        setSelectedName(group.skills[0].name);
                      }
                    }}
                    onKeyDown={(e) => {
                      let nextIdx = -1;
                      if (e.key === "ArrowRight") nextIdx = (gi + 1) % groups.length;
                      else if (e.key === "ArrowLeft") nextIdx = (gi - 1 + groups.length) % groups.length;
                      else if (e.key === "Home") nextIdx = 0;
                      else if (e.key === "End") nextIdx = groups.length - 1;
                      if (nextIdx === -1) return;
                      e.preventDefault();
                      const next = groups[nextIdx];
                      setActiveGroupId(next.id);
                      if (next.skills[0]) setSelectedName(next.skills[0].name);
                      document.getElementById(`skill-tab-${next.id}`)?.focus();
                    }}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{group.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="skill-constellation-panel"
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeGroupId}`}
            >
            <svg
              viewBox="0 0 680 520"
              className="constellation-svg"
              role="img"
              aria-label="Interactive skill constellation connecting Cybersecurity Tools, Development, and Systems"
            >
              <circle
                cx={centerX}
                cy={centerY}
                r={96}
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeDasharray="4 6"
                className="const-ring-inner"
              />
              <circle
                cx={centerX}
                cy={centerY}
                r={182}
                fill="none"
                stroke="rgba(34, 211, 238, 0.1)"
                className="const-ring-outer"
              />

              {groups.map((group) => {
                const rad = (group.angle * Math.PI) / 180;
                const hubX = centerX + Math.cos(rad) * 96;
                const hubY = centerY + Math.sin(rad) * 96;
                const isGroupActive = group.id === activeGroupId;

                return (
                  <g key={group.id}>
                    <line
                      x1={centerX}
                      y1={centerY}
                      x2={hubX}
                      y2={hubY}
                      stroke={isGroupActive ? "rgba(34, 211, 238, 0.65)" : "rgba(125, 211, 252, 0.16)"}
                      strokeWidth={isGroupActive ? 1.8 : 1}
                      className={`const-spoke ${isGroupActive ? "is-active" : ""}`}
                    />

                    {group.skills.map((skill, idx) => {
                      const spread = 88;
                      const count = group.skills.length;
                      const offsetDeg =
                        count <= 1 ? 0 : -spread / 2 + (spread / (count - 1)) * idx;
                      const leafRad = ((group.angle + offsetDeg) * Math.PI) / 180;
                      const leafR = 182;
                      const lx = centerX + Math.cos(leafRad) * leafR;
                      const ly = centerY + Math.sin(leafRad) * leafR;
                      const isSelected = selectedSkill.name === skill.name;

                      const cosA = Math.cos(leafRad);
                      const sinA = Math.sin(leafRad);
                      const labelX = lx + cosA * 18;
                      const labelY = ly + sinA * 18 + (sinA > 0.3 ? 6 : sinA < -0.3 ? -2 : 4);
                      const textAnchor =
                        cosA > 0.25 ? "start" : cosA < -0.25 ? "end" : "middle";
                      const shortSvgName =
                        skill.name === "Sigma & MITRE ATT&CK"
                          ? "Sigma / ATT&CK"
                          : skill.name === "OWASP ZAP & Juice Shop"
                          ? "OWASP ZAP"
                          : skill.name === "TypeScript & JavaScript"
                          ? "TS / JS"
                          : skill.name === "React 18/19 & Tailwind CSS"
                          ? "React 18/19"
                          : skill.name === "Node.js & Express"
                          ? "Node / Express"
                          : skill.name === "Git, GitHub & Actions"
                          ? "GitHub Actions"
                          : skill.name === "Docker & Playwright"
                          ? "Docker / PW"
                          : skill.name === "AI Engineering Tools"
                          ? "AI Tools"
                          : skill.name;

                      return (
                        <g
                          key={`${group.id}-${skill.name}-${idx}`}
                          className="constellation-node"
                          tabIndex={0}
                          role="button"
                          aria-label={`${skill.name}: ${skill.context}`}
                          onClick={() => {
                            setActiveGroupId(group.id);
                            setSelectedName(skill.name);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveGroupId(group.id);
                              setSelectedName(skill.name);
                            }
                          }}
                        >
                          <line
                            x1={hubX}
                            y1={hubY}
                            x2={lx}
                            y2={ly}
                            stroke={
                              isSelected
                                ? "#22d3ee"
                                : isGroupActive
                                ? "rgba(56, 189, 248, 0.42)"
                                : "rgba(125, 211, 252, 0.12)"
                            }
                            strokeWidth={isSelected ? 1.8 : 1}
                            className={`const-leaf-line ${isSelected ? "is-selected" : isGroupActive ? "is-active" : ""}`}
                          />
                          <circle
                            cx={lx}
                            cy={ly}
                            r={isSelected ? 9 : isGroupActive ? 6.5 : 4.5}
                            fill={isSelected ? "#22d3ee" : isGroupActive ? "#38bdf8" : "#1d3557"}
                            stroke={isSelected ? "#e0f7ff" : "rgba(125, 211, 252, 0.5)"}
                            strokeWidth={isSelected ? 2 : 1}
                            className={`const-leaf-dot ${isSelected ? "is-selected" : isGroupActive ? "is-active" : ""}`}
                          />
                          <text
                            x={labelX}
                            y={labelY}
                            textAnchor={textAnchor}
                            className={`node-label ${isSelected ? "is-selected" : isGroupActive ? "is-active" : ""}`}
                          >
                            {shortSvgName}
                          </text>
                        </g>
                      );
                    })}

                    <g
                      className="constellation-hub"
                      onClick={() => {
                        setActiveGroupId(group.id);
                        if (group.skills[0]) {
                          setSelectedName(group.skills[0].name);
                        }
                      }}
                    >
                      <circle
                        cx={hubX}
                        cy={hubY}
                        r={isGroupActive ? 15 : 11}
                        fill={isGroupActive ? "rgba(34, 211, 238, 0.22)" : "rgba(10, 20, 40, 0.9)"}
                        stroke={isGroupActive ? "#22d3ee" : "rgba(56, 189, 248, 0.35)"}
                        strokeWidth={isGroupActive ? 1.8 : 1.2}
                        className={`const-hub-outer ${isGroupActive ? "is-active" : ""}`}
                      />
                      <circle
                        cx={hubX}
                        cy={hubY}
                        r={4}
                        fill={isGroupActive ? "#67e8f9" : "#38bdf8"}
                        className={`const-hub-inner ${isGroupActive ? "is-active" : ""}`}
                      />
                    </g>
                  </g>
                );
              })}

              <circle
                cx={centerX}
                cy={centerY}
                r={34}
                fill="rgba(5, 13, 30, 0.95)"
                stroke="rgba(34, 211, 238, 0.55)"
                strokeWidth="1.5"
                className="const-core-circle"
              />
              <text
                x={centerX}
                y={centerY + 4}
                textAnchor="middle"
                className="core-label"
              >
                {state.hero.initials}
              </text>
            </svg>
            </div>
          </div>

          <div className="skill-inspector">
            <div className="inspector-card glass-panel" aria-live="polite">
              <span className="inspector-group">{selectedSkill.groupLabel}</span>
              <h3 className="inspector-name">{selectedSkill.name}</h3>
              <p className="inspector-context">{selectedSkill.context}</p>
              {selectedSkill.projects && selectedSkill.projects.length > 0 && (
                <div className="inspector-projects">
                  <span className="inspector-sub">Referenced in</span>
                  <div className="inspector-chip-row">
                    {selectedSkill.projects.map((p) => (
                      <a href="#projects" key={p} className="mini-chip">
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="skills-directory">
              {groups.map((group) => (
                <div className="directory-group" key={group.id}>
                  <h4>{group.label}</h4>
                  <div className="directory-chips">
                    {group.skills.map((skill, idx) => {
                      const active = selectedSkill.name === skill.name;
                      return (
                        <button
                          key={`${skill.name}-${idx}`}
                          type="button"
                          className={`skill-chip ${active ? "is-selected" : ""}`}
                          onClick={() => {
                            setActiveGroupId(group.id);
                            setSelectedName(skill.name);
                          }}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="disciplines-block">
          <div className="interests-header">
            <span className="section-kicker">Structured Discipline Map</span>
            <h3>Nine Technical Skill Areas</h3>
          </div>
          <div className="disciplines-grid">
            {NINE_SKILL_DISCIPLINES.map((disc) => (
              <article className="discipline-card glass-panel" key={disc.number}>
                <div className="discipline-top">
                  <span className="discipline-num">{disc.number}</span>
                  <h4>{disc.title}</h4>
                </div>
                {disc.mode === "tags" ? (
                  <div className="discipline-tags">
                    {disc.items.map((it) => (
                      <span className="tool-tag" key={it}>
                        {it}
                      </span>
                    ))}
                  </div>
                ) : (
                  <ul className="discipline-list">
                    {disc.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
                {disc.note && <p className="discipline-note">{disc.note}</p>}
              </article>
            ))}
          </div>
        </div>

        <div className="interests-block">
          <div className="interests-header">
            <span className="section-kicker">Domains of Interest</span>
            <h3>Technical Interests</h3>
          </div>
          <div className="interests-grid">
            {state.skills.interests.map((interest, i) => (
              <div className="interest-item" key={`${interest}-${i}`}>
                <span className="interest-dot" aria-hidden="true" />
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
