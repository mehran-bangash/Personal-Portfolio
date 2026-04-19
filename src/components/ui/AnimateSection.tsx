"use client";
import { useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/utils";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
  variant?: "fadeUp" | "fadeIn" | "scale";
  once?: boolean;
}

export function AnimateSection({
  children,
  className,
  delay = 0,
  stagger = false,
  once = true,
}: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={stagger ? staggerContainer : fadeUpVariant}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimateItem({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div variants={fadeUpVariant} custom={delay} className={className}>
      {children}
    </motion.div>
  );
}
