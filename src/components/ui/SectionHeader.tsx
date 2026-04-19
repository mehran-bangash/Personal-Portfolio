"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { fadeUpVariant } from "@/utils";

interface Props {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({ label, title, highlight, subtitle, align = "center" }: Props) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const isCenter = align === "center";

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={`mb-14 ${isCenter ? "text-center" : ""}`}
    >
      {label && (
        <motion.p
          variants={fadeUpVariant}
          custom={0}
          className="text-xs md:text-sm font-mono tracking-[3px] text-cyan-500 uppercase mb-3"
        >
          {label}
        </motion.p>
      )}

      <motion.h2
        variants={fadeUpVariant}
        custom={0.1}
        className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-100"
      >
        {title}{" "}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </motion.h2>

      {/* Animated underline */}
      <motion.div
        variants={fadeUpVariant}
        custom={0.2}
        className={`mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 ${isCenter ? "mx-auto" : ""}`}
      />

      {subtitle && (
        <motion.p
          variants={fadeUpVariant}
          custom={0.3}
          className="mt-5 text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
