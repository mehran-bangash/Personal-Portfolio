// ============================================================
// TYPES — Single source of truth for all data shapes
// ============================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
  numericTarget?: number;
  suffix?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  badge: string;
  description: string;
  longDescription?: string;
  tags: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  icon: string;
  accentColor: string;
}

export type ProjectCategory = "all" | "flutter" | "ai" | "fullstack";

export interface ProjectFilter {
  id: ProjectCategory;
  label: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  stack: string[];
  bullets: string[];
  accentColor: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  description: string;
  featured: boolean;
  color: string;
  iconBg: string;
}

export interface CertStat {
  value: string;
  label: string;
  icon: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  tags: string[];
  gradient: string;
  icon: string;
}

export interface GithubStat {
  label: string;
  value: number;
  icon: string;
  color: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href?: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  keywords: string[];
}
