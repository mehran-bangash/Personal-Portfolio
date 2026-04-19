import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Offline-First Flutter Apps with SQLite",
    excerpt:
      "How I architected EcoVenture to work 100% without internet — the patterns, trade-offs, and lessons learned from deploying to rural Pakistan schools.",
    date: "2024-12-10",
    readTime: "8 min read",
    tags: ["Flutter", "SQLite", "Architecture"],
    slug: "offline-first-flutter-sqlite",
  },
  {
    id: "2",
    title: "On-Device AI with TensorFlow Lite: Sub-100ms Inference",
    excerpt:
      "A deep dive into deploying TFLite models directly on mobile — achieving sub-100ms real-time inference with zero cloud dependency and full GDPR compliance.",
    date: "2024-11-18",
    readTime: "10 min read",
    tags: ["TensorFlow Lite", "AI/ML", "Flutter"],
    slug: "on-device-ai-tflite-flutter",
  },
  {
    id: "3",
    title: "Riverpod + MVVM: The Architecture That Scales",
    excerpt:
      "Why I switched from Provider to Riverpod, how MVVM separates concerns cleanly, and the exact folder structure I use on every production Flutter project.",
    date: "2024-10-25",
    readTime: "7 min read",
    tags: ["Flutter", "Riverpod", "MVVM"],
    slug: "riverpod-mvvm-architecture",
  },
  {
    id: "4",
    title: "Securing Firebase Firestore in Production — Zero Downtime",
    excerpt:
      "How I diagnosed and patched critical Firestore security rule vulnerabilities on a live IoT system while maintaining 100% uptime during Agile sprint cycles.",
    date: "2024-09-30",
    readTime: "6 min read",
    tags: ["Firebase", "Security", "DevOps"],
    slug: "firebase-firestore-security-production",
  },
  {
    id: "5",
    title: "PDF Generation in Flutter: Automating Business Workflows",
    excerpt:
      "From a 10-minute manual invoice process to 30 seconds — how I built a Firestore-backed PDF generation system that cut processing time by 95%.",
    date: "2024-09-05",
    readTime: "5 min read",
    tags: ["Flutter", "Firebase", "Automation"],
    slug: "flutter-pdf-generation-automation",
  },
  {
    id: "6",
    title: "Clean Architecture Migration: Zero Regression in 6 Weeks",
    excerpt:
      "A practical guide to migrating a legacy Flutter codebase to Clean Architecture mid-sprint — the strategy, the pitfalls, and how we shipped 2 new modules with zero bugs.",
    date: "2024-08-20",
    readTime: "9 min read",
    tags: ["Flutter", "Clean Architecture", "Refactoring"],
    slug: "clean-architecture-migration-flutter",
  },
];

export const tagColors: Record<string, string> = {
  Flutter: "#06b6d4",
  SQLite: "#10b981",
  Architecture: "#6366f1",
  "TensorFlow Lite": "#8b5cf6",
  "AI/ML": "#8b5cf6",
  Riverpod: "#06b6d4",
  MVVM: "#6366f1",
  Firebase: "#f59e0b",
  Security: "#ef4444",
  DevOps: "#10b981",
  Automation: "#f59e0b",
  "Clean Architecture": "#6366f1",
  Refactoring: "#10b981",
};
