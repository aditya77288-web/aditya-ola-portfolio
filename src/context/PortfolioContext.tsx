import { createContext, useContext, useEffect, type ReactNode } from "react";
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
    lead: "Three featured cybersecurity applications covering SOC operations, suspicious-URL analysis, and web-application security assessment — each backed by documentation, tests, and source code.",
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
    lead: "All eight documented certificates and recognitions cleanly separated by category — formal cybersecurity certifications, Forage virtual job simulations, technical training, and university recognition.",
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


const PortfolioContext = createContext<{ state: PortfolioState } | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const state = DEFAULT_PORTFOLIO_STATE;

  useEffect(() => {
    const root = document.documentElement;
    const applyVars = () => {
      const light = root.dataset.theme === "light";
      const s = state.style;
      root.style.setProperty("--accent-electric", light ? s.accentLight : s.accentDark);
      root.style.setProperty("--accent-cyan", light ? s.secondaryLight : s.secondaryDark);
      root.style.setProperty(
        "--glass-blur",
        `blur(${s.glassBlur}px) saturate(118%) brightness(${light ? 1.01 : 1.02})`
      );
      root.style.setProperty("--custom-glass-alpha", String(s.glassOpacity));
      root.style.setProperty("--custom-font-scale", String(s.fontScale));
      root.style.fontSize = `${Math.round(16 * s.fontScale * 10) / 10}px`;
      root.dataset.aurora = s.showAurora ? "on" : "off";
      root.dataset.jump3d = s.enable3DJump ? "on" : "off";
    };

    applyVars();
    const observer = new MutationObserver(applyVars);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <PortfolioContext.Provider value={{ state }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return context;
}
