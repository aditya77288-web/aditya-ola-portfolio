export const PROFILE = {
  name: "Aditya Ola",
  firstName: "ADITYA",
  lastName: "OLA",
  initials: "AO",
  tagline: "Cybersecurity Graduate | SOC Operations | Application Security",
  homepageHeadline: "Cybersecurity Graduate | SOC Operations | Application Security",
  homepageLead:
    "Computer Science graduate focused on cybersecurity, security operations, threat detection, web application security, and defensive engineering.",
  purpose:
    "A consolidated record of practical engineering work and cybersecurity learning, organised for junior security applications, SOC roles, and UK MSc Cyber Security review (September 2027 intake).",
  roles: ["SOC OPERATIONS", "APP SECURITY", "THREAT DETECTION"],
  location: "Chirawa, Rajasthan, India",
  email: "adichoudhary18@gmail.com",
  github: "https://github.com/aditya77288-web",
  githubLabel: "github.com/aditya77288-web",
  linkedin: "https://www.linkedin.com/in/aditya-kumar-0b70b2446",
  linkedinLabel: "linkedin.com/in/aditya-kumar-0b70b2446",
  cvUrl: "/cv/Aditya_Ola_Cybersecurity_CV.pdf",
  ielts: "Overall Band 7.0",
  academicObjective:
    "Planning to pursue MSc Cyber Security in the United Kingdom — September 2027 intake.",
  summary:
    "I am a 2026 Computer Science and IT graduate from Chandigarh University, interested in developing a deeper understanding of cybersecurity and its practical applications. My technical interests span security operations, threat detection, network security, web application security, vulnerability assessment, incident response and security automation.",
  paragraphs: [
    "My independent project work is centred on building and documenting practical security-oriented applications. CyberGuard SOC Lab brings together analyst workflows for security events, detection logic and incident management. Fraud Link Detector applies layered URL analysis, domain reconnaissance and defensive network controls to suspicious-link investigation. SentinelX organises application-security assessments through structured findings, evidence integrity, remediation tracking and reporting.",
    "I use modern AI-assisted engineering resources alongside conventional development technologies. Large Language Model assistants and AI development environments support research, planning, code analysis, debugging and refinement, while implementation decisions, integration work and verification remain part of the engineering process.",
    "I am motivated by the challenge of understanding how systems fail, how security controls can reduce risk, and how software can be designed to make security workflows more reliable and explainable.",
  ],
  transparencyNote:
    "Every project is described strictly by its implemented functionality, operating model, and documented test or demonstration evidence. AI-assisted development tools (ChatGPT, Claude, Google AI Studio) support the engineering workflow rather than being represented as embedded runtime AI features.",
  aiWorkflow: {
    title: "AI-Assisted Engineering Workflow",
    text: "My development workflow uses Large Language Model (LLM) assistants and AI development resources — including ChatGPT, Claude and Google AI Studio — alongside established programming languages, frameworks, APIs, code editors, version control and cybersecurity tools. These resources support technical research, solution exploration, architecture planning, code explanation, debugging, feature refinement and documentation, while implementation decisions, integration work and verification remain part of the engineering process.",
  },
};

export const AT_A_GLANCE = [
  { label: "Profile", value: "B.Tech, Computer Science & IT", detail: "Chandigarh University · 2022–2026 · CGPA 6.67/10" },
  { label: "English & Goal", value: "IELTS Overall Band 7.0", detail: "Planning UK MSc Cyber Security (Sept 2027)" },
  { label: "Credentials", value: "7 Documented Records", detail: "3 certs · 2 sims · 1 training · 1 award" },
  { label: "Live Demos", value: "2 Public Deployments", detail: "CyberGuard SOC & Fraud Link Detector" },
];

export const PORTFOLIO_HIGHLIGHTS = [
  "Three completed cybersecurity projects with source repositories and detailed technical documentation.",
  "Two deployed applications: CyberGuard SOC Lab and Fraud Link Detector.",
  "Seven supporting certificates and recognition documents.",
  "Practical learning across SOC workflows, web security, Linux, threat intelligence and security tooling.",
  "A development workflow combining programming frameworks, APIs, security tools and AI-assisted engineering resources.",
];

export interface TimelineEntry {
  period: string;
  title: string;
  institution: string;
  detail: string;
  meta?: string;
  note?: string;
  kind: "education" | "language" | "extracurricular";
}

