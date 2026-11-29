// ============================================================================
// Centralized & Scalable Portfolio Data
// Edit this file to add new projects, repositories, achievements, or
// certifications without touching UI components.
// ============================================================================

export type AccentTone = "cyan" | "emerald" | "violet";

export interface PersonalInfo {
  name: string;
  handle: string;
  roleTagline: string;
  education: string;
  university: string;
  degree: string;
  graduationPeriod: string;
  cgpa: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  resumeUrl: string;
  avatarUrl: string;
  location: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  category: "Research" | "Competitive Programming" | "Award";
  accent: AccentTone;
  url?: string;
  publicationUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  accent: AccentTone;
  skills: string[];
}

export type ProjectCategory = "Full-Stack" | "AI/ML" | "Cybersecurity";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  githubUrl: string;
  liveDemoUrl?: string;
  paperUrl?: string;
  featured: boolean;
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  language?: string;
  topics?: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export type CertificationCategory =
  | "Cloud & DevOps"
  | "Cybersecurity"
  | "AI & Data"
  | "Software Dev";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  certificateImage?: string;
  featured: boolean;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  achievements: Achievement[];
  skillCategories: SkillCategory[];
  projects: Project[];
  moreRepositories: Repository[];
  certifications: Certification[];
}

// ----------------------------------------------------------------------------
// Personal Information
// ----------------------------------------------------------------------------
export const personalInfo: PersonalInfo = {
  name: "Sahil Yadav",
  handle: "@sahil-khohari",
  roleTagline:
    "Computer Science Undergraduate | Full-Stack Developer, AI/ML & Cybersecurity",
  education:
    "VIT Bhopal University — B.Tech in Computer Science Engineering (2023–2027) | CGPA: 9.04/10.0",
  university: "VIT Bhopal University",
  degree: "B.Tech in Computer Science Engineering",
  graduationPeriod: "2023–2027",
  cgpa: "9.04/10.0",
  email: "sahilyadav130305@gmail.com",
  githubUrl: "https://github.com/sahil-khohari",
  linkedinUrl: "https://www.linkedin.com/in/sahil-khohari/",
  leetcodeUrl: "https://leetcode.com/u/sahil_khohari/",
  resumeUrl: "/attachments/resume.pdf",
  avatarUrl: "/P1.png",
  location: "Bhopal, India",
};

// ----------------------------------------------------------------------------
// Achievements & Research
// ----------------------------------------------------------------------------
export const achievements: Achievement[] = [
  {
    id: "ieee-worldsuas-2026",
    title:
      "Daan Bridge: An Integrated System for Donations, Volunteering, and Disaster Response",
    subtitle: "IEEE WorldSUAS 2026 (IEEE Xplore)",
    badge: "IEEE Publication",
    description:
      "Published peer-reviewed research paper detailing an integrated, role-based platform for transparent donations, volunteer coordination, and rapid disaster response.",
    category: "Research",
    accent: "cyan",
    publicationUrl: "https://ieeexplore.ieee.org/document/11767129",
  },
  {
    id: "competitive-programming-dsa",
    title: "400+ DSA Problems Solved & 200 Days Badge (2026)",
    subtitle: "LeetCode & Codeforces",
    badge: "200 Days Badge",
    description:
      "Solved 400+ algorithmic and data structure challenges across LeetCode and Codeforces, maintaining a 200-day problem-solving streak on LeetCode in 2026.",
    category: "Competitive Programming",
    accent: "emerald",
    url: "https://leetcode.com/u/sahil_khohari/",
  },
];

// ----------------------------------------------------------------------------
// Categorized Technical Skills
// ----------------------------------------------------------------------------
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    accent: "cyan",
    skills: ["C++", "Python", "Java", "JavaScript", "SQL"],
  },
  {
    id: "ai-ml-data",
    name: "AI/ML & Data",
    accent: "emerald",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "Isolation Forest",
      "Power BI",
    ],
  },
  {
    id: "web-backend",
    name: "Web & Backend",
    accent: "cyan",
    skills: ["React.js", "FastAPI", "REST APIs"],
  },
  {
    id: "databases-caching",
    name: "Databases & Caching",
    accent: "cyan",
    skills: ["MySQL", "PostgreSQL", "Redis"],
  },
  {
    id: "tools-security",
    name: "Tools & Security",
    accent: "violet",
    skills: ["Git", "GitHub", "Docker", "Nmap", "OWASP ZAP"],
  },
];

export const skills = skillCategories;

