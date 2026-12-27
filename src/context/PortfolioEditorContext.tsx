import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CERTIFICATIONS,
  CHECKLIST_PRINCIPLES,
  LAB_OBSERVATIONS,
  PRACTICAL_LEARNING_AREAS,
  PROFILE,
  PROJECTS,
  PROPOSED_RESEARCH_DIRECTION,
  RESEARCH_INTERESTS,
  SKILL_GROUPS,
  TECHNICAL_INTERESTS,
  TIMELINE,
  type CertificationItem,
  type LabObservation,
  type ProjectItem,
  type SkillGroup,
  type TimelineEntry,
} from "../data/portfolioData";

export type EditorTab =
  | "theme"
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "labs"
  | "credentials"
  | "contact";

export interface RolePair {
  top: string;
  bottom: string;
}

export interface StyleSettings {
  accentDark: string;
  accentLight: string;
  secondaryDark: string;
  secondaryLight: string;
  glassBlur: number;
  glassOpacity: number;
  fontScale: number;
  globeScale: number;
  showGlobe: boolean;
  showAurora: boolean;
  enable3DJump: boolean;
}

export interface SectionVisibility {
  hero: boolean;
  about: boolean;
  skills: boolean;
  projects: boolean;
  labs: boolean;
  credentials: boolean;
  contact: boolean;
}

export interface PortfolioState {
  style: StyleSettings;
  visibility: SectionVisibility;
  hero: {
    greeting: string;
    firstName: string;
    lastName: string;
    initials: string;
    roleKicker: string;
    rolePairs: RolePair[];
    summaryBtnLabel: string;
  };
  profile: {
    name: string;
    tagline: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    institution: string;
    focusWindow: string;
    cgpa: string;
    aboutHeading: string;
    summary: string;
    transparencyNote: string;
  };
  timeline: TimelineEntry[];
  skills: {
    heading: string;
    lead: string;
    groups: SkillGroup[];
    interests: string[];
  };
  projects: {
    heading: string;
    lead: string;
    items: ProjectItem[];
  };
  labs: {
    heading: string;
    lead: string;
    ledgerTitle: string;
    ledgerSubtitle: string;
    observations: LabObservation[];
    learningAreas: string[];
  };
  credentials: {
    heading: string;
    lead: string;
    researchDirection: string;
    researchInterests: string[];
    certifications: CertificationItem[];
    clubTitle: string;
    clubRole: string;
    clubBullets: string[];
    clubNote: string;
    checklist: string[];
  };
  contact: {
    heading: string;
    signoffMeta: string;
    copyright: string;
  };
}

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  style: {
    accentDark: "#b8c0cc",
    accentLight: "#0d3b61",
    secondaryDark: "#dce2ea",
    secondaryLight: "#0b4f56",
    glassBlur: 10,
    glassOpacity: 0.88,
    fontScale: 1,
    globeScale: 1,
    showGlobe: true,
    showAurora: true,
    enable3DJump: true,
  },
  visibility: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    labs: true,
    credentials: true,
    contact: true,
  },
  hero: {
    greeting: "Hello! I'm",
    firstName: PROFILE.firstName,
    lastName: PROFILE.lastName,
    initials: PROFILE.initials,
    roleKicker: "Cybersecurity Graduate",
    rolePairs: [
      { top: "SOC ANALYST", bottom: "SIM + WAZUH PATH" },
      { top: "APPLICATION", bottom: "SECURITY" },
      { top: "SECURITY", bottom: "ENGINEERING" },
    ],
    summaryBtnLabel: "SUMMARY",
  },
  profile: {
    name: PROFILE.name,
    tagline: PROFILE.tagline,
    location: PROFILE.location,
    email: PROFILE.email,
    github: PROFILE.github,
    linkedin: PROFILE.linkedin,
    institution: "Chandigarh University",
    focusWindow: "2022–2026",
    cgpa: "6.67 / 10",
    aboutHeading: "Security engineering built on clear evidence.",
    summary: PROFILE.summary,
    transparencyNote: PROFILE.transparencyNote,
  },
  timeline: structuredClone(TIMELINE),
  skills: {
    heading: "Technical Skills & Competencies",
    lead: "Organized across nine cybersecurity and engineering disciplines — explore the constellation or scan each discipline cleanly below.",
    groups: structuredClone(SKILL_GROUPS),
    interests: [...TECHNICAL_INTERESTS],
  },
  projects: {
    heading: "Three Featured Security Projects",
    lead: "Three completed cybersecurity applications covering SOC operations, suspicious-URL analysis, and web-application security assessment — each backed by documentation, tests, and source code.",
    items: structuredClone(PROJECTS),
  },
  labs: {
    heading: "Practical Learning & Evidence Discipline",
    lead: "TryHackMe hands-on rooms (kept separate from formal certifications) alongside preserved assessment evidence and remediation notes from SentinelX / OWASP Juice Shop.",
    ledgerTitle: "SentinelX / OWASP Juice Shop Evidence Record",
    ledgerSubtitle: "Loopback-first local workspace · SHA-256 preserved",
    observations: structuredClone(LAB_OBSERVATIONS),
    learningAreas: [...PRACTICAL_LEARNING_AREAS],
  },
  credentials: {
    heading: "Certifications, Simulations & Recognition",
    lead: "All seven documented certificates and recognitions cleanly separated by category — formal cybersecurity certifications, Forage virtual job simulations, technical training, and university recognition.",
    researchDirection: PROPOSED_RESEARCH_DIRECTION,
    researchInterests: [...RESEARCH_INTERESTS],
    certifications: structuredClone(CERTIFICATIONS),
    clubTitle: "C Square Club",
    clubRole: "Two Years of Volunteering · CSE Dept.",
    clubBullets: [
      "Certificate of Appreciation awarded by C Square Club & Dept. of CSE, Chandigarh University.",
      "Two years of volunteer contribution and dedicated service.",
      "Reference: CU/CSE2/CS/2026/GG/COP/0128.",
    ],
    clubNote: "Displayed under Awards & Recognition — separate from technical certifications.",
    checklist: [...CHECKLIST_PRINCIPLES],
  },
  contact: {
    heading: "Open to cybersecurity roles, academic review, and technical collaborations.",
    signoffMeta: "B.Tech CS & IT · Chandigarh University · 2022–2026",
    copyright: `© 2026 ${PROFILE.name}`,
  },
};