export const TIMELINE: TimelineEntry[] = [
  {
    period: "2022–2026",
    title: "Bachelor of Technology (B.Tech), Computer Science & IT",
    institution: "Chandigarh University",
    detail:
      "Core coursework in computer science, systems, networking, software development, and information security. Fresher preparing for entry-level cybersecurity and SOC Analyst L1 roles.",
    meta: "CGPA: 6.67 / 10",
    kind: "education",
  },
  {
    period: "English",
    title: "IELTS Academic — Overall Band 7.0",
    institution: "International English Language Testing System",
    detail:
      "Planning to pursue MSc Cyber Security in the United Kingdom — September 2027 intake.",
    meta: "Band 7.0",
    note: "Future academic objective — admission applications planned for the September 2027 intake.",
    kind: "language",
  },
  {
    period: "2 Years",
    title: "Certificate of Appreciation — Two Years of Volunteering",
    institution: "C Square Club & Dept. of CSE, Chandigarh University",
    detail:
      "Awarded in recognition of two years of volunteer contribution and dedicated service supporting club activities and college events.",
    meta: "Ref: CU/CSE2/CS/2026/GG/COP/0128",
    note: "Formal university recognition recorded under Awards & Recognition.",
    kind: "extracurricular",
  },
];

export const TECHNICAL_INTERESTS = [
  "Security Operations and Threat Detection",
  "Web Application Security and Secure Software Engineering",
  "Vulnerability Assessment and Remediation",
  "Network and Infrastructure Security",
  "Cloud Security and Security Automation",
  "Artificial Intelligence and Cybersecurity",
  "Digital Investigation and Incident Response",
];

export interface SkillGroup {
  id: "development" | "security" | "systems";
  label: string;
  shortLabel: string;
  description: string;
  angle: number;
  skills: {
    name: string;
    context: string;
    projects?: string[];
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "security",
    label: "Defensive & Offensive Security",
    shortLabel: "Security Tools",
    description: "SOC workflows, detection engineering, web-app assessment, and recon tools.",
    angle: -90,
    skills: [
      {
        name: "Sigma & MITRE ATT&CK",
        context: "Curated detection logic, local Boolean evaluation, and technique coverage mapping.",
        projects: ["CyberGuard SOC Lab"],
      },
      {
        name: "Wazuh",
        context: "SIEM concepts and optional read-only Live SOC Mode indexer integration path.",
        projects: ["CyberGuard SOC Lab"],
      },
      {
        name: "Burp Suite",
        context: "Web-request inspection, HTTP analysis, and vulnerability assessment workflows.",
        projects: ["SentinelX"],
      },
      {
        name: "OWASP ZAP & Juice Shop",
        context: "Authorized local assessment target and input-handling verification exercises.",
        projects: ["SentinelX"],
      },
      {
        name: "Wireshark & Nmap",
        context: "Packet capture, traffic inspection, reconnaissance, and service discovery.",
      },
    ],
  },
  {
    id: "development",
    label: "Programming & App Engineering",
    shortLabel: "Development",
    description: "Languages, frameworks, and APIs powering the three security applications.",
    angle: 30,
    skills: [
      {
        name: "TypeScript & JavaScript",
        context: "React 19 frontends, deterministic analysis engines, and Express ES modules.",
        projects: ["CyberGuard SOC Lab", "Fraud Link Detector", "SentinelX"],
      },
      {
        name: "React 19 & Tailwind CSS",
        context: "Responsive analyst dashboards, interactive workflows, and Vite builds.",
        projects: ["CyberGuard SOC Lab", "Fraud Link Detector"],
      },
      {
        name: "Node.js & Express",
        context: "Express 4/5 APIs, DNS/RDAP reconnaissance, SSRF-safe redirects, and PDFKit reports.",
        projects: ["Fraud Link Detector", "SentinelX"],
      },
      {
        name: "Python",
        context: "Scripting and separate parameterised SQL vs unsafe concatenation demonstration.",
        projects: ["SentinelX"],
      },
      {
        name: "SQL & SQLite",
        context: "Persistent local storage via node:sqlite with prepared statements.",
        projects: ["SentinelX"],
      },
    ],
  },
  {
    id: "systems",
    label: "Systems, Networking & DevOps",
    shortLabel: "Systems & Dev",
    description: "Operating environments, version control, CI testing, and AI-assisted workflow.",
    angle: 150,
    skills: [
      {
        name: "Linux & Kali Linux",
        context: "Permissions, processes, services, log inspection, and shell scripting.",
      },
      {
        name: "Windows Security",
        context: "Operating-system fundamentals, logs, and PowerShell basics.",
      },
      {
        name: "Git, GitHub & Actions",
        context: "Version control, CI automated test suites, TypeScript & build checks.",
        projects: ["CyberGuard SOC Lab", "Fraud Link Detector", "SentinelX"],
      },
      {
        name: "Docker & Playwright",
        context: "Isolated local lab hosting plus Playwright & axe-core browser checks.",
        projects: ["SentinelX"],
      },
      {
        name: "AI Engineering Tools",
        context: "ChatGPT, Claude & Google AI Studio supporting research, debugging and refinement.",
        projects: ["CyberGuard SOC Lab", "Fraud Link Detector", "SentinelX"],
      },
    ],
  },
];

