/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update the portfolio -- no component changes needed.
 */

// ---------------------------------------------------------------------------

/** Matches `basePath` in next.config.ts; empty for root deployments. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Canonical origin. Used for absolute URLs in <head> (Open Graph, canonical). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sabbir5959.github.io";

/**
 * Where the contact form posts. Empty -> the form composes the message into
 * the visitor's own mail client, which needs no service and no server.
 * To collect submissions in an inbox instead, paste a Formspree / Web3Forms
 * style endpoint here (or set NEXT_PUBLIC_CONTACT_ENDPOINT at build time).
 */
export const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

export const GITHUB_URL = "https://github.com/sabbir5959";
export const LINKEDIN_URL = "https://www.linkedin.com/in/md-sabbir55hossain";
/** Leave empty and the Facebook button is simply not rendered. */
export const FACEBOOK_URL = "";

export const profile = {
  name: "MD Sabbir Hossain",
  shortName: "Sabbir",
  role: "SOC Engineer",
  tagline: "Security Operations - SIEM Engineering - Threat Detection",
  location: "Shagufta, Mirpur DOHS, Dhaka, Bangladesh",
  email: "sabbir.hossain.cse22@gmail.com",
  phone: "+880 1798155814",
  phoneHref: "+8801798155814",
  availability: "SOC Engineer @ US Bangla Group",
  // next/image applies basePath itself, a plain <a href> does not.
  cv: `${BASE_PATH}/MD_Sabbir_Hossain_CV.pdf`,
  photo: "/sabbir.webp",
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  facebook: FACEBOOK_URL,
  /** wa.me wants the number without "+" or spaces. */
  whatsapp: "https://wa.me/8801798155814",
  summary:
    "I run security monitoring and detection engineering on a live Wazuh SIEM -- triaging alerts, writing custom rules and building the dashboards analysts actually use.",
  summaryLong:
    "I work inside a SIEM every day: tuning detection rules, investigating alerts and turning noisy logs into something a human can act on. Alongside that I build the tooling around it -- firewall log integration, agent and file integrity monitoring, and a custom SOC dashboard.",
} as const;

export const heroStats = [
  { label: "Certified SOC Analyst", value: "CSA v2", note: "EC-Council, 2026" },
  { label: "Primary SIEM", value: "Wazuh", note: "+ OpenSearch, Suricata" },
  { label: "Core platform", value: "Linux", note: "Docker, Ansible" },
  { label: "BSc in CSE", value: "MIST", note: "Graduated June 2026" },
] as const;

/** Typed one at a time in the hero console. Commands only -- no output. */
export const terminalLines = [
  "systemctl status wazuh-manager",
  "tail -f /var/ossec/logs/alerts.json",
  "grep -c 'level:12' alerts.log",
  "./triage.sh --severity critical",
  "ansible-playbook harden.yml",
] as const;

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------
export type CoreTool = {
  name: string;
  role: string;
  detail: string;
  /** Brand mark drawn in components/BrandIcons.tsx. */
  mark: "wazuh" | "grafana" | "ansible";
};

/** The three tools the day job actually runs on. */
export const coreStack: CoreTool[] = [
  {
    name: "Wazuh",
    role: "SIEM",
    detail: "Custom detection rules, File Integrity Monitoring, agent and firewall log monitoring.",
    mark: "wazuh",
  },
  {
    name: "Grafana",
    role: "Visualisation",
    detail: "Security dashboards and live metrics on top of the alert pipeline.",
    mark: "grafana",
  },
  {
    name: "Ansible",
    role: "Automation",
    detail: "Fleet configuration, software rollout and endpoint hardening from one playbook set.",
    mark: "ansible",
  },
];

/** Everything else, kept to a single line instead of five card lists. */
export const alsoWorkWith = [
  "OpenSearch",
  "Suricata",
  "Linux",
  "Docker",
  "Python",
  "Bash",
  "SQL",
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Git",
  "PostgreSQL",
  "MySQL",
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export type Project = {
  title: string;
  category: string;
  period: string;
  status: "active" | "local" | "shipped";
  statusLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Cover art in public/covers -- swap for a real screenshot any time. */
  cover: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Custom SOC Dashboard",
    cover: "/covers/soc-dashboard.svg",
    category: "Cybersecurity",
    period: "Oct 2026 - Present",
    status: "local",
    statusLabel: "Runs locally - Docker",
    summary:
      "One screen instead of five consoles: alerts and agent telemetry pulled straight from the Wazuh API and OpenSearch.",
    highlights: [
      "Centralised alert and agent monitoring across the fleet.",
      "Dockerised and running on an internal host.",
    ],
    stack: ["Wazuh API", "OpenSearch", "Next.js", "React", "TypeScript", "Docker"],
    featured: true,
  },
  {
    title: "Ansible-Based Endpoint Management",
    cover: "/covers/ansible.svg",
    category: "Automation & Security",
    period: "Oct - Dec 2026",
    status: "shipped",
    statusLabel: "Completed",
    summary:
      "Automated device administration and hardening across a fleet of Linux machines.",
    highlights: [
      "Software installs, port blocking and policy enforcement from one playbook set.",
      "Custom web interface over the Ansible inventory.",
    ],
    stack: ["Ansible", "YAML", "Linux", "Custom Web UI"],
  },
  {
    title: "VenueVista",
    cover: "/covers/venuevista.svg",
    category: "Mobile Application",
    period: "Nov 2025",
    status: "shipped",
    statusLabel: "Completed",
    summary:
      "A football ground booking app bringing scattered venue listings onto one platform.",
    highlights: ["Venue discovery, availability and booking in one flow."],
    stack: ["Flutter", "Supabase"],
  },
  {
    title: "PagePlay",
    cover: "/covers/pageplay.svg",
    category: "Web Platform",
    period: "Jan 2025",
    status: "shipped",
    statusLabel: "Completed",
    summary:
      "An eBook platform for exploring, purchasing and managing digital books.",
    highlights: ["Catalogue, purchase and library management, designed in Figma."],
    stack: ["TypeScript", "React", "Node.js", "shadcn/ui", "Tailwind CSS", "Figma"],
  },
];