const STORAGE_KEY = "aditya-portfolio-studio-v6";

function loadSavedState(): PortfolioState {
  if (typeof window === "undefined") return structuredClone(DEFAULT_PORTFOLIO_STATE);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PORTFOLIO_STATE);
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    return {
      ...structuredClone(DEFAULT_PORTFOLIO_STATE),
      ...parsed,
      style: { ...DEFAULT_PORTFOLIO_STATE.style, ...(parsed.style || {}) },
      visibility: {
        ...DEFAULT_PORTFOLIO_STATE.visibility,
        ...(parsed.visibility || {}),
      },
      hero: { ...DEFAULT_PORTFOLIO_STATE.hero, ...(parsed.hero || {}) },
      profile: { ...DEFAULT_PORTFOLIO_STATE.profile, ...(parsed.profile || {}) },
      skills: { ...DEFAULT_PORTFOLIO_STATE.skills, ...(parsed.skills || {}) },
      projects: { ...DEFAULT_PORTFOLIO_STATE.projects, ...(parsed.projects || {}) },
      labs: { ...DEFAULT_PORTFOLIO_STATE.labs, ...(parsed.labs || {}) },
      credentials: {
        ...DEFAULT_PORTFOLIO_STATE.credentials,
        ...(parsed.credentials || {}),
      },
      contact: { ...DEFAULT_PORTFOLIO_STATE.contact, ...(parsed.contact || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_PORTFOLIO_STATE);
  }
}

interface EditorContextValue {
  state: PortfolioState;
  editMode: boolean;
  activeTab: EditorTab;
  setEditMode: (open: boolean) => void;
  openEditorTab: (tab: EditorTab) => void;
  setActiveTab: (tab: EditorTab) => void;
  updateState: (updater: (prev: PortfolioState) => PortfolioState) => void;
  resetSection: (section: EditorTab) => void;
  resetAll: () => void;
  exportJson: () => void;
  importJson: (jsonText: string) => boolean;
}