export interface SkillDiscipline {
  number: string;
  title: string;
  mode: "tags" | "list";
  items: string[];
  note?: string;
}

export const NINE_SKILL_DISCIPLINES: SkillDiscipline[] = [
  {
    number: "01",
    title: "Programming & Scripting",
    mode: "tags",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Java",
      "C",
      "C++",
      "Bash",
      "PowerShell fundamentals",
    ],
  },
  {
    number: "02",
    title: "Software & Application Development",
    mode: "tags",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "REST API integration",
      "HTML",
      "CSS",
      "SQLite",
      "Git",
      "GitHub",
      "Docker",
      "Vite",
      "Tailwind CSS",
      "VS Code",
    ],
  },
  {
    number: "03",
    title: "Networking Fundamentals",
    mode: "list",
    items: [
      "TCP/IP and OSI reference models",
      "DNS, DHCP, HTTP and HTTPS",
      "TCP and UDP communication",
      "IP addressing, subnetting, routing & switching",
      "Ports, firewalls, VPNs & network-security concepts",
      "Packet capture and traffic analysis",
    ],
  },
  {
    number: "04",
    title: "Operating Systems & CLI Environments",
    mode: "list",
    items: [
      "Linux fundamentals and Kali Linux environment",
      "Windows OS and security fundamentals",
      "Linux file permissions, users, processes & services",
      "System and security log inspection",
      "Command-line workflows and basic shell scripting",
    ],
  },
  {
    number: "05",
    title: "Core Cybersecurity Concepts",
    mode: "list",
    items: [
      "Confidentiality, Integrity & Availability (CIA triad)",
      "Authentication, authorisation & IAM",
      "Encryption and hashing fundamentals",
      "Threat modelling, risk assessment & vuln management",
      "Security policies, incident response & awareness",
    ],
  },
  {
    number: "06",
    title: "Offensive & Web Application Security",
    mode: "list",
    items: [
      "Reconnaissance and service discovery",
      "OWASP Top 10 concepts",
      "SQL injection and cross-site scripting (XSS) concepts",
      "Authentication and access-control testing",
      "Web-request inspection & vulnerability analysis",
      "Security findings, remediation & retesting",
    ],
    note: "Tools: Burp Suite, OWASP ZAP, OWASP Juice Shop, Nmap",
  },
  {
    number: "07",
    title: "Defensive Security & SOC Operations",
    mode: "list",
    items: [
      "SIEM fundamentals and security-event analysis",
      "Alert triage, investigation & incident documentation",
      "Threat-intelligence & indicator analysis",
      "Sigma-style detection logic & rule evaluation",
      "MITRE ATT&CK technique mapping",
      "Incident lifecycle, response planning & reporting",
    ],
    note: "Tools: Wazuh integration concepts, Wireshark, Sigma, MITRE ATT&CK",
  },
  {
    number: "08",
    title: "Modern & Emerging Security Areas",
    mode: "tags",
    items: [
      "Cloud security",
      "Container security",
      "Docker",
      "DevSecOps",
      "API security",
      "Zero Trust architecture",
      "AI-assisted security analysis",
      "LLM security",
      "ML threat detection",
    ],
  },
  {
    number: "09",
    title: "Research & Professional Competencies",
    mode: "tags",
    items: [
      "Critical thinking",
      "Analytical problem-solving",
      "Technical research",
      "Security documentation",
      "Evidence-based reporting",
      "Ethical decision-making",
      "Independent learning",
      "Clear technical communication",
    ],
  },
];

export type ProjectStatusTone = "simulation" | "indicator" | "lab";

export interface ProjectModule {
  name: string;
  detail: string;
}

