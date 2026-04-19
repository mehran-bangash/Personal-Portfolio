"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Calendar, Star, CheckCircle, Smartphone, Database, Shield } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications, certStats } from "@/config/site";
import { fadeUpVariant, staggerContainer } from "@/utils";

const statIconMap: Record<string, React.ElementType> = {
  award: Award, calendar: Calendar, star: Star, "check-circle": CheckCircle,
};

const certIconMap: Record<string, React.ElementType> = {
  flutter: Smartphone, sql: Database, english: Shield,
};

export function CertificationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#070b14]" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-violet-500/4 blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="Credentials"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Professional certifications validating expertise in mobile development and databases"
        />

        {/* Stats row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {certStats.map((s, i) => {
            const Icon = statIconMap[s.icon] ?? Award;
            return (
              <motion.div
                key={s.label}
                variants={fadeUpVariant}
                custom={i * 0.08}
                whileHover={{ y: -4 }}
                className="text-center p-5 rounded-2xl bg-cyan-500/6 border border-cyan-500/15 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <Icon size={24} className="text-cyan-400 mx-auto mb-3" />
                <div className="text-2xl font-extrabold text-slate-100">{s.value}</div>
                <div className="text-xs text-slate-400 mt-1">{s.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="text-center text-sm font-semibold text-slate-300 mb-6">Featured Certifications</p>

        {/* Cert cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {certifications.map((cert, i) => {
            const Icon = certIconMap[cert.id] ?? Award;
            return (
              <motion.div
                key={cert.id}
                variants={fadeUpVariant}
                custom={i * 0.1}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="relative group rounded-2xl bg-[#111827] border border-white/6 hover:border-white/15 p-6 overflow-hidden card-shimmer transition-all duration-300"
                style={cert.featured ? { borderColor: `${cert.color}25` } : {}}
              >
                {cert.featured && (
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-[10px] font-bold text-white"
                    style={{ background: "#f59e0b" }}>
                    Featured
                  </div>
                )}

                {/* Top line */}
                <div className="h-[2px] absolute top-0 left-0 right-0 rounded-t-2xl opacity-70"
                  style={{ background: cert.iconBg }} />

                <div className="flex items-start gap-4 mt-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    style={{ background: cert.iconBg }}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-xs font-semibold mt-0.5" style={{ color: cert.color }}>
                      {cert.issuer}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{cert.date}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mt-4">{cert.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
