import type {
  SiteConfig, NavItem, HeroStat, SkillCategory,
  Project, ProjectFilter, Experience, Certification,
  CertStat, Service, GithubStat, ContactInfo, SocialLink,
} from "@/types";
 
// ============================================================
// SITE CONFIG
// ============================================================
export const siteConfig: SiteConfig = {
  name: "Mehran Ali",
  title: "Mehran Ali — Flutter Developer & AI/ML Engineer",
  description:
    "Flutter Developer with production experience in cross-platform mobile development, AI/ML integration, and scalable architecture. Sub-100ms on-device inference. 95% process automation.",
  url: "https://mehranali.dev",
  email: "mehranbangash46@gmail.com",
  phone: "+92 334 7211033",
  location: "Islamabad, Pakistan",
  github: "https://github.com/mehran-bangash",
  linkedin: "https://linkedin.com/in/mehran-ali-bangash",
  keywords: [
    "Flutter Developer", "Mobile App Developer", "AI ML Integration",
    "Cross Platform", "TensorFlow Lite", "Firebase", "Islamabad Pakistan",
  ],
};
 
// ============================================================
// NAVIGATION
// ============================================================
export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
 
// ============================================================
// HERO
// ============================================================
export const heroTypingPhrases = [
  "Flutter Developer",
  "AI/ML Integrator",
  "Mobile Architect",
  "Cross-Platform Engineer",
];
 
// 3 manual stats only — "Projects Shipped" is fetched from GitHub API in HeroSection.tsx
export const heroStats: HeroStat[] = [
  { value: "2+",     label: "Years Experience",    numericTarget: 2,  suffix: "+" },
  { value: "95%",    label: "Process Improvement", numericTarget: 95, suffix: "%" },
  { value: "<100ms", label: "AI Inference Speed" },
];
 
// ============================================================
// SKILLS
// ============================================================
export const skillCategories: SkillCategory[] = [
  {
    id: "mobile",
    name: "Mobile",
    icon: "smartphone",
    color: "#06b6d4",
    skills: ["Flutter", "Dart", "MVVM Architecture", "Riverpod / Provider", "State Management"],
  },
  {
    id: "backend",
    name: "Backend & DB",
    icon: "database",
    color: "#6366f1",
    skills: ["Firebase (Auth, Firestore)", "Node.js", "REST APIs", "SQL / SQLite", "Realtime DB"],
  },
  {
    id: "ai",
    name: "AI / ML",
    icon: "brain",
    color: "#8b5cf6",
    skills: ["TensorFlow Lite", "On-Device Inference", "NLP", "Computer Vision", "Deep Learning"],
  },
  {
    id: "devops",
    name: "DevOps",
    icon: "terminal",
    color: "#10b981",
    skills: ["Docker", "Git / GitHub", "CI/CD Pipelines", "Agile / Scrum", "Android Studio"],
  },
  {
    id: "web",
    name: "Web",
    icon: "code",
    color: "#f59e0b",
    skills: ["HTML / CSS", "JavaScript", "Cloudinary API"],
  },
];
 
// ============================================================
// PROJECTS
// ============================================================
export const projectFilters: ProjectFilter[] = [
  { id: "all", label: "All Projects" },
  { id: "flutter", label: "Flutter" },
  { id: "ai", label: "AI & ML" },
  { id: "fullstack", label: "Full Stack" },
];
 