// ----------------------------------------------------------------------------
// Featured Projects
// ----------------------------------------------------------------------------
export const projects: Project[] = [
  {
    id: "shubhlabh-analytics",
    title: "ShubhLabh Analytics",
    subtitle: "AI-Powered Retail Analytics & POS Platform",
    description:
      "Full-stack retail analytics and point-of-sale platform combining real-time store telemetry with 7-day demand forecasting, anomaly detection, and natural-language business insights.",
    highlights: [
      "7-day demand forecasting pipeline powered by XGBoost & Pandas",
      "Unsupervised sales/inventory anomaly detection using Isolation Forest",
      "Natural-language store query assistant integrated via Gemini API",
      "High-throughput FastAPI backend with PostgreSQL persistence & Redis caching",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Redis",
      "Pandas",
      "XGBoost",
      "Isolation Forest",
      "Gemini API",
    ],
    category: "AI/ML",
    secondaryCategories: ["Full-Stack"],
    githubUrl: "https://github.com/sahil-khohari/ShubhLabh-Analytics",
    featured: true,
  },
  {
    id: "daan-bridge",
    title: "Daan Bridge",
    subtitle: "Donation Management & Disaster Response Platform",
    description:
      "Integrated civic-tech platform connecting donors, volunteers, and relief coordinators during emergencies, backed by a peer-reviewed publication in IEEE WorldSUAS 2026.",
    highlights: [
      "Secure stateless authentication using JWT & Role-Based Access Control (RBAC)",
      "Relational workflow engine in PostgreSQL for donation tracking & dispatch",
      "Backed by research paper published in IEEE WorldSUAS 2026 (IEEE Xplore)",
    ],
    techStack: ["React.js", "PostgreSQL", "JWT", "RBAC", "REST APIs"],
    category: "Full-Stack",
    githubUrl: "https://github.com/sahil-khohari/Daan-Bridge",
    paperUrl: "https://ieeexplore.ieee.org/document/11767129",
    featured: true,
  },
  {
    id: "vulnshield",
    title: "VulnShield",
    subtitle: "Automated Network & Web Vulnerability Scanner",
    description:
      "Containerized security assessment platform automating network port discovery and web application vulnerability scanning through an orchestrated microservice pipeline.",
    highlights: [
      "Automated reconnaissance and active scanning with Nmap & OWASP ZAP",
      "Modular Python scanning workers containerized as Docker microservices",
      "Structured scan reports and vulnerability histories persisted in PostgreSQL",
    ],
    techStack: ["Python", "Nmap", "OWASP ZAP", "PostgreSQL", "Docker"],
    category: "Cybersecurity",
    githubUrl: "https://github.com/sahil-khohari/vulnshield",
    featured: true,
  },
];

export const featuredProjects: Project[] = projects.filter(
  (project) => project.featured,
);

// ----------------------------------------------------------------------------
// More Repositories (Expandable compact repository archive)
// ----------------------------------------------------------------------------
export const moreRepositories: Repository[] = [
  {
    id: "finreach",
    name: "FinReach",
    description:
      "Inclusive digital banking & personal finance platform with clean account workflows.",
    language: "TypeScript",
    topics: ["FinTech", "REST APIs", "Web"],
    githubUrl: "https://github.com/sahil-khohari/FinReach",
  },
  {
    id: "image-steganography",
    name: "Image-Steganography",
    description:
      "Encrypted LSB steganography utility for hiding and extracting secret payloads in images.",
    language: "Python",
    topics: ["Cybersecurity", "Cryptography", "Steganography"],
    githubUrl: "https://github.com/sahil-khohari/Image-Steganography",
  },
  {
    id: "citypulse",
    name: "CityPulse",
    description:
      "Smart-city telemetry and civic analytics dashboard visualizing urban service metrics.",
    language: "JavaScript",
    topics: ["Analytics", "Dashboard", "Full-Stack"],
    githubUrl: "https://github.com/sahil-khohari/CityPulse",
  },
  {
    id: "weather-app",
    name: "Weather-App",
    description:
      "Real-time weather forecasting web app with dynamic location search and live meteorological metrics.",
    language: "JavaScript",
    topics: ["REST APIs", "Forecasting", "Frontend"],
    githubUrl: "https://github.com/sahil-khohari/Weather-App",
  },
];