const PortfolioEditorContext = createContext<EditorContextValue | null>(null);

export function PortfolioEditorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PortfolioState>(loadSavedState);
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState<EditorTab>("theme");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    const applyVars = () => {
      const light = root.dataset.theme === "light";
      const s = state.style;
      root.style.setProperty(
        "--accent-electric",
        light ? s.accentLight : s.accentDark
      );
      root.style.setProperty(
        "--accent-cyan",
        light ? s.secondaryLight : s.secondaryDark
      );
      root.style.setProperty(
        "--glass-blur",
        `blur(${s.glassBlur}px) saturate(${light ? 118 : 118}%) brightness(${
          light ? 1.01 : 1.02
        })`
      );
      root.style.setProperty("--custom-glass-alpha", String(s.glassOpacity));
      root.style.setProperty("--custom-font-scale", String(s.fontScale));
      root.style.fontSize = `${Math.round(16 * s.fontScale * 10) / 10}px`;
      root.dataset.aurora = s.showAurora ? "on" : "off";
      root.dataset.jump3d = s.enable3DJump ? "on" : "off";
    };

    applyVars();
    const obs = new MutationObserver(applyVars);
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, [state.style]);

  useEffect(() => {
    document.body.classList.toggle("edit-mode-active", editMode);
    return () => document.body.classList.remove("edit-mode-active");
  }, [editMode]);

  const updateState = useCallback(
    (updater: (prev: PortfolioState) => PortfolioState) => {
      setState((prev) => updater(prev));
    },
    []
  );

  const openEditorTab = useCallback((tab: EditorTab) => {
    setActiveTab(tab);
    setEditMode(true);
  }, []);

  const resetSection = useCallback((section: EditorTab) => {
    const fresh = structuredClone(DEFAULT_PORTFOLIO_STATE);
    setState((prev) => {
      if (section === "theme") {
        return { ...prev, style: fresh.style, visibility: fresh.visibility };
      }
      if (section === "about") {
        return { ...prev, profile: fresh.profile, timeline: fresh.timeline };
      }
      return { ...prev, [section]: fresh[section] };
    });
  }, []);

  const resetAll = useCallback(() => {
    const fresh = structuredClone(DEFAULT_PORTFOLIO_STATE);
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aditya-ola-portfolio-config.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importJson = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<PortfolioState>;
      setState((prev) => ({
        ...prev,
        ...parsed,
        style: { ...prev.style, ...(parsed.style || {}) },
        visibility: { ...prev.visibility, ...(parsed.visibility || {}) },
        hero: { ...prev.hero, ...(parsed.hero || {}) },
        profile: { ...prev.profile, ...(parsed.profile || {}) },
        skills: { ...prev.skills, ...(parsed.skills || {}) },
        projects: { ...prev.projects, ...(parsed.projects || {}) },
        labs: { ...prev.labs, ...(parsed.labs || {}) },
        credentials: { ...prev.credentials, ...(parsed.credentials || {}) },
        contact: { ...prev.contact, ...(parsed.contact || {}) },
      }));
      return true;
    } catch {
      return false;
    }
  }, []);

  const value = useMemo<EditorContextValue>(
    () => ({
      state,
      editMode,
      activeTab,
      setEditMode,
      openEditorTab,
      setActiveTab,
      updateState,
      resetSection,
      resetAll,
      exportJson,
      importJson,
    }),
    [
      state,
      editMode,
      activeTab,
      openEditorTab,
      updateState,
      resetSection,
      resetAll,
      exportJson,
      importJson,
    ]
  );

  return (
    <PortfolioEditorContext.Provider value={value}>
      {children}
    </PortfolioEditorContext.Provider>
  );
}

export function usePortfolioEditor() {
  const ctx = useContext(PortfolioEditorContext);
  if (!ctx) {
    throw new Error("usePortfolioEditor must be used inside PortfolioEditorProvider");
  }
  return ctx;
}
