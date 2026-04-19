"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, MapPin, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedOrbs } from "@/components/ui/AnimatedOrbs";
import { siteConfig } from "@/config/site";
import { fadeUpVariant, slideInLeftVariant, slideInRightVariant } from "@/utils";

const contactDetails = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: siteConfig.location },
];

export function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1117]" />
      <AnimatedOrbs variant="indigo" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-500/4 blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader label="Who I Am" title="About" highlight="Me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Photo + Contact */}
          <motion.div
            variants={slideInLeftVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Photo */}
            <div className="flex justify-center lg:justify-start mb-8">
              <div className="animated-border w-[220px] h-[220px]">
                <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-transparent bg-[#0d1117]">
                  <Image
                    src="/images/mehran.jpg"
                    alt="Mehran Ali"
                    width={220}
                    height={220}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-4 tracking-wide">
                Contact Information
              </h3>
              <div className="flex flex-col gap-3">
                {contactDetails.map((item, i) => (
                  <motion.div
                    key={item.label}
                    variants={fadeUpVariant}
                    custom={0.2 + i * 0.1}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-white/6 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-200 group card-shimmer"
                      >
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                          <item.icon size={14} className="text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 leading-none mb-0.5">{item.label}</p>
                          <p className="text-sm text-slate-300 font-medium">{item.value}</p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-white/6">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                          <item.icon size={14} className="text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 leading-none mb-0.5">{item.label}</p>
                          <p className="text-sm text-slate-300 font-medium">{item.value}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Bio + Education */}
          <motion.div
            variants={slideInRightVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <h3 className="text-xl font-bold text-slate-100 mb-5">Who I Am</h3>
            <div className="space-y-4 text-slate-400 text-base leading-relaxed mb-8">
              <p>
                I'm a <span className="text-cyan-400 font-semibold">Flutter Developer</span> with hands-on production experience in cross-platform mobile development, AI/ML integration, and scalable architecture. I specialise in building apps that solve real problems — from offline-first EdTech for rural Pakistan to sub-100ms on-device AI inference.
              </p>
              <p>
                My work at Demetronics involved securing live IoT systems with zero downtime and migrating legacy codebases to Clean Architecture. At Sartaj Enterprises I automated invoice workflows that cut processing time by 95% — from 10 minutes to under 30 seconds.
              </p>
              <p>
                I bring a unique combination of academic rigour and real production experience. Every project I take on is driven by measurable outcomes, clean code principles, and user impact.
              </p>
            </div>

            {/* Education card */}
            <motion.div
              variants={fadeUpVariant}
              custom={0.4}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="p-5 rounded-2xl bg-[#111827] border border-white/6 hover:border-cyan-500/20 transition-all duration-300 card-shimmer"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-cyan-500 tracking-widest uppercase mb-1">Education</p>
                  <p className="text-base font-bold text-slate-100">BSc Information Technology</p>
                  <p className="text-sm text-cyan-400 font-medium">Air University, Islamabad</p>
                  <p className="text-xs text-slate-500 mt-1">Expected July 2026</p>
                </div>
              </div>
            </motion.div>

            {/* Quick stats row */}
            <div className="grid grid-cols-3 gap-3 mt-5">
              {[
                { val: "2+", label: "Years Exp." },
                { val: "95%", label: "Automation" },
                { val: "<100ms", label: "AI Speed" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={fadeUpVariant}
                  custom={0.5 + i * 0.1}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  className="text-center p-3 rounded-xl bg-[#111827] border border-white/6 hover:border-cyan-500/20 transition-all"
                >
                  <div className="text-lg font-bold text-gradient">{s.val}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