export interface ProjectMediaItem {
  src: string;
  caption: string;
  kind: "gif" | "image";
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeTone: ProjectStatusTone;
  schematicType: "soc" | "url" | "webapp";
  repoUrl: string;
  liveUrl?: string;
  demoGif?: string;
  media?: ProjectMediaItem[];
  summary: string;
  problem: string;
  modules: ProjectModule[];
  features: string[];
  tools: string[];
  contribution: string;
  testingEvidence: string;
  operatingModel: string;
  outcome: string;
  limitation: string;
  dateNote?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "cyberguard",
    number: "01",
    title: "CyberGuard SOC Lab",
    subtitle: "SOC Workflows, Threat Detection & Incident Management",
    badge: "Completed · 134 Tests · Sim + Live Path",
    badgeTone: "simulation",
    schematicType: "soc",
    repoUrl: "https://github.com/aditya77288-web/cyberguard-soc-lab-portfolio",
    liveUrl: "https://cyberguard-soc-lab-portfolio.vercel.app",
    demoGif: "/projects/cyberguard-demo.gif",
    media: [
      { src: "/projects/cyberguard-demo.gif", caption: "Live Testing Walkthrough (Animated GIF)", kind: "gif" },
      { src: "/projects/cyberguard-01-dashboard.jpg", caption: "SOC Operations Floor & Overview Dashboard", kind: "image" },
      { src: "/projects/cyberguard-02-alerts.jpg", caption: "Security Alerts Queue & Triage Workflow", kind: "image" },
      { src: "/projects/cyberguard-03-sigma.jpg", caption: "Sigma-Style Detection Rules & Local Evaluation", kind: "image" },
      { src: "/projects/cyberguard-04-mitre.jpg", caption: "MITRE ATT&CK Technique Matrix & Coverage", kind: "image" },
    ],
    summary:
      "An interactive Security Operations Center platform organising blue-team workflows across ten integrated modules for event exploration, alert triage, detection engineering, threat intelligence, ATT&CK mapping, incident casework and reporting.",
    problem:
      "SOC workflows span multiple connected activities — moving from an alert to supporting events, detection logic, adversary techniques, investigation notes and response decisions. CyberGuard brings these stages into one structured interface.",
    modules: [
      { name: "SOC Overview Dashboard", detail: "Operational metrics, severity summaries, event trends & source-health view" },
      { name: "Security Alerts & Triage", detail: "Searchable alert queue, status transitions, assignment & case escalation" },
      { name: "Event Explorer", detail: "Multi-source event search, filters, inspection & CSV export" },
      { name: "Threat Intelligence", detail: "IOC catalogue, risk scoring, confidence separation & correlation" },
      { name: "Sigma Detection Rules", detail: "Curated rules and deterministic local evaluation of supported conditions" },
      { name: "MITRE ATT&CK Mapping", detail: "Technique matrix, tactic mapping & detection-coverage view" },
      { name: "Incident Response", detail: "Incident records, notes, timelines, evidence & response playbooks" },
      { name: "Incident Reporting", detail: "Structured investigation reports & export-ready documentation" },
      { name: "Data Sources", detail: "Collector models, health indicators & controlled synthetic ingestion" },
      { name: "Settings & Simulation Controls", detail: "Preferences, storage management, backup/restore & simulation controls" },
    ],
    features: [
      "Ten connected modules with consistent analyst navigation and responsive SOC Workbench interface",
      "Alert lifecycle transitions, assignment, case notes & links across alerts, events, rules and ATT&CK techniques",
      "Deterministic local detection evaluator for a documented subset of Sigma-style field matching & Boolean logic",
      "IOC risk-scoring workflow separating risk score from analyst confidence with defanged indicator display",
      "Curated MITRE ATT&CK mapping & coverage view for the included technique subset",
      "Structured incident case management, audit timelines, evidence references & investigation-report generation",
      "Data backup, schema validation, scoped reset controls & CSV formula-injection safeguards",
    ],
    tools: ["React 19", "TypeScript", "Tailwind CSS", "Vite", "Bun", "LocalStorage", "GitHub Actions"],
    contribution:
      "Built ten connected application modules, analyst triage flows, deterministic Sigma-style evaluation, ATT&CK mapping, backup/schema validation and CSV formula-injection safeguards.",
    testingEvidence:
      "Latest documented test evidence: Repository README documents 134 automated tests across 12 test files (executed via tsx --test src/utils/*.test.ts src/server/*.test.ts using node:test), covering alert triage, Sigma logic, storage, Wazuh config validation, and Live SOC API security. Separate GitHub Actions CI runs automated tests, lint, and production build. A reproducible synthetic PowerShell walkthrough documents the simulated analyst workflow.",
    operatingModel:
      "Simulation Mode provides reproducible synthetic events, alerts and data sources. An optional Live SOC Mode integration path supports read-only access to a configured Wazuh Indexer through authenticated server-side endpoints when credentials are configured.",
    outcome:
      "Cohesive SOC workflow environment with ten integrated modules, reusable investigation records, rule-based detection demonstrations, incident documentation and a clear operating-mode model.",
    limitation:
      "Simulation Mode and Live SOC Mode are distinct operating modes; Live SOC Mode activates only when a Wazuh Indexer environment and server-side credentials are configured.",
  },
  {
    id: "fraud-link-detector",
    number: "02",
    title: "Fraud Link Detector",
    subtitle: "Suspicious URL Analysis, Domain Recon & Defensive Controls",
    badge: "Completed · PR: 361 Tests",
    badgeTone: "indicator",
    schematicType: "url",
    repoUrl: "https://github.com/aditya77288-web/fraud-link-detector",
    liveUrl: "https://fraud-link-detector-phi.vercel.app",
    demoGif: "/projects/fraud-demo.gif",
    media: [
      { src: "/projects/fraud-demo.gif", caption: "Live URL Analysis Walkthrough (Animated GIF)", kind: "gif" },
      { src: "/projects/fraud-01-dashboard.jpg", caption: "URL Inspector & Risk Overview Dashboard", kind: "image" },
      { src: "/projects/fraud-02-scan.jpg", caption: "Deterministic Heuristic Scan Results", kind: "image" },
      { src: "/projects/fraud-03-dns-rdap.jpg", caption: "DNS & RDAP Domain Reconnaissance", kind: "image" },
      { src: "/projects/fraud-04-redirect.jpg", caption: "SSRF-Safe Redirect Chain Inspector", kind: "image" },
    ],
    summary:
      "A full-stack cybersecurity application examining suspicious links through deterministic browser analysis, 0–100 risk scoring, DNS/RDAP reconnaissance, SSRF-safe redirect inspection, optional threat feeds and isolated visual previews.",
    problem:
      "Phishing links disguise destinations via lookalike domains, embedded authority credentials, URL shorteners, IDNs, long redirect chains and newly registered infrastructure. A safe tool must explain indicators while protecting its own server from arbitrary-URL requests.",
    modules: [
      { name: "Local URL Analysis", detail: "RFC-aware parsing and 11 deterministic structural heuristics" },
      { name: "Risk Scoring", detail: "0–100 clamped score with Low, Medium and High risk bands" },
      { name: "Scam-Awareness Findings", detail: "Plain-language explanations across seven warning categories" },
      { name: "Brand Impersonation", detail: "Typosquatting, character substitutions, Punycode & mixed-script lookalikes" },
      { name: "DNS Reconnaissance", detail: "A, AAAA and MX lookups with bounded timeouts" },
      { name: "RDAP Analysis", detail: "Domain registration age, registrar & creation-date information" },
      { name: "Redirect Inspection", detail: "HTTP Location-header inspection up to 5 hops with SSRF/IP pinning" },
      { name: "Threat Intelligence", detail: "Optional Google Safe Browsing v5, URLhaus & PhishTank adapters" },
      { name: "User Input Workflows", detail: "Clipboard inspection & supported Web Share Target integration" },
      { name: "Visual Preview", detail: "On-demand isolated cloud screenshot service with magic-byte checks" },
    ],
    features: [
      "Local heuristic analysis runs in the browser without requiring external API services",
      "11 deterministic URL indicators yielding a clamped 0–100 score with false-positive-reducing context",
      "Lookalike-domain detection covering typosquatting, substitutions, misleading subdomains & Punycode homographs",
      "Server-side DNS & RDAP requests using bounded timeouts and response-size limits",
      "Redirect inspection validates destinations pre-connection, blocks private/special IP ranges, pins validated IPs to sockets & caps at 5 hops",
      "Redacts sensitive URL components and enforces request-rate, stream-size & image-magic-byte checks",
      "Optional adapters for Google Safe Browsing v5, URLhaus & PhishTank/community feeds",
    ],
    tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express 4", "Vercel"],
    contribution:
      "Engineered browser-side heuristics, lookalike-domain checks, bounded DNS/RDAP lookups, SSRF & DNS-rebinding safeguards, sensitive URL redaction, threat-feed adapters and automated tests.",
    testingEvidence:
      "Latest documented test evidence: Final remediation PR documented 361/361 automated tests across 16 specifications plus 4 standalone defang tests (parsing, scoring, lookalike domains, DNS/RDAP, redirects, SSRF, screenshot validation, and API correlation). This historical PR count is distinct from latest main-branch GitHub Actions CI workflow status, which validates automated tests, TypeScript checks, and production build.",
    operatingModel:
      "Local URL analysis works without external API keys. External Safe Browsing lookups and cloud screenshots use server-side credentials when configured; unavailable or unconfigured providers are clearly communicated rather than treated as safe.",
    outcome:
      "Deployed full-stack URL-analysis application uniting deterministic heuristics, domain reconnaissance, threat-feed adapters and defensive network engineering with a verified automated test suite.",
    limitation:
      "When an external provider is unconfigured or unavailable, the app explicitly reports that state instead of asserting that a URL is safe.",
  },
  {
    id: "sentinelx",
    number: "03",
    title: "SentinelX",
    subtitle: "Web App Security Assessment, Evidence Integrity & Remediation",
    badge: "Completed · 75 Tests · Local",
    badgeTone: "lab",
    schematicType: "webapp",
    repoUrl: "https://github.com/aditya77288-web/web-application-security-lab",
    demoGif: "/projects/sentinelx-demo.gif",
    media: [
      { src: "/projects/sentinelx-demo.gif", caption: "Assessment & Evidence Walkthrough (Animated GIF)", kind: "gif" },
      { src: "/projects/sentinelx-01-dashboard.jpg", caption: "SentinelX Executive Dashboard", kind: "image" },
      { src: "/projects/sentinelx-02-evidence.jpg", caption: "Evidence Vault with SHA-256 Digest Checks", kind: "image" },
      { src: "/projects/sentinelx-03-retesting.jpg", caption: "Retesting Centre & Gated Verified Fixed Flow", kind: "image" },
      { src: "/projects/sentinelx-04-cvss.jpg", caption: "Server-Authoritative FIRST CVSS v3.1 Calculator", kind: "image" },
    ],
    summary:
      "A persistent local web-application security assessment and hardening workspace evolving an initial OWASP Juice Shop lab into a full lifecycle system connecting scope, OWASP/CWE findings, FIRST CVSS v3.1 scoring, SHA-256 Evidence Vault, gated retesting and PDF/HTML reporting.",
    problem:
      "Security assessments fragment when findings, screenshots, remediation notes and reports live separately. SentinelX links each assessment and finding to preserved evidence, controlled state transitions, retest outcomes and versioned reports.",
    modules: [
      { name: "Executive Dashboard", detail: "Assessment totals, finding status, severity distribution & activity" },
      { name: "Assessment Management", detail: "Scope, limitations, authorisation confirmation & assessment history" },
      { name: "Vulnerability Findings", detail: "OWASP Top 10 / CWE classification & controlled lifecycle management" },
      { name: "CVSS Calculator", detail: "Server-authoritative FIRST CVSS v3.1 base-score calculation" },
      { name: "Evidence Vault", detail: "Validated uploads, UUID storage, SHA-256 hashing & integrity checks" },
      { name: "Retesting Centre", detail: "Before/after evidence, controlled outcomes & Verified Fixed transition rules" },
      { name: "Reporting", detail: "Versioned A4 PDF and print-friendly HTML reports with safe preview" },
      { name: "Security Tools", detail: "CVSS calculator & Python SQL-injection-prevention comparison demo" },
    ],
    features: [
      "Layered local architecture separating UI, Express middleware/API routes, domain services & SQLite storage",
      "Assessment & vulnerability CRUD workflows with OWASP/CWE references and server-side CVSS v3.1 scoring",
      "Evidence Vault checks extension, MIME type & file signatures; stores UUID-named files outside public assets with SHA-256 digests",
      "Duplicate-evidence blocking, symlink refusal, bounded multipart uploads & safe download handling",
      "Controlled transitions: findings reach Verified Fixed only after qualifying successful retest with distinct after-test evidence",
      "Versioned A4 PDF & print-friendly HTML reports with safe escaping and sandboxed previews",
      "Prepared SQL statements, input validation, strict security headers, CSP, safe DOM rendering & structured errors",
    ],
    tools: ["Node.js 22+", "Express 4", "node:sqlite", "PDFKit", "Python sqlite3", "Playwright", "axe-core"],
    contribution:
      "Designed layered architecture, Evidence Vault integrity controls, gated retesting governance, server-authoritative CVSS v3.1 calculator, PDF/HTML report generator, and separate Python parameterised SQL comparison.",
    testingEvidence:
      "Latest documented test evidence: Repository README documents 75 automated tests across 20 suites (75 passed, 0 failed via node:test), alongside Playwright + axe-core browser checks across 17 application states (0 violations) and 15 genuine project captures. Automated checks are distinct from manual screen-reader verification, which has not yet been performed.",
    operatingModel:
      "Intentionally loopback-first, personal, single-user local workspace keeping assessment records and evidence inside a controlled environment rather than multi-user remote hosting.",
    outcome:
      "Integrated assessment-management workspace delivering persistent records, evidence-integrity controls, retesting governance, security tooling and versioned report generation.",
    limitation:
      "Original OWASP Juice Shop database-error observation is labelled provisional (not asserted as confirmed exploitable SQLi), and basic XSS checks are recorded as not demonstrated.",
  },
];

