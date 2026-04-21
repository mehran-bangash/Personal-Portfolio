"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedOrbs } from "@/components/ui/AnimatedOrbs";
import { experiences } from "@/config/site";
import { fadeUpVariant, slideInLeftVariant } from "@/utils";

export function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1117]" />
      <AnimatedOrbs variant="cyan" />
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] rounded-full bg-cyan-500/4 blur-[80px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader label="Career" title="Professional" highlight="Experience" />

        <div className="text-center mb-12">
          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            With 2 years of experience in Flutter development and AI/ML integration, I've worked on production applications, 
            automated processes, and delivered scalable solutions across mobile and cross-platform projects.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 via-indigo-500 to-transparent hidden md:block"
          />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                variants={slideInLeftVariant}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={i * 0.2}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: i * 0.2 + 0.3, type: "spring" }}
                  className="absolute left-0 top-6 w-12 h-12 rounded-xl hidden md:flex items-center justify-center border-2 z-10"
                  style={{
                    background: `${exp.accentColor}15`,
                    borderColor: `${exp.accentColor}40`,
                  }}
                >
                  <Briefcase size={16} style={{ color: exp.accentColor }} />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="rounded-2xl bg-[#111827] border border-white/6 hover:border-white/12 p-6 overflow-hidden card-shimmer transition-all duration-300"
                  style={{ borderLeft: `3px solid ${exp.accentColor}` }}
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-100">{exp.role}</h3>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: exp.accentColor }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5 text-xs text-slate-400 bg-[#0d1117] border border-white/8 px-3 py-1.5 rounded-full">
                        <Calendar size={11} />
                        {exp.period}
                      </span>
                      <span className="text-xs text-slate-500 bg-[#0d1117] border border-white/8 px-3 py-1.5 rounded-full">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {/* Stack badges */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 rounded-lg border text-slate-400"
                        style={{
                          background: `${exp.accentColor}10`,
                          borderColor: `${exp.accentColor}25`,
                          color: exp.accentColor,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3">
                    {exp.bullets.map((bullet, bi) => (
                      <motion.li
                        key={bi}
                        initial={{ opacity: 0, x: -12 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.2 + bi * 0.08 + 0.4 }}
                        className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed"
                      >
                        <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5" style={{ color: exp.accentColor }} />
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