// ----------------------------------------------------------------------------
// Certifications (16 verified credentials served from /public/attachments/certs)
// ----------------------------------------------------------------------------
export const certifications: Certification[] = [
  {
    id: "aws-saa",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    category: "Cloud & DevOps",
    issueDate: "Jul 2026",
    credentialId: "5ffb51c4cd8145d3be21e8fefe9f4ebb",
    credentialUrl:
      "/attachments/certs/aws-certified-solutions-architect-associate.pdf",
    featured: true,
  },
  {
    id: "fsp-aws-data-analytics",
    title: "AWS Data Analytics (Gold – 100%)",
    issuer: "FutureSkills Prime (NASSCOM)",
    category: "Cloud & DevOps",
    issueDate: "Nov 2026",
    credentialId: "FSP/2026/11/10532826",
    credentialUrl: "/attachments/certs/aws-data-analytics-fsp.pdf",
    featured: true,
  },
  {
    id: "futureskills-eda",
    title: "Exploratory Data Analysis (Gold)",
    issuer: "FutureSkills Prime (NASSCOM)",
    category: "AI & Data",
    issueDate: "Nov 2026",
    credentialId: "FSP/2026/11/10532952",
    credentialUrl: "/attachments/certs/exploratory-data-analysis.pdf",
    featured: true,
  },
  {
    id: "mponline-internship",
    title: "Advanced Software Engineering & Dev Internship",
    issuer: "MPOnline Limited",
    category: "Software Dev",
    issueDate: "Jul 2026",
    credentialId: "MPO/INT/26-27/07/2254/26052258",
    credentialUrl:
      "/attachments/certs/mponline-advanced-software-dev-internship.pdf",
    featured: true,
  },
  {
    id: "nptel-blockchain",
    title: "Blockchain and its Applications (Elite)",
    issuer: "NPTEL – IIT Kharagpur",
    category: "Software Dev",
    issueDate: "Apr 2025",
    credentialId: "NPTEL25CS08S647401882",
    credentialUrl:
      "/attachments/certs/blockchain-and-its-applications-nptel.pdf",
    featured: true,
  },
  {
    id: "google-foundations-cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Google (Coursera)",
    category: "Cybersecurity",
    issueDate: "Aug 2023",
    credentialId: "XFAN5LBPDGBD",
    credentialUrl:
      "/attachments/certs/foundations-of-cybersecurity-google.pdf",
    featured: true,
  },
  {
    id: "google-bits-and-bytes",
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google (Coursera)",
    category: "Cybersecurity",
    issueDate: "Dec 2024",
    credentialId: "XE8ALZINYS3B",
    credentialUrl:
      "/attachments/certs/bits-and-bytes-of-computer-networking-google.pdf",
    featured: false,
  },
  {
    id: "cognizant-agentic-ai",
    title: "Introduction to Agentic AI",
    issuer: "Cognizant Skillspring",
    category: "AI & Data",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/introduction-to-agentic-ai.pdf",
    featured: false,
  },
  {
    id: "cognizant-generative-ai",
    title: "Fundamentals of Generative AI",
    issuer: "Cognizant Skillspring",
    category: "AI & Data",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/fundamentals-of-generative-ai.pdf",
    featured: false,
  },
  {
    id: "cognizant-modern-ai",
    title: "Foundations of Modern AI",
    issuer: "Cognizant Skillspring",
    category: "AI & Data",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/foundations-of-modern-ai.pdf",
    featured: false,
  },
  {
    id: "cognizant-prompt-engineering",
    title: "Prompt Engineering Foundation",
    issuer: "Cognizant Skillspring",
    category: "AI & Data",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/prompt-engineering-foundation.pdf",
    featured: false,
  },
  {
    id: "cognizant-frontend-react",
    title: "Frontend React Engineer [101-BASIC]",
    issuer: "Cognizant Skillspring",
    category: "Software Dev",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/frontend-react-engineer.pdf",
    featured: false,
  },
  {
    id: "cognizant-github-copilot",
    title: "GitHub Copilot Fundamentals Virtual Training",
    issuer: "Cognizant Skillspring",
    category: "Cloud & DevOps",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/github-copilot-fundamentals.pdf",
    featured: false,
  },
  {
    id: "cognizant-itpm-agile",
    title: "ITPM – Introduction to Agile [101-Basics]",
    issuer: "Cognizant Skillspring",
    category: "Software Dev",
    issueDate: "Jul 2026",
    credentialUrl: "/attachments/certs/itpm-introduction-to-agile.pdf",
    featured: false,
  },
  {
    id: "vityarthi-aiml",
    title: "Fundamentals of AI and ML",
    issuer: "VITyarthi (VIT Bhopal University)",
    category: "AI & Data",
    issueDate: "Dec 2023",
    credentialId: "100618484274168018",
    credentialUrl:
      "/attachments/certs/fundamentals-of-ai-and-ml-vityarthi.pdf",
    featured: false,
  },
  {
    id: "vityarthi-java",
    title: "Programming in Java",
    issuer: "VITyarthi (VIT Bhopal University)",
    category: "Software Dev",
    issueDate: "Sep 2025",
    credentialId: "46IAO1BSaGYT",
    credentialUrl: "/attachments/certs/programming-in-java-vityarthi.pdf",
    featured: false,
  },

  /* ==========================================================================
   * TEMPLATE FOR ADDITIONAL CERTIFICATES
   * --------------------------------------------------------------------------
   * {
   *   id: "unique-cert-slug",
   *   title: "Certificate Full Title",
   *   issuer: "Issuing Organization",
   *   category: "Cloud & DevOps" | "Cybersecurity" | "AI & Data" | "Software Dev",
   *   issueDate: "MMM YYYY",           // optional, e.g., "Jan 2026"
   *   credentialId: "CRED-123456",     // optional
   *   credentialUrl: "/attachments/certs/...", // optional verification URL or file
   *   certificateImage: "/certs/...",  // optional preview image path in /public
   *   featured: false,                 // set true to highlight in featured row
   * },
   * ========================================================================== */
];

// ----------------------------------------------------------------------------
// Unified Export
// ----------------------------------------------------------------------------
export const portfolioData: PortfolioData = {
  personalInfo,
  achievements,
  skillCategories,
  projects,
  moreRepositories,
  certifications,
};
