import type { Metadata } from "next";
import { ProjectsPageClient } from "./ProjectsPageClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Projects — ${siteConfig.name}`,
  description: "Production Flutter apps with AI/ML integration, Firebase backends, and clean architecture.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
