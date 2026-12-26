import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  Copy,
  Download,
  Palette,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  usePortfolioEditor,
  type EditorTab,
} from "../context/PortfolioEditorContext";
import type {
  LabObservation,
  ProjectItem,
  ProjectStatusTone,
} from "../data/portfolioData";
import "./PortfolioEditor.css";

const TABS: { id: EditorTab; label: string; sectionId?: string }[] = [
  { id: "theme", label: "Theme" },
  { id: "hero", label: "Hero", sectionId: "home" },
  { id: "about", label: "About", sectionId: "about" },
  { id: "skills", label: "Skills", sectionId: "skills" },
  { id: "projects", label: "Projects", sectionId: "projects" },
  { id: "labs", label: "Labs", sectionId: "labs" },
  { id: "credentials", label: "Research", sectionId: "credentials" },
  { id: "contact", label: "Contact", sectionId: "contact" },
];

const PortfolioEditor = () => {
  const {
    state,
    editMode,
    activeTab,
    setEditMode,
    setActiveTab,
    updateState,
    resetSection,
    resetAll,
    exportJson,
    importJson,
  } = usePortfolioEditor();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<string>("");

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const handleCopyCss = async () => {
    const s = state.style;
    const css = `:root[data-theme="dark"] {\n  --accent-electric: ${s.accentDark};\n  --accent-cyan: ${s.secondaryDark};\n  --glass-blur: blur(${s.glassBlur}px) saturate(165%);\n}\n:root[data-theme="light"] {\n  --accent-electric: ${s.accentLight};\n  --accent-cyan: ${s.secondaryLight};\n}`;
    try {
      await navigator.clipboard.writeText(css);
      flashNotice("CSS variables copied");
    } catch {
      flashNotice("Copy blocked by browser");
    }
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importJson(String(reader.result || ""));
      flashNotice(ok ? "Configuration imported" : "Invalid JSON file");
    };
    reader.readAsText(file);
  };

  if (!editMode) return null;

  return createPortal(
    <aside
      className="studio-drawer"
      role="region"
      aria-label="Portfolio Component Customizer"
    >
      <div className="studio-head">
        <div className="studio-title">
          <Palette size={17} aria-hidden="true" />
          <div>
            <h2>Live Studio</h2>
            <p>Auto-saved to browser</p>
          </div>
        </div>
        <button
          type="button"
          className="studio-icon-btn"
          aria-label="Close customizer"
          onClick={() => setEditMode(false)}
        >
          <X size={18} />
        </button>
      </div>

      <div className="studio-tabs" role="tablist" aria-label="Components">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`studio-tab ${activeTab === tab.id ? "is-active" : ""}`}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.sectionId) {
                const el = document.getElementById(tab.sectionId);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {notice && (
        <div className="studio-notice" role="status">
          <Check size={14} aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      <div className="studio-body">
        {activeTab === "theme" && (
          <div className="studio-group">
            <h3>Colors &amp; Accents</h3>
            <div className="studio-grid-2">
              <label className="studio-field">
                <span>Dark Primary</span>
                <div className="studio-color-row">
                  <input
                    type="color"
                    value={state.style.accentDark}
                    onChange={(e) =>
                      updateState((p) => ({
                        ...p,
                        style: { ...p.style, accentDark: e.target.value },
                      }))
                    }
                  />
                  <code>{state.style.accentDark}</code>
                </div>
              </label>
              <label className="studio-field">
                <span>Dark Secondary</span>
                <div className="studio-color-row">
                  <input
                    type="color"
                    value={state.style.secondaryDark}
                    onChange={(e) =>
                      updateState((p) => ({
                        ...p,
                        style: { ...p.style, secondaryDark: e.target.value },
                      }))
                    }
                  />
                  <code>{state.style.secondaryDark}</code>
                </div>
              </label>
              <label className="studio-field">
                <span>Light Primary</span>
                <div className="studio-color-row">
                  <input
                    type="color"
                    value={state.style.accentLight}
                    onChange={(e) =>
                      updateState((p) => ({
                        ...p,
                        style: { ...p.style, accentLight: e.target.value },
                      }))
                    }
                  />
                  <code>{state.style.accentLight}</code>
                </div>
              </label>
              <label className="studio-field">
                <span>Light Secondary</span>
                <div className="studio-color-row">
                  <input
                    type="color"
                    value={state.style.secondaryLight}
                    onChange={(e) =>
                      updateState((p) => ({
                        ...p,
                        style: { ...p.style, secondaryLight: e.target.value },
                      }))
                    }
                  />
                  <code>{state.style.secondaryLight}</code>
                </div>
              </label>
            </div>

            <h3>Fluid Glass &amp; Type</h3>
            <label className="studio-field">
              <span>Glass Blur: {state.style.glassBlur}px</span>
              <input
                type="range"
                min={8}
                max={34}
                step={1}
                value={state.style.glassBlur}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    style: { ...p.style, glassBlur: Number(e.target.value) },
                  }))
                }
              />
            </label>

            <label className="studio-field">
              <span>Font Scale: {Math.round(state.style.fontScale * 100)}%</span>
              <input
                type="range"
                min={0.88}
                max={1.15}
                step={0.01}
                value={state.style.fontScale}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    style: { ...p.style, fontScale: Number(e.target.value) },
                  }))
                }
              />
            </label>

            <label className="studio-field">
              <span>3D Globe Scale: {Math.round(state.style.globeScale * 100)}%</span>
              <input
                type="range"
                min={0.65}
                max={1.25}
                step={0.02}
                value={state.style.globeScale}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    style: { ...p.style, globeScale: Number(e.target.value) },
                  }))
                }
              />
            </label>

            <h3>Visual Toggles</h3>
            <div className="studio-check-list">
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={state.style.showGlobe}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      style: { ...p.style, showGlobe: e.target.checked },
                    }))
                  }
                />
                <span>Show 3D Network Globe</span>
              </label>
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={state.style.showAurora}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      style: { ...p.style, showAurora: e.target.checked },
                    }))
                  }
                />
                <span>Ambient Aurora Refraction</span>
              </label>
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={state.style.enable3DJump}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      style: { ...p.style, enable3DJump: e.target.checked },
                    }))
                  }
                />
                <span>3D Scroll &amp; Jump Animations</span>
              </label>
            </div>

            <h3>Show / Hide Sections</h3>
            <div className="studio-grid-2">
              {(
                [
                  ["hero", "Hero"],
                  ["about", "About"],
                  ["skills", "Skills"],
                  ["projects", "Projects"],
                  ["labs", "Labs"],
                  ["credentials", "Research & Certs"],
                  ["contact", "Contact Footer"],
                ] as const
              ).map(([key, label]) => (
                <label className="studio-check" key={key}>
                  <input
                    type="checkbox"
                    checked={state.visibility[key]}
                    onChange={(e) =>
                      updateState((p) => ({
                        ...p,
                        visibility: { ...p.visibility, [key]: e.target.checked },
                      }))
                    }
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <h3>Export / Backup</h3>
            <div className="studio-action-row">
              <button
                type="button"
                className="studio-btn studio-btn--primary"
                onClick={exportJson}
              >
                <Download size={14} /> Export JSON
              </button>
              <button
                type="button"
                className="studio-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} /> Import
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                hidden
                onChange={(e) => {
                  handleImportFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
            <button
              type="button"
              className="studio-btn"
              onClick={handleCopyCss}
            >
              <Copy size={14} /> Copy CSS Theme Variables
            </button>
          </div>
        )}

        {activeTab === "hero" && (
          <div className="studio-group">
            <h3>Hero Identity</h3>
            <div className="studio-grid-2">
              <label className="studio-field">
                <span>Greeting</span>
                <input
                  value={state.hero.greeting}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      hero: { ...p.hero, greeting: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>Monogram</span>
                <input
                  maxLength={3}
                  value={state.hero.initials}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      hero: { ...p.hero, initials: e.target.value.toUpperCase() },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>First Name</span>
                <input
                  value={state.hero.firstName}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      hero: { ...p.hero, firstName: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>Last Name</span>
                <input
                  value={state.hero.lastName}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      hero: { ...p.hero, lastName: e.target.value },
                    }))
                  }
                />
              </label>
            </div>

            <div className="studio-grid-2">
              <label className="studio-field">
                <span>Role Prefix</span>
                <input
                  value={state.hero.roleKicker}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      hero: { ...p.hero, roleKicker: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>Bottom-Right Button</span>
                <input
                  value={state.hero.summaryBtnLabel}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      hero: { ...p.hero, summaryBtnLabel: e.target.value },
                    }))
                  }
                />
              </label>
            </div>

            <div className="studio-list-head">
              <h3>Rotating Role Slides</h3>
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() =>
                  updateState((p) => ({
                    ...p,
                    hero: {
                      ...p.hero,
                      rolePairs: [
                        ...p.hero.rolePairs,
                        { top: "SPECIALIST", bottom: "CLOUD SECURITY" },
                      ],
                    },
                  }))
                }
              >
                <Plus size={13} /> Add
              </button>
            </div>
            {state.hero.rolePairs.map((pair, i) => (
              <div className="studio-card" key={i}>
                <div className="studio-grid-2">
                  <input
                    aria-label={`Role ${i + 1} top line`}
                    value={pair.top}
                    onChange={(e) =>
                      updateState((p) => {
                        const rolePairs = [...p.hero.rolePairs];
                        rolePairs[i] = { ...rolePairs[i], top: e.target.value };
                        return { ...p, hero: { ...p.hero, rolePairs } };
                      })
                    }
                  />
                  <input
                    aria-label={`Role ${i + 1} bottom line`}
                    value={pair.bottom}
                    onChange={(e) =>
                      updateState((p) => {
                        const rolePairs = [...p.hero.rolePairs];
                        rolePairs[i] = { ...rolePairs[i], bottom: e.target.value };
                        return { ...p, hero: { ...p.hero, rolePairs } };
                      })
                    }
                  />
                </div>
                {state.hero.rolePairs.length > 1 && (
                  <button
                    type="button"
                    className="studio-del-btn"
                    onClick={() =>
                      updateState((p) => ({
                        ...p,
                        hero: {
                          ...p.hero,
                          rolePairs: p.hero.rolePairs.filter((_, idx) => idx !== i),
                        },
                      }))
                    }
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "about" && (
          <div className="studio-group">
            <h3>Profile &amp; Summary</h3>
            <label className="studio-field">
              <span>Full Name</span>
              <input
                value={state.profile.name}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, name: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Section Heading</span>
              <input
                value={state.profile.aboutHeading}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, aboutHeading: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Bio / Summary</span>
              <textarea
                rows={4}
                value={state.profile.summary}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, summary: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Transparency Note</span>
              <textarea
                rows={3}
                value={state.profile.transparencyNote}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, transparencyNote: e.target.value },
                  }))
                }
              />
            </label>
            <div className="studio-grid-2">
              <label className="studio-field">
                <span>Location</span>
                <input
                  value={state.profile.location}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      profile: { ...p.profile, location: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>Institution</span>
                <input
                  value={state.profile.institution}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      profile: { ...p.profile, institution: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>Study Window</span>
                <input
                  value={state.profile.focusWindow}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      profile: { ...p.profile, focusWindow: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="studio-field">
                <span>CGPA</span>
                <input
                  value={state.profile.cgpa}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      profile: { ...p.profile, cgpa: e.target.value },
                    }))
                  }
                />
              </label>
            </div>

            <div className="studio-list-head">
              <h3>Timeline Entries</h3>
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() =>
                  updateState((p) => ({
                    ...p,
                    timeline: [
                      ...p.timeline,
                      {
                        period: "2026",
                        title: "New Milestone",
                        institution: "Organization / University",
                        detail: "Describe this academic or volunteer milestone.",
                        meta: "Optional Tag",
                        kind: "education",
                      },
                    ],
                  }))
                }
              >
                <Plus size={13} /> Add
              </button>
            </div>
            {state.timeline.map((item, i) => (
              <div className="studio-card" key={i}>
                <div className="studio-grid-2">
                  <input
                    value={item.period}
                    placeholder="Period"
                    onChange={(e) =>
                      updateState((p) => {
                        const timeline = [...p.timeline];
                        timeline[i] = { ...timeline[i], period: e.target.value };
                        return { ...p, timeline };
                      })
                    }
                  />
                  <input
                    value={item.meta || ""}
                    placeholder="Badge (CGPA / Score)"
                    onChange={(e) =>
                      updateState((p) => {
                        const timeline = [...p.timeline];
                        timeline[i] = { ...timeline[i], meta: e.target.value };
                        return { ...p, timeline };
                      })
                    }
                  />
                </div>
                <input
                  value={item.title}
                  placeholder="Title"
                  onChange={(e) =>
                    updateState((p) => {
                      const timeline = [...p.timeline];
                      timeline[i] = { ...timeline[i], title: e.target.value };
                      return { ...p, timeline };
                    })
                  }
                />
                <input
                  value={item.institution}
                  placeholder="Institution"
                  onChange={(e) =>
                    updateState((p) => {
                      const timeline = [...p.timeline];
                      timeline[i] = { ...timeline[i], institution: e.target.value };
                      return { ...p, timeline };
                    })
                  }
                />
                <textarea
                  rows={2}
                  value={item.detail}
                  onChange={(e) =>
                    updateState((p) => {
                      const timeline = [...p.timeline];
                      timeline[i] = { ...timeline[i], detail: e.target.value };
                      return { ...p, timeline };
                    })
                  }
                />
                <button
                  type="button"
                  className="studio-del-btn"
                  onClick={() =>
                    updateState((p) => ({
                      ...p,
                      timeline: p.timeline.filter((_, idx) => idx !== i),
                    }))
                  }
                >
                  <Trash2 size={13} /> Remove Entry
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="studio-group">
            <label className="studio-field">
              <span>Section Heading</span>
              <input
                value={state.skills.heading}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    skills: { ...p.skills, heading: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Lead Description</span>
              <textarea
                rows={3}
                value={state.skills.lead}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    skills: { ...p.skills, lead: e.target.value },
                  }))
                }
              />
            </label>

            {state.skills.groups.map((group, gi) => (
              <div className="studio-card" key={group.id}>
                <div className="studio-list-head">
                  <strong>{group.shortLabel}</strong>
                  <button
                    type="button"
                    className="studio-mini-btn"
                    onClick={() =>
                      updateState((p) => {
                        const groups = [...p.skills.groups];
                        groups[gi] = {
                          ...groups[gi],
                          skills: [
                            ...groups[gi].skills,
                            { name: "New Tool", context: "Learning & lab context." },
                          ],
                        };
                        return { ...p, skills: { ...p.skills, groups } };
                      })
                    }
                  >
                    <Plus size={13} /> Skill
                  </button>
                </div>
                {group.skills.map((skill, si) => (
                  <div className="studio-inline-row" key={si}>
                    <input
                      value={skill.name}
                      onChange={(e) =>
                        updateState((p) => {
                          const groups = [...p.skills.groups];
                          const skills = [...groups[gi].skills];
                          skills[si] = { ...skills[si], name: e.target.value };
                          groups[gi] = { ...groups[gi], skills };
                          return { ...p, skills: { ...p.skills, groups } };
                        })
                      }
                    />
                    <button
                      type="button"
                      className="studio-icon-btn studio-icon-btn--sm"
                      aria-label={`Remove ${skill.name}`}
                      onClick={() =>
                        updateState((p) => {
                          const groups = [...p.skills.groups];
                          groups[gi] = {
                            ...groups[gi],
                            skills: groups[gi].skills.filter((_, idx) => idx !== si),
                          };
                          return { ...p, skills: { ...p.skills, groups } };
                        })
                      }
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            ))}

            <label className="studio-field">
              <span>Technical Interests (one per line)</span>
              <textarea
                rows={5}
                value={state.skills.interests.join("\n")}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    skills: {
                      ...p.skills,
                      interests: e.target.value.split("\n").filter((x) => x.trim() !== ""),
                    },
                  }))
                }
              />
            </label>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="studio-group">
            <label className="studio-field">
              <span>Section Heading</span>
              <input
                value={state.projects.heading}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    projects: { ...p.projects, heading: e.target.value },
                  }))
                }
              />
            </label>
            <div className="studio-list-head">
              <h3>Projects ({state.projects.items.length})</h3>
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() => {
                  const newProj: ProjectItem = {
                    id: `custom-${Date.now()}`,
                    number: String(state.projects.items.length + 1).padStart(2, "0"),
                    title: "New Security Project",
                    subtitle: "Project Subtitle",
                    badge: "Learning Lab",
                    badgeTone: "lab",
                    schematicType: "soc",
                    repoUrl: state.profile.github,
                    summary: "Describe what this project explores and builds.",
                    problem: "Describe the problem addressed.",
                    modules: [{ name: "Core Module", detail: "Module responsibility." }],
                    features: ["Add your key project features here."],
                    tools: ["Python", "React"],
                    contribution: "Describe your contribution accurately.",
                    testingEvidence: "List tests or checks.",
                    operatingModel: "Local / Deployed operating model.",
                    outcome: "Summarize the project outcome.",
                    limitation: "Note scope or limitations transparently.",
                  };
                  updateState((p) => ({
                    ...p,
                    projects: { ...p.projects, items: [...p.projects.items, newProj] },
                  }));
                }}
              >
                <Plus size={13} /> Add Project
              </button>
            </div>

            {state.projects.items.map((proj, i) => (
              <div className="studio-card" key={proj.id}>
                <input
                  value={proj.title}
                  placeholder="Project Title"
                  onChange={(e) =>
                    updateState((p) => {
                      const items = [...p.projects.items];
                      items[i] = { ...items[i], title: e.target.value };
                      return { ...p, projects: { ...p.projects, items } };
                    })
                  }
                />
                <input
                  value={proj.subtitle}
                  placeholder="Subtitle"
                  onChange={(e) =>
                    updateState((p) => {
                      const items = [...p.projects.items];
                      items[i] = { ...items[i], subtitle: e.target.value };
                      return { ...p, projects: { ...p.projects, items } };
                    })
                  }
                />
                <div className="studio-grid-2">
                  <input
                    value={proj.badge}
                    placeholder="Status Badge"
                    onChange={(e) =>
                      updateState((p) => {
                        const items = [...p.projects.items];
                        items[i] = { ...items[i], badge: e.target.value };
                        return { ...p, projects: { ...p.projects, items } };
                      })
                    }
                  />
                  <select
                    value={proj.badgeTone}
                    onChange={(e) =>
                      updateState((p) => {
                        const items = [...p.projects.items];
                        items[i] = {
                          ...items[i],
                          badgeTone: e.target.value as ProjectStatusTone,
                        };
                        return { ...p, projects: { ...p.projects, items } };
                      })
                    }
                  >
                    <option value="simulation">Amber (Simulation)</option>
                    <option value="indicator">Blue (Indicator)</option>
                    <option value="lab">Green (Local Lab)</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={proj.summary}
                  placeholder="Summary"
                  onChange={(e) =>
                    updateState((p) => {
                      const items = [...p.projects.items];
                      items[i] = { ...items[i], summary: e.target.value };
                      return { ...p, projects: { ...p.projects, items } };
                    })
                  }
                />
                <input
                  value={proj.tools.join(", ")}
                  placeholder="Tools (comma-separated)"
                  onChange={(e) =>
                    updateState((p) => {
                      const items = [...p.projects.items];
                      items[i] = {
                        ...items[i],
                        tools: e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      };
                      return { ...p, projects: { ...p.projects, items } };
                    })
                  }
                />
                <input
                  value={proj.repoUrl}
                  placeholder="GitHub Repo URL"
                  onChange={(e) =>
                    updateState((p) => {
                      const items = [...p.projects.items];
                      items[i] = { ...items[i], repoUrl: e.target.value };
                      return { ...p, projects: { ...p.projects, items } };
                    })
                  }
                />
                <input
                  value={proj.liveUrl || ""}
                  placeholder="Live URL (optional)"
                  onChange={(e) =>
                    updateState((p) => {
                      const items = [...p.projects.items];
                      items[i] = { ...items[i], liveUrl: e.target.value || undefined };
                      return { ...p, projects: { ...p.projects, items } };
                    })
                  }
                />
                <button
                  type="button"
                  className="studio-del-btn"
                  onClick={() =>
                    updateState((p) => ({
                      ...p,
                      projects: {
                        ...p.projects,
                        items: p.projects.items.filter((_, idx) => idx !== i),
                      },
                    }))
                  }
                >
                  <Trash2 size={13} /> Remove Project
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "labs" && (
          <div className="studio-group">
            <label className="studio-field">
              <span>Section Heading</span>
              <input
                value={state.labs.heading}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    labs: { ...p.labs, heading: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Ledger Title</span>
              <input
                value={state.labs.ledgerTitle}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    labs: { ...p.labs, ledgerTitle: e.target.value },
                  }))
                }
              />
            </label>
            <div className="studio-list-head">
              <h3>Observations</h3>
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() =>
                  updateState((p) => ({
                    ...p,
                    labs: {
                      ...p.labs,
                      observations: [
                        ...p.labs.observations,
                        {
                          status: "Preserved",
                          tone: "info",
                          activity: "New Lab Observation",
                          detail: "Describe what was observed accurately.",
                        },
                      ],
                    },
                  }))
                }
              >
                <Plus size={13} /> Add
              </button>
            </div>
            {state.labs.observations.map((obs, i) => (
              <div className="studio-card" key={i}>
                <div className="studio-grid-2">
                  <select
                    value={obs.status}
                    onChange={(e) =>
                      updateState((p) => {
                        const observations = [...p.labs.observations];
                        const status = e.target.value as LabObservation["status"];
                        const toneMap: Record<LabObservation["status"], LabObservation["tone"]> = {
                          Preserved: "info",
                          Provisional: "warn",
                          "Not Demonstrated": "muted",
                          Implemented: "ok",
                        };
                        observations[i] = { ...observations[i], status, tone: toneMap[status] };
                        return { ...p, labs: { ...p.labs, observations } };
                      })
                    }
                  >
                    <option value="Preserved">Preserved</option>
                    <option value="Provisional">Provisional</option>
                    <option value="Not Demonstrated">Not Demonstrated</option>
                    <option value="Implemented">Implemented</option>
                  </select>
                  <button
                    type="button"
                    className="studio-del-btn"
                    onClick={() =>
                      updateState((p) => ({
                        ...p,
                        labs: {
                          ...p.labs,
                          observations: p.labs.observations.filter((_, idx) => idx !== i),
                        },
                      }))
                    }
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                </div>
                <input
                  value={obs.activity}
                  onChange={(e) =>
                    updateState((p) => {
                      const observations = [...p.labs.observations];
                      observations[i] = { ...observations[i], activity: e.target.value };
                      return { ...p, labs: { ...p.labs, observations } };
                    })
                  }
                />
                <textarea
                  rows={2}
                  value={obs.detail}
                  onChange={(e) =>
                    updateState((p) => {
                      const observations = [...p.labs.observations];
                      observations[i] = { ...observations[i], detail: e.target.value };
                      return { ...p, labs: { ...p.labs, observations } };
                    })
                  }
                />
              </div>
            ))}
            <label className="studio-field">
              <span>Practical Learning Areas (one per line)</span>
              <textarea
                rows={5}
                value={state.labs.learningAreas.join("\n")}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    labs: {
                      ...p.labs,
                      learningAreas: e.target.value.split("\n").filter((x) => x.trim() !== ""),
                    },
                  }))
                }
              />
            </label>
          </div>
        )}

        {activeTab === "credentials" && (
          <div className="studio-group">
            <label className="studio-field">
              <span>Proposed Research Direction</span>
              <textarea
                rows={3}
                value={state.credentials.researchDirection}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    credentials: {
                      ...p.credentials,
                      researchDirection: e.target.value,
                    },
                  }))
                }
              />
            </label>

            <div className="studio-list-head">
              <h3>Certifications</h3>
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() =>
                  updateState((p) => ({
                    ...p,
                    credentials: {
                      ...p.credentials,
                      certifications: [
                        ...p.credentials.certifications,
                        {
                          name: "New Credential",
                          issuer: "Fortinet Training Institute",
                          category: "Cybersecurity Certification",
                          group: "Certification",
                          dateLabel: "Date TBD",
                        },
                      ],
                    },
                  }))
                }
              >
                <Plus size={13} /> Add
              </button>
            </div>
            {state.credentials.certifications.map((cert, i) => (
              <div className="studio-card" key={i}>
                <div className="studio-grid-2">
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) =>
                      updateState((p) => {
                        const certifications = [...p.credentials.certifications];
                        certifications[i] = {
                          ...certifications[i],
                          issuer: e.target.value,
                        };
                        return { ...p, credentials: { ...p.credentials, certifications } };
                      })
                    }
                  />
                  <button
                    type="button"
                    className="studio-del-btn"
                    onClick={() =>
                      updateState((p) => ({
                        ...p,
                        credentials: {
                          ...p.credentials,
                          certifications: p.credentials.certifications.filter((_, idx) => idx !== i),
                        },
                      }))
                    }
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                </div>
                <input
                  value={cert.name}
                  onChange={(e) =>
                    updateState((p) => {
                      const certifications = [...p.credentials.certifications];
                      certifications[i] = { ...certifications[i], name: e.target.value };
                      return { ...p, credentials: { ...p.credentials, certifications } };
                    })
                  }
                />
              </div>
            ))}

            <h3>Extracurricular Club</h3>
            <label className="studio-field">
              <span>Club Name</span>
              <input
                value={state.credentials.clubTitle}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    credentials: { ...p.credentials, clubTitle: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Role &amp; Duration</span>
              <input
                value={state.credentials.clubRole}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    credentials: { ...p.credentials, clubRole: e.target.value },
                  }))
                }
              />
            </label>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="studio-group">
            <label className="studio-field">
              <span>Footer Heading</span>
              <textarea
                rows={2}
                value={state.contact.heading}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    contact: { ...p.contact, heading: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Email</span>
              <input
                type="email"
                value={state.profile.email}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, email: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>GitHub URL</span>
              <input
                value={state.profile.github}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, github: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>LinkedIn URL</span>
              <input
                value={state.profile.linkedin}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    profile: { ...p.profile, linkedin: e.target.value },
                  }))
                }
              />
            </label>
            <label className="studio-field">
              <span>Copyright Line</span>
              <input
                value={state.contact.copyright}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    contact: { ...p.contact, copyright: e.target.value },
                  }))
                }
              />
            </label>
          </div>
        )}
      </div>

      <div className="studio-foot">
        <button
          type="button"
          className="studio-btn"
          onClick={() => {
            resetSection(activeTab);
            flashNotice(`Reset ${activeTab} to default`);
          }}
        >
          <RotateCcw size={13} /> Reset Tab
        </button>
        <button
          type="button"
          className="studio-btn studio-btn--danger"
          onClick={() => {
            resetAll();
            flashNotice("All defaults restored");
          }}
        >
          Reset All
        </button>
      </div>
    </aside>,
    document.body
  );
};

export default PortfolioEditor;
