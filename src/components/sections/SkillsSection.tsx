"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Smartphone, Database, Brain, Terminal, Code2,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedOrbs } from "@/components/ui/AnimatedOrbs";
import { skillCategories } from "@/config/site";
import { fadeUpVariant, staggerContainer } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  smartphone: Smartphone,
  database: Database,
  brain: Brain,
  terminal: Terminal,
  code: Code2,
};

const colorMap: Record<string, string> = {
  "#06b6d4": "from-cyan-500/20 to-cyan-600/10 border-cyan-500/20 text-cyan-400 hover:border-cyan-500/40",
  "#6366f1": "from-indigo-500/20 to-indigo-600/10 border-indigo-500/20 text-indigo-400 hover:border-indigo-500/40",
  "#8b5cf6": "from-violet-500/20 to-violet-600/10 border-violet-500/20 text-violet-400 hover:border-violet-500/40",
  "#10b981": "from-emerald-500/20 to-emerald-600/10 border-emerald-500/20 text-emerald-400 hover:border-emerald-500/40",
  "#f59e0b": "from-amber-500/20 to-amber-600/10 border-amber-500/20 text-amber-400 hover:border-amber-500/40",
};

export function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#070b14]" />
      <AnimatedOrbs variant="cyan" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-cyan-500/4 blur-[80px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="What I Know"
          title="Technical"
          highlight="Skills"
          subtitle="Expertise across multiple mobile and software technology domains"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? Code2;
            const colorClass = colorMap[cat.color] ?? colorMap["#06b6d4"];

            return (
              <motion.div
                key={cat.id}
                variants={fadeUpVariant}
                custom={i * 0.08}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`relative rounded-2xl bg-[#111827] border transition-all duration-300 p-5 card-shimmer group cursor-default ${colorClass.split(" ").filter(c => c.startsWith("border") || c.startsWith("hover")).join(" ")} border`}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-60"
                  style={{ background: cat.color }}
                />

                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorClass.split(" ").slice(0, 2).join(" ")} border ${colorClass.split(" ")[2]} flex items-center justify-center mb-4`}
                >
                  <Icon size={18} className={colorClass.split(" ")[3]} />
                </div>

                <h3 className="text-base font-bold text-slate-200 mb-4">{cat.name}</h3>

                <ul className="space-y-2.5">
                  {cat.skills.map((skill, si) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.08 + si * 0.06 + 0.2 }}
                      className="flex items-center gap-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: cat.color }}
                      />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
