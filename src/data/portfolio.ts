export type ProjectId =
  | 'cyberguard-soc-lab'
  | 'fraud-link-detector'
  | 'web-application-security-lab';

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  theme?: 'Dark' | 'Light' | 'Evidence';
}

export interface ProjectSpec {
  id: ProjectId;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  statusLabel: string;
  statusTone: 'simulated' | 'info' | 'verified';
  githubUrl: string;
  liveDemoUrl?: string;
  architectureImage?: string;
  coverImage: string;
  stack: string[];
  highlights: string[];
  overview: string;
  disclosureTitle: string;
  disclosureBody: string;
  contribution: string[];
  methodology: { step: string; detail: string }[];
  testingEvidence: string[];
  limitations: string[];
  screenshots: ProjectScreenshot[];
}

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'academic', label: 'Academic Background' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'projects', label: 'Featured Projects' },
  { id: 'labs', label: 'Practical Security Labs' },
  { id: 'research', label: 'Research Interests' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'extracurricular', label: 'Extracurricular Activities' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PERSONAL_INFO = {
  name: 'Aditya Ola',
  location: 'Rajasthan, India',
  degree: 'B.Tech Computer Science and Information Technology',
  institution: 'Chandigarh University',
  studyPeriod: '2022–2026',
  cgpa: '6.67 / 10',
  ielts: 'Overall 7.0',
  email: 'adichoudhary18@gmail.com',
  github: 'https://github.com/aditya77288-web',
  linkedin: 'https://www.linkedin.com/in/aditya-kumar-0b70b2446',
  heroHeadline: 'Exploring the Digital Frontier.',
  heroSubline: 'Cybersecurity | Security Research | Technical Projects',
  heroIntro:
    'Computer Science and IT graduate interested in cybersecurity, threat detection, security operations and application security.',
  aboutIntro:
    'I am a Computer Science and Information Technology graduate from Chandigarh University focused on understanding how digital systems behave under stress, identifying potential security weaknesses, investigating suspicious activity and building practical educational cybersecurity projects. My work emphasizes transparent documentation, clear separation between simulated and verified findings, and honest disclosure of tools and limitations.',
};

export const CYBERGUARD_DATA_SOURCES = [
  { name: 'Windows Event Logs', type: 'WEF / EVTX', detail: 'Security (4624, 4625, 4688, 7045), System, and PowerShell channels' },
  { name: 'Microsoft Sysmon', type: 'Endpoint', detail: 'Process creation, network connections, driver loads, and remote thread events' },
  { name: 'Linux PAM & Auditd', type: 'Auth / Syslog', detail: 'sudo privilege execution, sshd daemon events, and syscall telemetry' },
  { name: 'Zeek Network Monitor', type: 'Network', detail: 'Synthetic protocol analysis and connection flow metadata' },
  { name: 'Firewall & Perimeter', type: 'Traffic', detail: 'Simulated allow/deny egress and ingress policy logs' },
  { name: 'DNS Query Logs', type: 'Resolution', detail: 'Synthetic query records supporting beacon and domain checks' },
  { name: 'Proxy / Web Gateway', type: 'HTTP/S', detail: 'Simulated outbound web request telemetry and user-agent records' },
  { name: 'Email Security Gateway', type: 'Messaging', detail: 'Synthetic attachment, sender, and URL-lure events' },
  { name: 'Cloud Audit Trail', type: 'IAM / API', detail: 'Simulated identity, role, and API-call log fixtures' },
];

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'cyberguard-soc-lab',
    title: 'CyberGuard SOC Lab',
    shortTitle: 'CyberGuard SOC',
    subtitle: 'Home SOC and Threat Detection Platform',
    tagline:
      'An educational Security Operations Center simulation unifying alert triage, event exploration, threat intelligence, Sigma-inspired detection logic, MITRE ATT&CK mapping, and incident reporting in one interface.',
    statusLabel: 'Educational Simulation',
    statusTone: 'simulated',
    githubUrl: 'https://github.com/aditya77288-web/cyberguard-soc-lab-portfolio',
    architectureImage: '/assets/cyberguard/soc-lab-architecture.svg',
    coverImage: '/assets/cyberguard/01-operations-floor-dark.png',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Bun / Node Test'],
    highlights: [
      'Security monitoring dashboard (Dark & Light themes)',
      'Security alerts queue & structured triage workflow',
      'Event Explorer & Threat Intelligence IOC library',
      'Sigma-inspired detection rules (documented safe subset)',
      'Curated MITRE ATT&CK matrix & technique mapping',
      'Incident cases, simulated playbooks & 11-section reports',
      'Nine synthetic data sources & collector health simulation',
      'Repository-documented 109 automated tests across 10 suites',
      'Twelve genuine application screenshots',
    ],
    overview:
      'CyberGuard SOC Lab models how a SOC analyst moves from monitoring telemetry and triaging alerts to investigating events, reviewing detection rules, mapping adversary techniques, and documenting incidents. Every dataset, collector check, threat-intelligence indicator, and containment action runs locally in browser storage using synthetic fixtures so blue-team workflows can be studied safely without live production sensors.',
    disclosureTitle: 'AI-Assisted Development & Educational Simulation Notice',
    disclosureBody:
      'This project was built with substantial assistance from Google AI Studio for architecture scaffolding, UI iteration, and code generation, guided and reviewed as part of Aditya Ola’s learning portfolio. CyberGuard SOC Lab is strictly an educational SOC simulation—NOT a production SIEM. All telemetry, IP addresses, alerts, incidents, threat intelligence records, collectors, and response actions are synthetic local fixtures. No live network monitoring, external threat-intel feeds, firewall changes, or endpoint isolation occurs.',
    contribution: [
      'Defined the blue-team SOC workflow covering monitoring, alert triage, investigation, detection review, ATT&CK mapping, and incident reporting.',
      'Guided iterative development and verified the repository structure, documentation, light/dark UI consistency, and explicit simulation disclaimers.',
      'Captured and cataloged 12 genuine 1920×1080 screenshots across all modules and themes.',
      'Documented honest scope boundaries distinguishing synthetic demonstration fixtures and curated Sigma/ATT&CK subsets from real SIEM operations.',
    ],
    methodology: [
      { step: 'Monitor & Ingest', detail: 'Review dashboard KPIs and run simulated batch ingestion across nine synthetic telemetry sources stored locally in namespaced browser storage.' },
      { step: 'Triage Alerts', detail: 'Search and filter the separately seeded alert queue by severity and status, inspect affected assets, assign ownership, and record analyst notes.' },
      { step: 'Explore Events & IOCs', detail: 'Inspect normalized event telemetry with defanged indicators (hxxp://, [.]) and CSV formula-injection neutralization.' },
      { step: 'Evaluate Sigma-Inspired Rules', detail: 'Toggle rules implemented on a documented safe subset of Sigma syntax (structured operators and Boolean logic). Unsupported operators are explicitly flagged.' },
      { step: 'Map ATT&CK & Report', detail: 'Inspect curated MITRE ATT&CK coverage and compile structured 11-section incident reports with stale-snapshot detection and schema-validated backup/restore.' },
    ],
    testingEvidence: [
      'Repository-documented 109 passing unit tests across 10 domain modules in src/utils/*.test.ts (alerts, dataSources, detectionEngine, events, incidents, metrics, mitreAttack, reports, settings, threatIntel).',
      'Automated GitHub Actions CI running dependency installation via bun.lock, TypeScript type checking, test suite execution, and Vite production build.',
      'Note: Passing unit tests verify tested code paths and logic; they do not certify production readiness or absence of defects.',
    ],
    limitations: [
      'Not a production SIEM; no live endpoint, firewall, cloud, or network telemetry is ingested.',
      'External / third-party threat intelligence APIs are not configured.',
      'Containment and eradication playbooks are browser-local training records with zero real-world OS or network effect.',
      'Sigma rule engine and MITRE ATT&CK matrix cover curated educational subsets rather than full specifications.',
      'Browser localStorage (~5 MB quota) bounds persisted synthetic data volume and is single-user/single-device.',
    ],
    screenshots: [
      { src: '/assets/cyberguard/01-operations-floor-dark.png', title: 'Operations Floor (Dark)', caption: 'Focus case, alert triage summary, simulated range metrics, activity feed, and source health.', theme: 'Dark' },
      { src: '/assets/cyberguard/02-security-alerts-dark.png', title: 'Security Alerts (Dark)', caption: 'Alert triage queue with search, severity filters, ownership assignment, and status actions.', theme: 'Dark' },
      { src: '/assets/cyberguard/03-event-explorer-dark.png', title: 'Event Explorer (Dark)', caption: 'Telemetry search across synthetic sources with filters, structured rows, and pagination.', theme: 'Dark' },
      { src: '/assets/cyberguard/04-threat-intelligence-dark.png', title: 'Threat Intelligence (Dark)', caption: 'Local synthetic IOC library with defanged indicators, risk scores, and correlation details.', theme: 'Dark' },
      { src: '/assets/cyberguard/05-sigma-detection-rules-dark.png', title: 'Sigma Detection Rules (Dark)', caption: 'Rule catalog showing enabled state, local findings, and documented Sigma subset boundaries.', theme: 'Dark' },
      { src: '/assets/cyberguard/06-mitre-attack-dark.png', title: 'MITRE ATT&CK Matrix (Dark)', caption: 'Curated tactic matrix displaying mapped demonstration detection rules and coverage gaps.', theme: 'Dark' },
      { src: '/assets/cyberguard/07-incident-response-dark.png', title: 'Incident Response (Dark)', caption: 'Casework lifecycle queue with investigation timeline and simulated response playbooks.', theme: 'Dark' },
      { src: '/assets/cyberguard/08-incident-reports-dark.png', title: 'Incident Reports (Dark)', caption: 'Structured 11-section report records with review status, snapshot refresh, and export actions.', theme: 'Dark' },
      { src: '/assets/cyberguard/09-data-sources-dark.png', title: 'Data Sources & Collectors (Dark)', caption: 'Nine synthetic telemetry collectors with simulated health checks and batch ingestion controls.', theme: 'Dark' },
      { src: '/assets/cyberguard/10-settings-dark.png', title: 'Settings & Storage Inspector (Dark)', caption: 'Theme preferences, localStorage namespace inspection, and schema-validated backup/restore.', theme: 'Dark' },
      { src: '/assets/cyberguard/11-operations-floor-light.png', title: 'Operations Floor (Light)', caption: 'Synchronized light theme view of the Operations Floor monitoring dashboard.', theme: 'Light' },
      { src: '/assets/cyberguard/12-alert-queue-light.png', title: 'Alert Queue (Light)', caption: 'Synchronized light theme view of the Security Alerts triage queue.', theme: 'Light' },
    ],
  },
  {
    id: 'fraud-link-detector',
    title: 'Fraud Link Detector',
    shortTitle: 'Fraud Link Detector',
    subtitle: 'Suspicious URL Analysis and Detection Tool',
    tagline:
      'A full-stack cybersecurity web application combining deterministic local URL heuristic rules with optional threat intelligence, DNS/RDAP reconnaissance, and SSRF-conscious redirect inspection.',
    statusLabel: 'AI-Assisted Web App',
    statusTone: 'info',
    githubUrl: 'https://github.com/aditya77288-web/fraud-link-detector',
    liveDemoUrl: 'https://fraud-link-detector-phi.vercel.app/',
    coverImage: '/assets/fraud-detector/dashboard-overview.png',
    stack: ['React 19', 'TypeScript', 'Express 4', 'Node.js', 'Vercel Serverless'],
    highlights: [
      'Ten local URL heuristic rules (+ lookalike brand check)',
      'IP address, authority @, and non-standard port detection',
      'Punycode / IDN (xn--) homograph indicator inspection',
      'Optional Google Safe Browsing & URLhaus threat intelligence',
      'DNS (A, AAAA, MX) and RDAP domain-age reconnaissance',
      'SSRF-conscious hop-by-hop redirect chain analysis',
      'Transparent 0–100 heuristic risk scoring & plain-English warnings',
      'Interactive client-side URL analyzer preview on this page',
    ],
    overview:
      'Fraud Link Detector helps users investigate suspicious URLs without opening or executing untrusted pages in their own browser. It separates instant client-side structural heuristics from optional server-side reconnaissance—applying URL validation, private-IP blocking, DNS pinning, timeouts, rate limiting, and sensitive-value redaction.',
    disclosureTitle: 'AI-Assisted Implementation & Accuracy Disclosure',
    disclosureBody:
      'This project uses AI-assisted implementation during development alongside manual review, testing, and repository documentation. It is an investigative aid—NOT a replacement for endpoint protection or browser security products. No independently validated phishing detection accuracy, precision, or recall percentages are claimed. A low score indicates "No obvious suspicious patterns detected," not absolute safety.',
    contribution: [
      'Shaped the investigative workflow combining offline structural heuristics with optional threat-intelligence correlation and DNS/RDAP telemetry.',
      'Documented security posture boundaries including SSRF controls, private-IP filtering, credential stripping, and unconfigured API fallback behavior.',
      'Deployed the live web demo on Vercel and maintained honest limitations regarding external screenshot sandboxing and heuristic false positives.',
    ],
    methodology: [
      { step: 'Parse & Validate', detail: 'Apply RFC 3986 URL parsing to extract protocol, authority credentials, hostname, port, path tokens, query parameters, and Punycode labels.' },
      { step: 'Local Heuristic Evaluation', detail: 'Score 10 deterministic structural rules (plus an additional brand-lookalike check in the repository) between 0 and 100 with transparent point explanations.' },
      { step: 'Threat Intelligence (Optional)', detail: 'Query configured server-side providers (Google Safe Browsing, URLhaus) while isolating API keys and falling back cleanly when unconfigured.' },
      { step: 'DNS & RDAP Recon', detail: 'Resolve A, AAAA, and MX records via node:dns/promises and query ICANN bootstrap RDAP endpoints to inspect registration age.' },
      { step: 'Redirect Inspection', detail: 'Follow up to 5 hops using pre-flight IP validation, socket pinning against DNS rebinding, strict timeouts, and immediate socket disposal.' },
    ],
    testingEvidence: [
      'Automated Node.js test suites (node:test) verified across URL parsing, heuristic scoring, warning generation, DNS recon, redirect inspection, threat correlation, and API integration.',
      'TypeScript type-checking and Vite production build configured in GitHub Actions CI.',
      'Live Vercel deployment active at fraud-link-detector-phi.vercel.app.',
      'Note: Automated tests validate implementation behavior and edge cases; real-world detection accuracy has NOT been independently benchmarked.',
    ],
    limitations: [
      'No independently validated phishing detection accuracy, false-positive rate, or false-negative rate is claimed.',
      'Heuristic rules examine URL structure only and cannot detect compromised legitimate websites or visual phishing clones.',
      'External threat-intelligence lookups depend on configured API keys and provider availability.',
      'Remote screenshot preview relies on an external rendering provider; local pre-flight checks cannot pin the remote provider’s eventual socket connection.',
      'Has not undergone an independent third-party security audit.',
    ],
    screenshots: [
      { src: '/assets/fraud-detector/dashboard-overview.png', title: 'Dashboard Overview', caption: 'Main URL investigation interface highlighting safe inspection without opening links.', theme: 'Dark' },
      { src: '/assets/fraud-detector/scan-results.png', title: 'Heuristic Scan Results', caption: 'Transparent 0–100 risk breakdown displaying triggered rule evidence and warnings.', theme: 'Dark' },
      { src: '/assets/fraud-detector/dns-rdap-recon.png', title: 'DNS & RDAP Reconnaissance', caption: 'Domain DNS record telemetry and RDAP registration metadata panel.', theme: 'Dark' },
      { src: '/assets/fraud-detector/redirect-inspector.png', title: 'Redirect Chain Inspector', caption: 'Hop-by-hop redirect analysis with protocol-downgrade and SSRF-conscious reporting.', theme: 'Dark' },
    ],
  },
  {
    id: 'web-application-security-lab',
    title: 'Web Application Security Lab',
    shortTitle: 'Web App Sec Lab',
    subtitle: 'OWASP Juice Shop Security Assessment',
    tagline:
      'An authorized local web application security assessment documenting HTTP request/response investigation, SQLite error disclosure, unconfirmed SQLi observations, two unsuccessful XSS tests, and parameterized query remediation.',
    statusLabel: 'Authorized Local Lab',
    statusTone: 'verified',
    githubUrl: 'https://github.com/aditya77288-web/web-application-security-lab',
    architectureImage: '/assets/webapp-sec/architecture-diagram.svg',
    coverImage: '/assets/webapp-sec/Evidence-01-Sql-Error.png.png',
    stack: ['OWASP Juice Shop', 'Burp Suite Community', 'Docker Desktop', 'Python', 'SQLite', 'Node.js / Express'],
    highlights: [
      'Authorized local OWASP Juice Shop container testing',
      'Burp Suite HTTP request & response baseline investigation',
      'SQLite error disclosure observation documented',
      'Potential SQL injection noted — explicitly NOT confirmed',
      'Two unsuccessful XSS tests honestly recorded',
      'Python SQLite parameterized query prevention demo',
      'Preserved original PNG evidence & SentinelX reporting platform',
    ],
    overview:
      'This lab documents a controlled, authorized local security assessment against OWASP Juice Shop running inside Docker Desktop. HTTP traffic on the search endpoint was captured and inspected with Burp Suite Community. Observed SQLite error disclosure was investigated as a potential SQL injection indicator (explicitly recorded as NOT confirmed rather than overstated), alongside two unsuccessful XSS tests. A standalone Python script demonstrates parameterized SQL prevention. The repository also houses SentinelX, an accompanying local workspace built to manage assessment records, SHA-256 hashed evidence, CVSS v3.1 calculations, and PDF/HTML reports.',
    disclosureTitle: 'Evidentiary Integrity & Honest Findings Disclosure',
    disclosureBody:
      'All testing was conducted strictly against an authorized local OWASP Juice Shop instance in Docker Desktop—never against unauthorized or public systems. The repository clearly distinguishes observed behavior from unconfirmed hypotheses: SQLite error disclosure was observed, potential SQL injection was NOT confirmed as exploitable, and two basic XSS tests were unsuccessful. The SentinelX companion workspace was developed with AI-assisted engineering workflows and is documented as a single-user local lab tool without built-in authentication or RBAC.',
    contribution: [
      'Configured local OWASP Juice Shop via Docker Desktop and routed authorized test requests through Burp Suite Community.',
      'Captured baseline, single-quote, error-disclosure, and 200 OK search responses while refusing to overclaim unconfirmed vulnerabilities.',
      'Preserved the Python sqlite3 parameterized query demonstration (scripts/secure_sql_demo.py) showing unsafe concatenation vs. safe parameter binding.',
      'Organized original evidence screenshots and technical reporting documentation inside the GitHub repository.',
    ],
    methodology: [
      { step: 'Authorized Setup', detail: 'Launch OWASP Juice Shop locally inside Docker Desktop within an isolated lab scope; confirm target authorization before sending probes.' },
      { step: 'Baseline Capture', detail: 'Intercept normal search requests in Burp Suite Community to establish expected HTTP 200 OK status, headers, and JSON response structure.' },
      { step: 'Input Probing', detail: 'Submit single-quote and SQL-like test inputs to the search endpoint; record HTTP responses and observe SQLite error disclosure behavior.' },
      { step: 'XSS Testing', detail: 'Execute two basic XSS test payloads against the lab interface; document both accurately as unsuccessful rather than omitting negative results.' },
      { step: 'Remediation Demo', detail: 'Demonstrate mitigation in Python using sqlite3 parameterized placeholders (?) so untrusted input is treated strictly as data rather than SQL syntax.' },
    ],
    testingEvidence: [
      'Five preserved PNG evidence captures documenting baseline search, single-quote test, SQLite error disclosure, 200 OK search response, and the Python prevention demonstration.',
      'Original assessment report preserved in the repository (OWASP_Juice_Shop_Web_Application_Security_Assessment_Report_UPDATED.docx).',
      'Accompanying SentinelX workspace documented in the repo with 56 automated tests across 16 suites, 0 npm audit vulnerabilities, and GitHub Actions CI on Node 22.x.',
    ],
    limitations: [
      'Lab scope covered a single search endpoint and two basic XSS checks on a local training app—not a comprehensive web penetration test.',
      'Potential SQL injection was investigated based on SQLite error disclosure and is NOT claimed as a confirmed exploitable vulnerability.',
      'Both XSS tests were unsuccessful under the tested conditions.',
      'SentinelX companion tool is strictly local/single-user with no authentication, RBAC, TLS, or rate limiting.',
    ],
    screenshots: [
      { src: '/assets/webapp-sec/03_Search_Endpoint_Baseline.png.png', title: 'Search Endpoint Baseline', caption: 'Baseline authorized HTTP request and response capture before test input modification.', theme: 'Evidence' },
      { src: '/assets/webapp-sec/04_SQL_Injection_Single_Quote_Test.png.png', title: 'Single-Quote Input Test', caption: 'Single-quote test request inspected in Burp Suite Community on local Juice Shop.', theme: 'Evidence' },
      { src: '/assets/webapp-sec/Evidence-01-Sql-Error.png.png', title: 'SQLite Error Disclosure Observation', caption: 'Observed SQLite database error disclosure; flagged for investigation as potential (unconfirmed) SQLi.', theme: 'Evidence' },
      { src: '/assets/webapp-sec/SQL_Injection_Banana_Search_200_OK.png.png', title: 'Search Endpoint 200 OK Response', caption: 'Recorded HTTP 200 OK response during search-endpoint testing.', theme: 'Evidence' },
      { src: '/assets/webapp-sec/Evidence-02-SQL-Injection-Prevention-Demo.png.png', title: 'Parameterized SQL Prevention Demo', caption: 'Terminal output of scripts/secure_sql_demo.py contrasting unsafe concatenation with safe parameterized binding.', theme: 'Evidence' },
    ],
  },
];

