"use client";
import { motion } from "framer-motion";

interface OrbProps {
  variant?: "cyan" | "indigo" | "violet" | "mixed";
}

export function AnimatedOrbs({ variant = "mixed" }: OrbProps) {
  const orbs =
    variant === "cyan"
      ? [
          { color: "rgba(6,182,212,0.07)", w: 400, h: 400, top: "-100px", left: "-80px", delay: 0 },
          { color: "rgba(6,182,212,0.04)", w: 280, h: 280, bottom: "-60px", right: "-40px", delay: 3 },
        ]
      : variant === "indigo"
      ? [
          { color: "rgba(99,102,241,0.07)", w: 380, h: 380, top: "-80px", right: "-60px", delay: 0 },
          { color: "rgba(139,92,246,0.05)", w: 260, h: 260, bottom: "-50px", left: "-30px", delay: 4 },
        ]
      : variant === "violet"
      ? [
          { color: "rgba(139,92,246,0.07)", w: 360, h: 360, top: "-70px", left: "-50px", delay: 0 },
          { color: "rgba(99,102,241,0.05)", w: 240, h: 240, bottom: "-60px", right: "-40px", delay: 5 },
        ]
      : [
          { color: "rgba(6,182,212,0.06)", w: 400, h: 400, top: "-100px", left: "-80px", delay: 0 },
          { color: "rgba(99,102,241,0.05)", w: 320, h: 320, bottom: "-60px", right: "-60px", delay: 3 },
          { color: "rgba(139,92,246,0.04)", w: 200, h: 200, top: "40%", right: "10%", delay: 6 },
        ];

  return (
    <>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            background: orb.color,
            width: orb.w,
            height: orb.h,
            filter: "blur(80px)",
            top: (orb as any).top,
            left: (orb as any).left,
            bottom: (orb as any).bottom,
            right: (orb as any).right,
          }}
          animate={{
            scale: [1, 1.12, 0.95, 1],
            opacity: [0.7, 1, 0.8, 0.7],
            x: [0, 20, -15, 0],
            y: [0, -15, 10, 0],
          }}
          transition={{
            duration: 12 + orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}
    </>
  );
}
