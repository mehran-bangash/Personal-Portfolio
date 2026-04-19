"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Smartphone, Brain, Shield, Layers } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedOrbs } from "@/components/ui/AnimatedOrbs";
import { services } from "@/config/site";
import { fadeUpVariant, staggerContainer } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  smartphone: Smartphone,
  brain: Brain,
  shield: Shield,
  layers: Layers,
};

export function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1117]" />
      <AnimatedOrbs variant="mixed" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/4 blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="What I Offer"
          title="Services I"
          highlight="Provide"
          subtitle="From concept to deployment — production-ready mobile solutions tailored to your needs"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((svc, i) => {
            const Icon = iconMap[svc.icon] ?? Smartphone;
            return (
              <motion.div
                key={svc.id}
                variants={fadeUpVariant}
                custom={i * 0.1}
                whileHover={{ y: -8, transition: { duration: 0.28 } }}
                className="group relative rounded-2xl bg-[#111827] border border-white/6 hover:border-white/12 p-6 overflow-hidden card-shimmer transition-all duration-300"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${svc.gradient.split(",")[1]?.trim().split(")")[0]}15 0%, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
                  style={{ background: svc.gradient }}
                >
                  <Icon size={24} className="text-white" />
                </div>

                <h3 className="text-lg font-bold text-slate-100 mb-3 group-hover:text-white transition-colors">
                  {svc.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {svc.description}
                </p>

                <ul className="space-y-2">
                  {svc.tags.map((tag, ti) => (
                    <motion.li
                      key={tag}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.1 + ti * 0.05 + 0.3 }}
                      className="flex items-center gap-2 text-[12px] text-slate-400"
                    >
                      <span className="w-1 h-1 rounded-full bg-cyan-500/60" />
                      {tag}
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
