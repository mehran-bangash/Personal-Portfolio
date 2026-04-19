"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Zap } from "lucide-react";
import { projects, projectFilters } from "@/config/site";
import { useUIStore } from "@/store/ui";
import { scaleInVariant, fadeUpVariant } from "@/utils";
import type { Project } from "@/types";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      variants={scaleInVariant}
      custom={index * 0.07}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative rounded-2xl bg-[#111827] border border-white/6 hover:border-white/15 overflow-hidden card-shimmer transition-all duration-300"
      style={project.featured ? { borderColor: `${project.accentColor}30` } : {}}
    >
      <div
        className="h-[2px] w-full"
        style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)` }}
      />

      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0d1117] border border-white/10 text-[10px] font-semibold text-slate-300">
          <Zap size={9} className="text-yellow-400" />
          Featured
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: project.accentColor }} />
          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500">
            {project.badge}
          </span>
        </div>

        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border"
            style={{ background: `${project.accentColor}15`, borderColor: `${project.accentColor}30` }}
          >
            {project.icon}
          </div>
          <h3 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors pt-2">
            {project.name}
          </h3>
        </div>

        <p className="text-[13px] text-slate-400 leading-relaxed mb-4">
          {project.longDescription ?? project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-[#0d1117] border border-white/6 text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: `${project.accentColor}15`,
                borderColor: `${project.accentColor}30`,
                border: "1px solid",
                color: project.accentColor,
              }}
            >
              <ExternalLink size={12} />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0d1117] border border-white/8 text-slate-400 hover:text-white hover:border-white/20 text-xs font-semibold transition-all"
            >
              <Github size={12} />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsPageClient() {
  const { projectFilter, setProjectFilter } = useUIStore();
  const filtered = projects.filter(
    (p) => projectFilter === "all" || p.category === projectFilter
  );

  return (
    <main className="min-h-screen bg-[#070b14]">
      {/* Header */}
      <div className="relative section-padding pb-12 overflow-hidden border-b border-white/6">
        <div className="absolute inset-0 mesh-bg grid-bg" />
        <div className="container-custom relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[11px] font-mono text-cyan-500 tracking-[3px] uppercase mb-3">My Work</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-50 mb-4">
              All <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-slate-400 max-w-xl leading-relaxed">
              Production-grade Flutter apps with AI/ML integration, Firebase backends, and clean architecture.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-3 mt-8"
          >
            {projectFilters.map((f) => (
              <button
                key={f.id}
                onClick={() => setProjectFilter(f.id)}
                className="px-5 py-2 rounded-full text-[13px] font-semibold border transition-all duration-200"
                style={
                  projectFilter === f.id
                    ? { borderColor: "rgba(6,182,212,0.4)", color: "#06b6d4", background: "rgba(6,182,212,0.08)" }
                    : { borderColor: "rgba(255,255,255,0.08)", color: "#64748b" }
                }
              >
                {f.label}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Grid */}
      <div className="container-custom section-padding pt-12">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