export interface SkillCategory {
  id: 'cybersecurity' | 'tools' | 'programming' | 'development';
  label: string;
  color: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    color: '#22d3ee',
    description: 'Core blue-team, analysis, and foundational security concepts studied through coursework, labs, and projects.',
    items: [
      'Security monitoring concepts',
      'Threat analysis',
      'Vulnerability identification',
      'Network security',
      'Web application security',
      'Incident investigation concepts',
    ],
  },
  {
    id: 'tools',
    label: 'Security Tools',
    color: '#2588ff',
    description: 'Hands-on laboratory, packet analysis, scanning, SIEM, and web proxy tools used in educational environments.',
    items: [
      'Wireshark',
      'Nmap',
      'Wazuh',
      'Burp Suite Community',
      'Linux',
      'Docker',
      'OWASP Juice Shop',
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    color: '#38bdf8',
    description: 'Languages and data technologies applied across academic coursework, scripting, and web-based security labs.',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'React', 'SQL', 'SQLite'],
  },
  {
    id: 'development',
    label: 'Development',
    color: '#67e8f9',
    description: 'Version control, editors, and AI-assisted development environments supporting transparent project documentation.',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Google AI Studio'],
  },
];

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  focus: string;
  verifyUrl: string;
  verifyLabel: string;
  note: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'thm-offensive',
    issuer: 'TryHackMe',
    title: 'Offensive Security Intro',
    focus: 'Introductory walkthrough of ethical hacking concepts, basic enumeration, and web interaction.',
    verifyUrl: 'https://tryhackme.com',
    verifyLabel: 'TryHackMe Platform',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
  {
    id: 'thm-defensive',
    issuer: 'TryHackMe',
    title: 'Defensive Security Intro',
    focus: 'Foundational blue-team topics covering SOC workflows, threat intelligence, and incident response concepts.',
    verifyUrl: 'https://tryhackme.com',
    verifyLabel: 'TryHackMe Platform',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
  {
    id: 'thm-search',
    issuer: 'TryHackMe',
    title: 'Search Skills',
    focus: 'Structured technical research, query refinement, and efficient open-source documentation lookup.',
    verifyUrl: 'https://tryhackme.com',
    verifyLabel: 'TryHackMe Platform',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
  {
    id: 'thm-linux',
    issuer: 'TryHackMe',
    title: 'Linux Fundamentals Part 1',
    focus: 'Core Linux shell navigation, filesystem layout, and essential command-line operations.',
    verifyUrl: 'https://tryhackme.com',
    verifyLabel: 'TryHackMe Platform',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
  {
    id: 'fortinet-nse1',
    issuer: 'Fortinet',
    title: 'NSE 1',
    focus: 'Network Security Expert foundation introducing the modern threat landscape and security awareness.',
    verifyUrl: 'https://training.fortinet.com',
    verifyLabel: 'Fortinet Training Institute',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
  {
    id: 'fortinet-nse2',
    issuer: 'Fortinet',
    title: 'NSE 2',
    focus: 'Evolution of cybersecurity controls, firewalls, intrusion prevention, and layered network defenses.',
    verifyUrl: 'https://training.fortinet.com',
    verifyLabel: 'Fortinet Training Institute',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
  {
    id: 'cisco-intro-cyber',
    issuer: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity',
    focus: 'Foundational principles of cyber threats, system protection, data privacy, and security ethics.',
    verifyUrl: 'https://www.netacad.com',
    verifyLabel: 'Cisco NetAcad',
    note: 'Certificate image & personal verification link will be attached once uploaded.',
  },
];

export interface PracticalLab {
  id: string;
  title: string;
  category: string;
  evidenceStatus: 'Repo-Evidenced' | 'Completed Exercise';
  objective: string;
  tools: string[];
  methodology: string[];
  evidence: string;
  findings: string;
  outcomes: string[];
}

export const PRACTICAL_LABS: PracticalLab[] = [
  {
    id: 'owasp-juice-shop',
    title: 'OWASP Juice Shop Security Lab',
    category: 'Web Application Security',
    evidenceStatus: 'Repo-Evidenced',
    objective: 'Perform an authorized local HTTP investigation of OWASP Juice Shop search functionality and document safe parameterized remediation.',
    tools: ['OWASP Juice Shop', 'Burp Suite Community', 'Docker Desktop', 'Python', 'SQLite'],
    methodology: [
      'Deployed OWASP Juice Shop locally in Docker Desktop.',
      'Captured baseline search requests and test inputs in Burp Suite Community.',
      'Documented observed SQLite error disclosure and two basic XSS checks.',
      'Built a standalone Python sqlite3 parameterized query comparison script.',
    ],
    evidence: '5 preserved PNG screenshots, DOCX assessment report, and scripts/secure_sql_demo.py in GitHub repository.',
    findings: 'SQLite error disclosure observed on search endpoint (potential SQLi flagged for review, NOT confirmed); two XSS tests were unsuccessful.',
    outcomes: [
      'Distinguishing error disclosure from confirmed exploitability.',
      'Understanding parameterized queries as primary SQLi mitigation.',
      'Maintaining transparent, honest assessment reporting.',
    ],
  },
  {
    id: 'wazuh-siem',
    title: 'Wazuh SIEM Monitoring Exploration',
    category: 'Security Operations',
    evidenceStatus: 'Completed Exercise',
    objective: 'Explore centralized log collection, alert visibility, and rule-based event monitoring workflows in a lab environment.',
    tools: ['Wazuh', 'Linux', 'Log Inspection'],
    methodology: [
      'Reviewed manager/agent conceptual architecture and telemetry flow.',
      'Explored alert views, severity categorization, and event metadata.',
      'Compared real SIEM operational concepts against the simulated CyberGuard SOC Lab.',
    ],
    evidence: 'Hands-on lab practice documented alongside educational SOC concepts.',
    findings: 'Clarified how endpoint telemetry is normalized, enriched, and surfaced for analyst triage.',
    outcomes: [
      'Understanding agent-to-manager telemetry pipelines.',
      'Recognizing differences between real SIEM ingestion and browser simulations.',
    ],
  },
  {
    id: 'windows-event-sysmon',
    title: 'Windows Event Viewer & Sysmon',
    category: 'Endpoint Telemetry',
    evidenceStatus: 'Completed Exercise',
    objective: 'Inspect Windows security/system logs and understand how Sysmon enriches endpoint visibility for investigation.',
    tools: ['Windows Event Viewer', 'Sysmon'],
    methodology: [
      'Navigated Application, System, and Security event channels in Event Viewer.',
      'Reviewed key operational event ID concepts including logon and process-creation tracking.',
      'Studied how Sysmon logs complement native Windows events for threat hunting.',
    ],
    evidence: 'Completed endpoint-logging study exercise; referenced conceptually inside CyberGuard SOC Lab data source schemas.',
    findings: 'Identified how granular process and network fields aid correlation during host investigations.',
    outcomes: [
      'Reading structured Windows event records.',
      'Mapping endpoint event IDs to investigation questions.',
    ],
  },
  {
    id: 'wireshark-traffic',
    title: 'Wireshark & Network Traffic Analysis',
    category: 'Network Security',
    evidenceStatus: 'Completed Exercise',
    objective: 'Capture and inspect packet-level network conversations to understand protocol behavior and anomalies.',
    tools: ['Wireshark', 'Nmap'],
    methodology: [
      'Observed packet capture structure across TCP, UDP, DNS, and HTTP traffic.',
      'Applied display filters to isolate specific hosts, ports, and protocol handshakes.',
      'Correlated basic port-scanning discovery output from Nmap with packet-level observations.',
    ],
    evidence: 'Completed local network analysis and discovery practice.',
    findings: 'Reinforced how protocol headers, flags, and DNS queries reveal communication patterns.',
    outcomes: [
      'Using display filters to narrow large captures.',
      'Understanding TCP handshake and service enumeration fundamentals.',
    ],
  },
  {
    id: 'ioc-investigation',
    title: 'IOC Investigation & URL Analysis',
    category: 'Threat Intelligence',
    evidenceStatus: 'Repo-Evidenced',
    objective: 'Practice safe handling, defanging, and structural triage of suspicious indicators and URLs without opening untrusted links.',
    tools: ['Fraud Link Detector', 'DNS / RDAP Concepts', 'CyberGuard Threat Intel'],
    methodology: [
      'Practiced neutralizing indicators (hxxp://, [.]) to prevent accidental navigation.',
      'Analyzed Punycode, IP-host, authority-@, port, and query-parameter lure patterns.',
      'Combined structural indicators with optional DNS, RDAP, and reputation-check concepts.',
    ],
    evidence: 'Implemented heuristics, unit tests, and screenshots inside Fraud Link Detector and CyberGuard SOC Lab repositories.',
    findings: 'Structural heuristics surface triage signals effectively but cannot independently prove malice or safety.',
    outcomes: [
      'Applying safe defanging practices in security documentation.',
      'Weighing heuristic evidence alongside external threat intelligence.',
    ],
  },
  {
    id: 'linux-fundamentals',
    title: 'Linux Fundamentals',
    category: 'System Foundations',
    evidenceStatus: 'Completed Exercise',
    objective: 'Build fluency in Linux command-line navigation, permissions, file inspection, and shell workflows used in security labs.',
    tools: ['Linux', 'TryHackMe Linux Fundamentals Part 1'],
    methodology: [
      'Practiced directory traversal, file manipulation, and text filtering in the terminal.',
      'Reviewed basic user/group contexts and file-permission concepts.',
      'Applied CLI habits across Docker, Python, and Git project environments.',
    ],
    evidence: 'Completed TryHackMe Linux Fundamentals Part 1 training module.',
    findings: 'Command-line comfort directly supports log inspection, tool execution, and containerized lab management.',
    outcomes: [
      'Confident navigation and file inspection in Linux terminals.',
      'Foundational readiness for deeper administration and security logging.',
    ],
  },
];

export const RESEARCH_INTERESTS = [
  {
    title: 'Threat Detection',
    description: 'Designing transparent, testable detection logic and exploring how structured event telemetry surfaces suspicious behavior.',
  },
  {
    title: 'Suspicious URL Analysis',
    description: 'Comparing structural URL heuristics, homograph/Punycode checks, redirect behavior, and external reputation lookups.',
  },
  {
    title: 'Security Automation',
    description: 'Automating repetitive triage preparation, safe indicator defanging, and consistent evidence reporting.',
  },
  {
    title: 'Network Intrusion Detection',
    description: 'Studying packet inspection, flow anomalies, protocol baselines, and signature-driven monitoring approaches.',
  },
  {
    title: 'Application Security',
    description: 'Investigating input validation, parameterized queries, output encoding, CSP, and secure file-handling patterns.',
  },
  {
    title: 'Cloud Security',
    description: 'Building foundational understanding of identity boundaries, audit logging, and shared-responsibility security models.',
  },
];

export const RESEARCH_TOPIC = {
  status: 'Ongoing Interest / Exploratory Investigation — Not a Published Research Paper',
  title: 'Evaluation of Rule-Based and Threat-Intelligence-Assisted Approaches for Suspicious URL Detection',
  summary:
    'An ongoing academic interest exploring how deterministic local URL heuristic rules compare with—and complement—external threat-intelligence lookups such as Google Safe Browsing, URLhaus, DNS metadata, and RDAP registration signals. Key questions include transparency of risk explanations, privacy trade-offs of sending URLs to third-party APIs, SSRF-safe server-side inspection, and the need for rigorously labeled datasets before claiming detection accuracy.',
};

export const EXTRACURRICULAR_TIMELINE = [
  {
    period: '2022–2024 (~2 Years)',
    role: 'University Volunteer',
    organization: 'C Square Club — Chandigarh University',
    description:
      'Active volunteer supporting student club operations, peer coordination, and technical/cultural campus event execution over approximately two years.',
  },
  {
    period: '10+ College Events',
    role: 'Event Coordination & Operations',
    organization: 'Cross-Team Collaboration',
    description:
      'Participated in planning, scheduling, on-ground logistics, and participant support across more than ten college events.',
  },
  {
    period: 'Collective Attendance',
    role: 'Community Engagement',
    organization: 'Hundreds of Participants',
    description:
      'Supported events that collectively welcomed hundreds of student participants, strengthening teamwork, communication under pressure, and operational discipline.',
  },
];