export const PROJECTS_TOGETHER_NARRATIVE =
  "My cybersecurity projects explore three complementary areas of security engineering. CyberGuard SOC Lab focuses on defensive security operations, event investigation and detection workflows. Fraud Link Detector addresses suspicious URL analysis, domain intelligence and safe server-side inspection. SentinelX demonstrates web application security assessment management, evidence integrity, remediation governance and reporting.";

export const EVIDENCE_MAP = [
  {
    competency: "SOC Operations & Defensive Analysis",
    evidence: "CyberGuard: event explorer, alert triage, Sigma-style evaluation, ATT&CK mapping & incident reporting",
  },
  {
    competency: "Threat Intelligence & URL Analysis",
    evidence: "Fraud Link Detector: deterministic URL heuristics, risk scoring, DNS/RDAP, provider adapters & redirect inspection",
  },
  {
    competency: "Web Application Security",
    evidence: "SentinelX: OWASP/CWE findings, CVSS v3.1 scoring, evidence vault, security controls & retesting",
  },
  {
    competency: "Software Engineering",
    evidence: "All projects: application architecture, API/service design, UI workflows, persistence & documentation",
  },
  {
    competency: "Testing & Quality",
    evidence: "Latest documented evidence — CyberGuard: 134 tests / 12 files (README) · Fraud Link Detector: 361/361 tests / 16 specs + 4 defang tests (final remediation PR) · SentinelX: 75 tests / 20 suites (README)",
  },
  {
    competency: "Secure Design",
    evidence: "Fraud Link Detector: SSRF & DNS-rebinding safeguards · SentinelX: file & evidence integrity · CyberGuard: validated backup & scoped storage",
  },
];

