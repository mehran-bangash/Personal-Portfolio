"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Menu, X, Download, Sun, Moon } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";
import { useUIStore } from "@/store/ui";
import { scrollToSection } from "@/utils";

export function Navbar() {
  const { isNavOpen, setNavOpen, activeSection } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Apply dark/light class to <html>
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove("light");
    } else {
      html.classList.add("light");
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setNavOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#070b14]/92 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-[70px]">

            {/* Logo */}
            <motion.button
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-cyan-sm group-hover:shadow-cyan-md transition-shadow">
                MA
              </div>
              <span className="hidden sm:block font-bold text-slate-100 text-lg">
                Mehran Ali
              </span>
            </motion.button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 ml-8 mr-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`relative px-3 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${
                      isActive ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-cyan-500/10 border border-cyan-500/20"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-lg border border-white/8 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/8 transition-all duration-200">
                <Github size={16} />
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer"
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-lg border border-white/8 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/8 transition-all duration-200">
                <Linkedin size={16} />
              </a>
              <a href={`mailto:${siteConfig.email}`}
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-lg border border-white/8 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/8 transition-all duration-200">
                <Mail size={16} />
              </a>

              {/* Dark / Light toggle */}
              <motion.button
                onClick={() => setIsDark(!isDark)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/8 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/8 transition-all duration-200"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Sun size={16} />
                    </motion.span>
                  ) : (
                    <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Moon size={16} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Resume button */}
              <motion.a
                href="/Mehran_Ali_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-sm font-bold hover:shadow-cyan-md transition-shadow"
              >
                <Download size={14} />
                Resume
              </motion.a>

              {/* Mobile toggle */}
              <button
                onClick={() => setNavOpen(!isNavOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/8 text-slate-400 hover:text-slate-200"
              >
                {isNavOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[70px] left-0 right-0 z-40 bg-[#0d1117]/95 backdrop-blur-xl border-b border-white/8 lg:hidden"
          >
            <div className="container-custom px-4 py-4 flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleNavClick(item.href)}
                  className={`text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeSection === item.href.replace("#", "")
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="flex gap-3 mt-3 pt-3 border-t border-white/8">
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 text-slate-400 text-sm font-medium hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                  <Github size={14} /> GitHub
                </a>
                <a href="/Mehran_Ali_CV.pdf" target="_blank" rel="noopener noreferrer" download
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-sm font-bold">
                  <Download size={14} /> Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
