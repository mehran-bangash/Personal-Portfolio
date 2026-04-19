"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedOrbs } from "@/components/ui/AnimatedOrbs";
import { projects, projectFilters } from "@/config/site";
import { useUIStore } from "@/store/ui";
import { fadeUpVariant, scaleInVariant } from "@/utils";
import type { Project } from "@/types";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      variants={scaleInVariant}
      custom={index * 0.07}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative rounded-2xl bg-[#111827] border border-white/6 hover:border-white/15 overflow-hidden card-shimmer transition-all duration-300"
      style={project.featured ? { borderColor: `${project.accentColor}30` } : {}}
    >
      {/* Top accent */}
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
        {/* Category badge */}
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: project.accentColor }}
          />
          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500">
            {project.badge}
          </span>
        </div>

        {/* Icon + Name */}
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border"
            style={{
              background: `${project.accentColor}15`,
              borderColor: `${project.accentColor}30`,
            }}
          >
            {project.icon}
          </div>
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors pt-1.5">
            {project.name}
          </h3>
        </div>

        <p className="text-sm text-slate-400 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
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

        {/* Buttons */}
        <div className="flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0d1117] border border-white/8 text-slate-300 hover:text-white hover:border-white/20 text-xs font-semibold transition-all"
              style={{
                background: `${project.accentColor}15`,
                borderColor: `${project.accentColor}30`,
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

export function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { projectFilter, setProjectFilter } = useUIStore();

  const filtered = projects.filter(
    (p) => projectFilter === "all" || p.category === projectFilter
  );

  return (
    <section id="projects" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#070b14]" />
      <AnimatedOrbs variant="indigo" />
      <div className="absolute top-1/3 right-0 w-[350px] h-[350px] rounded-full bg-indigo-500/4 blur-[80px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="My Work"
          title="Projects"
          highlight="Portfolio"
          subtitle="Production-grade mobile apps showcasing Flutter, AI/ML, Firebase, and clean architecture"
        />

        {/* Filter tabs */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0.1}
          className="flex items-center justify-center flex-wrap gap-3 mb-10"
        >
          {projectFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setProjectFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full text-[13px] font-semibold border transition-all duration-200 ${
                projectFilter === filter.id
                  ? "bg-[#0d1117] text-white border-white/15 shadow-lg"
                  : "bg-transparent text-slate-400 border-white/8 hover:text-slate-200 hover:border-white/15"
              }`}
              style={
                projectFilter === filter.id
                  ? { borderColor: "rgba(6,182,212,0.4)", color: "#06b6d4", background: "rgba(6,182,212,0.08)" }
                  : {}
              }
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
