"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, GitBranch, GitFork, Users, TrendingUp, Calendar, Github } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCountUp } from "@/hooks/useCountUp";
import { fadeUpVariant, staggerContainer } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  star: Star,
  "git-branch": GitBranch,
  "git-fork": GitFork,
  users: Users,
  "trending-up": TrendingUp,
  calendar: Calendar,
};

export type GitHubStatCard = {
  label: string;
  value: number;
  icon: string;
  color: string;
};

function GhStatCard({
  stat,
  index,
  animate,
}: {
  stat: GitHubStatCard;
  index: number;
  animate: boolean;
}) {
  const { count } = useCountUp(stat.value, 1400, animate);
  const Icon = iconMap[stat.icon] ?? Star;

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index * 0.08}
      whileHover={{ y: -5, transition: { duration: 0.22 } }}
      className="group relative rounded-2xl bg-[#111827] border border-white/6 hover:border-white/12 p-5 flex flex-col gap-3 card-shimmer transition-all duration-300 overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
        style={{ background: stat.color }}
      />

      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center relative z-10"
        style={{ background: `${stat.color}22` }}
      >
        <Icon size={20} style={{ color: stat.color }} />
      </div>
      <div className="relative z-10">
        <div className="text-3xl font-extrabold text-slate-100">{count}</div>
        <div className="text-sm text-slate-400 mt-0.5">{stat.label}</div>
      </div>
    </motion.div>
  );
}

export function GithubSectionClient({
  stats,
  githubUrl,
}: {
  stats: GitHubStatCard[];
  githubUrl: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="github" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1117]" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="Open Source"
          title="GitHub"
          highlight="Activity"
          subtitle="My coding journey and contributions to the open-source community"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 mb-10"
        >
          {stats.map((stat, i) => (
            <GhStatCard key={stat.label} stat={stat} index={i} animate={inView} />
          ))}
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0.6}
          className="flex justify-center"
        >
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#111827] border border-white/8 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-300 hover:text-white font-semibold transition-all duration-300 group"
          >
            <Github size={20} className="group-hover:text-cyan-400 transition-colors" />
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