export const PRACTICAL_LEARNING_AREAS = [
  "Offensive Security Intro — TryHackMe guided room",
  "Defensive Security Intro — TryHackMe guided room",
  "Search Skills — TryHackMe guided room",
  "Linux Fundamentals Part 1 — TryHackMe guided room",
  "FakeBank — TryHackMe practical exercise",
  "Threat Intelligence — TryHackMe practical exercise",
  "VirusTotal Simulation — TryHackMe practical exercise",
];

export interface LabObservation {
  status: "Provisional" | "Not Demonstrated" | "Preserved" | "Implemented";
  tone: "warn" | "muted" | "info" | "ok";
  activity: string;
  detail: string;
}

export const LAB_OBSERVATIONS: LabObservation[] = [
  {
    status: "Provisional",
    tone: "warn",
    activity: "Database-Error Observation (OWASP Juice Shop)",
    detail:
      "Labelled provisional rather than asserted as confirmed exploitable SQL injection. Preserved inside SentinelX with SHA-256 evidence digests.",
  },
  {
    status: "Not Demonstrated",
    tone: "muted",
    activity: "Basic XSS Payload Checks",
    detail:
      "Recorded strictly as not demonstrated — findings reflect only what the documented local tests establish.",
  },
  {
    status: "Preserved",
    tone: "info",
    activity: "Evidence Vault Integrity Controls",
    detail:
      "Original OWASP Juice Shop assessment records stored with UUID naming, extension/MIME/signature checks and SHA-256 digest verification.",
  },
  {
    status: "Implemented",
    tone: "ok",
    activity: "Parameterised SQL Remediation Demo",
    detail:
      "Separate Python / sqlite3 comparison contrasting unsafe SQL string concatenation against safe parameterised statements.",
  },
];