// ---------------------------------------------------------------------------
// Publications
// ---------------------------------------------------------------------------
export type Publication = {
  title: string;
  venue: string;
  publisher: string;
  date: string;
  pages?: string;
  doi: string;
  /** Co-authors in publication order. The site bolds `profile.name`. */
  authors: string[];
};

export const publications: Publication[] = [
  {
    title:
      "Skin Lesion Analysis Using Hybrid Machine Learning Techniques for Early Detection of Skin Cancer",
    venue:
      "IEEE International Women in Engineering (WIE) Conference on Electrical and Computer Engineering (WIECON-ECE)",
    publisher: "IEEE",
    date: "December 2025",
    pages: "1183-1188",
    doi: "10.1109/WIECON-ECE69386.2025.11526337",
    authors: [
      "MD Shahriar Rajib",
      "Md Diner Ahmed Nissan",
      "Md Kawsar Arafat",
      "Md Sabbir Hossain",
      "Muntasir Hasan Porag",
      "Leisa Armstrong",
      "TM Shahriar Sazzad",
    ],
  },
];

// ---------------------------------------------------------------------------
// Achievements -- CTFs, competitions, awards
// ---------------------------------------------------------------------------
export type Achievement = {
  /** The event, written the way it is known. */
  title: string;
  /** Tab label: "CTF", "Contest", "Course". */
  kind: string;
  /** Placement or score. Omitted for entries that are not a ranking. */
  result?: string;
  /** Organiser, only where it is not already in the title. */
  org?: string;
  date?: string;
};

/**
 * From the CV, strongest placement first rather than in CV order.
 * Ordinals are spelled correctly here ("22nd", not "22th").
 */
export const achievements: Achievement[] = [
  { title: "BUP-CTF", kind: "CTF", result: "9th place", org: "Bangladesh University of Professionals", date: "2025" },
  { title: "NahamCon CTF", kind: "CTF", result: "250 / 3009 teams", org: "International", date: "2025" },
  { title: "Independence Day Programming Contest", kind: "Contest", result: "14th place", date: "2023" },
  { title: "UAP Cyber Siege", kind: "CTF", result: "18th place", org: "University of Asia Pacific", date: "2025" },
  { title: "Phoenix Summit", kind: "CTF", result: "19th place", date: "2025" },
  { title: "Al Khwarizmi CTF", kind: "CTF", result: "22nd place" },
  { title: "LEETCON - HackMeIfYouCan", kind: "CTF", result: "85th place", org: "MIST", date: "2023" },
  { title: "Hands-on Ethical Hacking and Security Analysis", kind: "Course" },
];

/** Entered, no placement recorded. Shown as a single line under the cards. */
export const participations = [
  "BUET Math Olympiad 2022",
  "AUST Soccer Bot 2022",
  "BCS ICT Fest 2025",
];

// ---------------------------------------------------------------------------
// Experience, education, leadership
// ---------------------------------------------------------------------------
export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  place: string;
  detail?: string;
  current?: boolean;
};

export const experience: TimelineItem[] = [
  {
    title: "SOC Engineer",
    org: "US Bangla Group",
    period: "2026 - Present",
    place: "Dhaka, Bangladesh",
    detail:
      "SIEM operations on Wazuh: security monitoring, alert investigation, custom detection rule development, firewall log integration, agent monitoring and File Integrity Monitoring.",
    current: true,
  },
  {
    title: "Trainee - Industrial Training",
    org: "NEXT Ventures",
    period: "May 2025",
    place: "Dhaka, Bangladesh",
    detail: "15-day industrial training programme.",
  },
];

export const education: TimelineItem[] = [
  {
    title: "BSc in Computer Science and Engineering",
    org: "MIST - Military Institute of Science and Technology",
    period: "Graduated June 2026",
    place: "Dhaka, Bangladesh",
  },
  {
    title: "Higher Secondary School Certificate",
    org: "Mirpur Cantonment Public School and College",
    period: "Dec 2021",
    place: "Dhaka, Bangladesh",
  },
];

export const leadership: TimelineItem[] = [
  {
    title: "Vice President - Research & Development Committee",
    org: "MIST Cyber Security Club",
    period: "July 2025",
    place: "Dhaka, Bangladesh",
  },
  {
    title: "Executive Director - Event Management & Organizing",
    org: "MIST Computer Club",
    period: "July 2025",
    place: "Dhaka, Bangladesh",
  },
];

export const certifications = [
  {
    name: "Certified SOC Analyst (CSA) v2",
    issuer: "EC-Council",
    date: "30 November 2026",
    renews: "01 December 2027",
    credentialId: "ECC1923650847",
    image: "/csa-certificate.webp",
    pdf: `${BASE_PATH}/ECC-CSA-Certificate.pdf`,
  },
];

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export type NavItem = { id: string; label: string };

/** Sections that render nothing (no data yet) are left out of the nav. */
export const navItems: NavItem[] = [
  { id: "experience", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Stack" },
  ...(publications.length > 0
    ? [{ id: "publications", label: "Research" }]
    : []),
  ...(achievements.length > 0
    ? [{ id: "achievements", label: "Achievements" }]
    : []),
  { id: "contact", label: "Contact" },
];
