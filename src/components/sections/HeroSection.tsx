"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, MapPin } from "lucide-react";
import { heroStats, heroTypingPhrases } from "@/config/site";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { useCountUp } from "@/hooks/useCountUp";
import { fadeUpVariant } from "@/utils";

// ============================================================
// PARTICLES BACKGROUND
// ============================================================
function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; r: number; vx: number; vy: number; alpha: number };
    const particles: P[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      alpha: Math.random() * 0.45 + 0.12,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6,182,212,${0.07 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6,182,212,${p.alpha})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
    />
  );
}

// ============================================================
// STAT ITEM — used for each of the 4 bottom stats
// ============================================================
type StatShape = {
  value: string;
  label: string;
  numericTarget?: number;
  suffix?: string;
};

function StatItem({ stat, index, total }: { stat: StatShape; index: number; total: number }) {
  const numeric = stat.numericTarget ?? null;
  const { count } = useCountUp(numeric ?? 0, 1600);

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={0.6 + index * 0.1}
      className={`text-center px-5 md:px-8 ${
        index < total - 1 ? "border-r border-white/8" : ""
      }`}
    >
      <div className="text-2xl md:text-3xl font-extrabold text-gradient leading-none">
        {numeric !== null ? `${count}${stat.suffix ?? ""}` : stat.value}
      </div>
      <div className="text-xs md:text-sm text-slate-500 mt-1.5 whitespace-nowrap">
        {stat.label}
      </div>
    </motion.div>
  );
}

// ============================================================
// HERO SECTION
// ============================================================
export function HeroSection() {
  const typed = useTypingEffect(heroTypingPhrases);

  // ── Projects Shipped: fetched from GitHub API ──────────────
  const [projectsCount, setProjectsCount] = useState(18); // fallback default

  useEffect(() => {
    fetch("/api/projects-count")
      .then((r) => r.json())
      .then((data) => {
        if (typeof data.count === "number") {
          setProjectsCount(data.count);
        }
      })
      .catch(() => {
        // keep fallback value 18 on any error
      });
  }, []);

  // ── Build the 4 stats: 3 manual + 1 from GitHub API ────────
  const allStats: StatShape[] = [
    heroStats[0], // Years Experience   — manual from site.ts
    {
      value: `${projectsCount}+`,
      label: "Projects Published",
      numericTarget: projectsCount,
      
    },             // ← GitHub API (repo count)
    heroStats[1], // Process Improvement — manual from site.ts
    heroStats[2], // AI Inference Speed  — manual from site.ts
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-4"
    >
      <ParticlesCanvas />
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-[-100px] left-[-60px] w-[420px] h-[420px] rounded-full bg-cyan-500/6 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[-60px] right-[-40px] w-[340px] h-[340px] rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none" />

      <div className="container-custom relative z-10 flex flex-col items-center text-center">

        {/* ── Photo ── */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.05}
          className="mb-10"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative inline-block mx-auto"
            style={{ padding: "0 80px" }}
          >
            <div className="animated-border w-[150px] h-[150px] md:w-[168px] md:h-[168px] mx-auto">
              <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-transparent bg-[#070b14]">
                <Image
                  src="/images/mehran.jpg"
                  alt="Mehran Ali"
                  width={168}
                  height={168}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="absolute bottom-2 right-[80px] translate-x-1/2 w-4 h-4 rounded-full bg-green-400 border-[3px] border-[#070b14] status-dot" />

            {/* Tag TOP-RIGHT */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute top-0 right-0 bg-[#111827] border border-white/12 rounded-xl px-3 py-1.5 text-[12px] font-mono text-cyan-400 shadow-card whitespace-nowrap"
            >
              flutter dev
            </motion.div>

            {/* Tag BOTTOM-LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute bottom-0 left-0 bg-[#111827] border border-white/12 rounded-xl px-3 py-1.5 text-[12px] font-mono text-indigo-400 shadow-card whitespace-nowrap"
            >
              ai/ml engineer
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── Available badge ── */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.15}
          className="inline-flex items-center gap-2 mb-7 px-5 py-2.5 rounded-full bg-cyan-500/8 border border-cyan-500/20 text-cyan-400 text-sm font-medium"
        >
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
          </span>
          <span>Available for new opportunities</span>
          <span className="flex items-center gap-1 text-cyan-500/60 border-l border-cyan-500/20 pl-3 ml-1">
            <MapPin size={12} />
            <span>Islamabad, PK</span>
          </span>
        </motion.div>

        {/* ── Greeting ── */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="text-cyan-500 text-base md:text-lg font-mono tracking-widest mb-3"
        >
          Hello, I&apos;m
        </motion.p>

        {/* ── Name ── */}
        <motion.h1
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-slate-50 leading-none mb-5"
        >
          Mehran Ali
        </motion.h1>

        {/* ── Typing effect ── */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="flex items-center justify-center gap-1 text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-300 mb-6 min-h-[48px]"
        >
          <span>{typed}</span>
          <span className="typing-cursor" />
        </motion.div>

        {/* ── Bio ── */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="text-slate-400 text-base md:text-lg max-w-[620px] leading-relaxed mb-10"
        >
          Flutter Developer with hands-on production experience in cross-platform mobile
          development, AI/ML integration, and scalable architecture.
          Sub-100ms on-device inference · 95% process automation · Zero-downtime deployments.
        </motion.p>

        {/* ── CTA Buttons ── */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
          custom={0.55}
          className="flex items-center justify-center gap-4 flex-wrap mb-16"
        >
          <motion.a
            href="/Mehran_Ali_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(6,182,212,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-bold text-base shadow-cyan-md"
          >
            <Download size={17} />
            Download Resume
          </motion.a>
          <motion.button
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-full border border-cyan-500/30 text-cyan-400 font-bold text-base hover:bg-cyan-500/8 hover:border-cyan-500/50 transition-all"
          >
            View Projects <ArrowRight size={17} />
          </motion.button>
        </motion.div>

        {/* ── 4 Stats (3 manual + 1 GitHub API) ── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="flex items-center justify-center flex-wrap border-t border-white/6 pt-10 w-full"
        >
          {allStats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} total={allStats.length} />
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-slate-600 font-mono tracking-[3px]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-cyan-500/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}