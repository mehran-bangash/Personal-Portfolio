import type { Metadata } from "next";
import { BlogPageClient } from "./BlogPageClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Blog — ${siteConfig.name}`,
  description: "Thoughts on Flutter development, AI/ML integration, mobile architecture, and building production apps.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