export const RESEARCH_INTERESTS = [
  "Security Operations & Threat Detection",
  "Suspicious URL Analysis",
  "Web Application Security",
  "Vulnerability Management",
  "Network & Cloud Security",
  "Security Automation",
  "AI-Assisted Security Engineering",
];

export const PROPOSED_RESEARCH_DIRECTION =
  "Security Engineering + Application Development — translating security concepts into structured workflows and working applications, supported by defensive controls, documentation and repeatable tests.";

export type CredentialCategory =
  | "Certification"
  | "Job Simulation"
  | "Technical Training"
  | "Award & Recognition";

export interface CertificationItem {
  name: string;
  issuer: string;
  category: string;
  group: CredentialCategory;
  dateLabel: string;
  validUntil?: string;
  credentialId?: string;
  detail?: string;
  verifyUrl?: string;
  imageUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Fortinet NSE 1 — Certified in Cybersecurity",
    issuer: "Fortinet Training Institute",
    category: "Cybersecurity Certification",
    group: "Certification",
    dateLabel: "Achieved: 21 October 2026",
    validUntil: "Valid until: 25 October 2028",
    credentialId: "6208696248AO",
    verifyUrl: "https://training.fortinet.com/admin/tool/certificate/index.php",
    imageUrl: "/certificates/fortinet-nse-1.jpg",
  },
  {
    name: "Fortinet NSE 2 — Certified in Cybersecurity",
    issuer: "Fortinet Training Institute",
    category: "Cybersecurity Certification",
    group: "Certification",
    dateLabel: "Achieved: 26 October 2026",
    validUntil: "Valid until: 25 October 2028",
    credentialId: "8617616452AO",
    verifyUrl: "https://training.fortinet.com/admin/tool/certificate/index.php",
    imageUrl: "/certificates/fortinet-nse-2.jpg",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity Certification",
    group: "Certification",
    dateLabel: "Completed: 15 October 2026",
    credentialId: "be6a9d7d-8ec3-42a0-b4d8-caa18f801c0b",
    imageUrl: "/certificates/cisco-intro-cybersecurity.jpg",
  },
  {
    name: "Tata — Cybersecurity Analyst Job Simulation",
    issuer: "Forage",
    category: "Virtual Job Simulation",
    group: "Job Simulation",
    dateLabel: "Completed: 22 October 2026",
    detail: "IAM fundamentals, IAM strategy assessment, custom IAM solutions & platform integration.",
    imageUrl: "/certificates/tata-forage-iam.jpg",
  },
  {
    name: "Mastercard — Cybersecurity Job Simulation",
    issuer: "Forage",
    category: "Virtual Job Simulation",
    group: "Job Simulation",
    dateLabel: "Completed: 19 December 2026",
    detail: "Designing a phishing email simulation and interpreting phishing simulation results.",
    imageUrl: "/certificates/mastercard-forage-phishing.jpg",
  },
  {
    name: "1-Day Cybersecurity & Ethical Hacking Bootcamp",
    issuer: "RecMeet Academy",
    category: "Technical Training",
    group: "Technical Training",
    dateLabel: "Issued: 29 November 2026",
    credentialId: "RMA-2026-BC1-1163",
    detail: "Packet sniffing, Kali Linux, network reconnaissance & web application security.",
    imageUrl: "/certificates/recmeet-ethical-hacking.jpg",
  },
  {
    name: "Certificate of Appreciation — Two Years of Volunteering",
    issuer: "C Square Club & Dept. of CSE, Chandigarh University",
    category: "University Recognition",
    group: "Award & Recognition",
    dateLabel: "2 Years of Service",
    credentialId: "CU/CSE2/CS/2026/GG/COP/0128",
    detail: "In recognition of two years of volunteer contribution and dedicated service.",
    imageUrl: "/certificates/c-square-volunteering.jpg",
  },
];

export const CHECKLIST_PRINCIPLES = [
  "Cybersecurity certifications (Fortinet NSE 1 & 2, Cisco) grouped separately from virtual job simulations, bootcamp training & volunteering recognition.",
  "Exact credential titles, issuers, achievement/completion dates and printed IDs/reference numbers preserved verbatim.",
  "TryHackMe rooms displayed strictly under Practical Learning — not counted as additional formal certifications.",
  "CyberGuard Simulation Mode and optional read-only Live SOC Mode (Wazuh Indexer) clearly distinguished.",
  "SentinelX database-error observation labelled provisional; basic XSS checks recorded as not demonstrated.",
  "AI-assisted engineering tools (ChatGPT, Claude, Google AI Studio) disclosed as development workflow aids, not runtime AI features.",
];