export const projects: Project[] = [
  {
    id: "ecoventure",
    name: "EcoVenture",
    category: "fullstack",
    badge: "AI & ML",
    description:
      "Offline-first STEM EdTech app for rural Pakistan schools. TFLite adaptive learning personalises each child's path in real time with zero cloud dependency.",
    longDescription:
      "Built for rural Pakistan schools with poor connectivity — 100% feature availability in zero-connectivity environments using local SQLite sync. Integrated TensorFlow Lite ML model for adaptive content difficulty.",
    tags: ["Flutter", "TFLite", "Node.js", "Firebase", "Docker", "SQLite"],
    featured: true,
    githubUrl: "https://github.com/mehran-bangash",
    liveUrl: "#",
    icon: "🌿",
    accentColor: "#10b981",
  },
  {
    id: "deepflow",
    name: "DeepFlow-AI",
    category: "ai",
    badge: "AI & ML",
    description:
      "On-device behavioural intelligence achieving sub-100ms real-time inference from user scroll patterns. Riverpod + MVVM with hot-swappable ML models.",
    tags: ["Flutter", "TFLite", "Riverpod", "MVVM", "NLP"],
    featured: false,
    githubUrl: "https://github.com/mehran-bangash",
    icon: "🧠",
    accentColor: "#8b5cf6",
  },
{
    id: "universal-fake-news-detector",
    name: "Universal Fake News Detector",
    category: "ai",
    badge: "AI & ML",
    description:
      "A production-grade, universal text classification pipeline utilizing an LSTM architecture combined with Stanford's Pre-trained GloVe Embeddings. It eliminates traditional dataset source biases to achieve a robust 94.7% validation accuracy. Designed to correctly classify linguistic structures across both international corporate news and highly localized regional accident headlines.",
    tags: ["Python", "TensorFlow", "NLP", "GloVe Embeddings", "LSTM", "Git LFS"],
    featured: true,
    githubUrl: "https://github.com/mehran-bangash/fake-news-detector",
    icon: "📰",
    accentColor: "#3b82f6",
  },
  {
    id: "sartaj",
    name: "Sartaj Inventory",
    category: "flutter",
    badge: "Flutter",
    description:
      "Cross-platform Flutter app replacing manual paper workflows. Automated PDF invoice generation cut per-transaction time by 95% — from 10 min to 30 sec.",
    tags: ["Flutter", "Firebase", "Firestore", "PDF Generation"],
    featured: false,
    githubUrl: "https://github.com/mehran-bangash",
    icon: "📦",
    accentColor: "#f59e0b",
  },
  {
    id: "weather",
    name: "Wink Weather",
    category: "flutter",
    badge: "Flutter",
    description:
      "Smart forecast app with live REST weather APIs, 7-day forecasts, clean MVVM separation, adaptive responsive layout, and CI/CD pipeline integration.",
    tags: ["Flutter", "MVVM", "REST APIs", "Provider", "CI/CD"],
    featured: false,
    githubUrl: "https://github.com/mehran-bangash",
    icon: "🌤",
    accentColor: "#06b6d4",
  },
  {
    id: "covid",
    name: "Covid-19 Tracker",
    category: "flutter",
    badge: "Flutter",
    description:
      "Live global health dashboard consuming public REST APIs. Optimised Provider-managed state reduced UI load latency by 150ms — 25% performance gain.",
    tags: ["Flutter", "REST APIs", "Provider"],
    featured: false,
    githubUrl: "https://github.com/mehran-bangash",
    icon: "📊",
    accentColor: "#ef4444",
  },
];
 
// ============================================================
// EXPERIENCE
// ============================================================
export const experiences: Experience[] = [
  {
    id: "demetronics",
    role: "Flutter Developer Intern",
    company: "Demetronics",
    type: "Internship",
    period: "Aug – Sep 2024",
    duration: "6 Weeks",
    stack: ["Flutter", "Firebase", "Clean Architecture", "Agile / Scrum"],
    bullets: [
      "Diagnosed and secured critical Firebase Firestore security rules in a live IoT water-monitoring system — closed active vulnerabilities with zero downtime, protecting real-time production data.",
      "Led migration of legacy codebase to Clean Architecture, enabling the team to ship 2+ new feature modules with zero regression — directly reduced production bug rate.",
      "Operated under live-system pressure within Agile sprint cycles, maintaining 100% uptime across all deployment windows.",
    ],
    accentColor: "#06b6d4",
  },
  {
    id: "sartaj",
    role: "Flutter Developer",
    company: "Sartaj Enterprises",
    type: "Freelance",
    period: "Oct 2024",
    duration: "1 Month",
    stack: ["Flutter", "Firebase", "Firestore", "PDF Generation"],
    bullets: [
      "Designed and shipped a cross-platform Flutter app replacing a fully manual paper-based inventory and invoicing workflow — delivered on schedule with zero post-launch defects.",
      "Automated PDF invoice generation, cutting per-transaction time from ~10 minutes to under 30 seconds — a 95% improvement with immediate measurable business impact.",
      "Built Firestore-backed unique-ID record system enabling instant retrieval of all historical transactions, supporting audit and compliance requirements.",
    ],
    accentColor: "#6366f1",
  },
];
 
// ============================================================
// CERTIFICATIONS
// ============================================================
export const certStats: CertStat[] = [
  { value: "3", label: "Total Certifications", icon: "award" },
  { value: "2+", label: "Years Certified", icon: "calendar" },
  { value: "2", label: "Tech Domains", icon: "star" },
  { value: "100%", label: "Mobile Focus", icon: "check-circle" },
];
 
export const certifications: Certification[] = [
  {
    id: "flutter",
    name: "Flutter Development",
    issuer: "Cross-Platform Mobile",
    date: "Certified",
    description:
      "Flutter & Dart cross-platform mobile development covering state management, architecture patterns, and Firebase integration.",
    featured: true,
    color: "#06b6d4",
    iconBg: "linear-gradient(135deg, #06b6d4, #0284c7)",
  },
  {
    id: "sql",
    name: "SQL Database",
    issuer: "Database Management",
    date: "Certified",
    description:
      "Relational database design, complex queries, optimisation, and SQLite integration with mobile applications.",
    featured: true,
    color: "#f59e0b",
    iconBg: "linear-gradient(135deg, #f59e0b, #ef4444)",
  },
  {
    id: "english",
    name: "English Language Proficiency",
    issuer: "Language Certificate",
    date: "Certified",
    description:
      "Professional English language proficiency for global development collaboration and client communication.",
    featured: false,
    color: "#10b981",
    iconBg: "linear-gradient(135deg, #10b981, #059669)",
  },
];
 
// ============================================================
// SERVICES
// ============================================================
export const services: Service[] = [
  {
    id: "flutter",
    name: "Flutter App Development",
    description:
      "Cross-platform iOS & Android apps with clean architecture and production-ready, maintainable code. From MVP to Play Store.",
    tags: ["Flutter Apps", "Cross-Platform", "MVVM Architecture", "Play Store Deploy"],
    gradient: "linear-gradient(135deg, #06b6d4, #0284c7)",
    icon: "smartphone",
  },
  {
    id: "ai",
    name: "AI / ML Integration",
    description:
      "On-device TensorFlow Lite models, NLP pipelines, and real-time inference — zero cloud dependency, fully GDPR-compliant.",
    tags: ["TFLite Models", "NLP", "Computer Vision", "On-Device AI"],
    gradient: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    icon: "brain",
  },
  {
    id: "firebase",
    name: "Firebase Backend",
    description:
      "Secure Auth, Firestore, Realtime DB, and production-grade security rules for scalable mobile backends.",
    tags: ["Firebase Auth", "Firestore", "Security Rules", "Real-time Sync"],
    gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
    icon: "shield",
  },
  {
    id: "architecture",
    name: "App Architecture",
    description:
      "Migrate legacy codebases to Clean Architecture — reduce bugs, improve team velocity, zero regression guaranteed.",
    tags: ["Clean Architecture", "Riverpod", "Code Review", "Refactoring"],
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    icon: "layers",
  },
];
 
// ============================================================
// GITHUB — all manual values (no API)
// ============================================================
export const githubStats: GithubStat[] = [
  { label: "Stars Earned", value: 4,   icon: "star",         color: "#f59e0b" },
  { label: "Repositories", value: 18,  icon: "git-branch",   color: "#06b6d4" },
  { label: "Total Forks",  value: 2,   icon: "git-fork",     color: "#10b981" },
  { label: "Followers",    value: 2,   icon: "users",        color: "#8b5cf6" },
  { label: "Following",    value: 3,   icon: "trending-up",  color: "#ef4444" },
  { label: "Days Active",  value: 341, icon: "calendar",     color: "#6366f1" },
];
 
// ============================================================
// CONTACT
// ============================================================
export const contactInfo: ContactInfo[] = [
  {
    icon: "mail",
    label: "Email",
    value: "mehranbangash46@gmail.com",
    href: "mailto:mehranbangash46@gmail.com",
  },
  {
    icon: "phone",
    label: "Phone",
    value: "+92 334 7211033",
    href: "tel:+923347211033",
  },
  {
    icon: "map-pin",
    label: "Location",
    value: "Islamabad, Pakistan",
  },
  {
    icon: "github",
    label: "GitHub",
    value: "github.com/mehran-bangash",
    href: "https://github.com/mehran-bangash",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "mehran-ali-bangash",
    href: "https://linkedin.com/in/mehran-ali-bangash",
  },
];
 
export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/mehran-bangash", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/mehran-ali-bangash", icon: "linkedin" },
  { name: "Email", href: "mailto:mehranbangash46@gmail.com", icon: "mail" },
];
 
// ============================================================
// FOOTER QUICK LINKS
// ============================================================
export const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];