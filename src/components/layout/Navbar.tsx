"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Menu, X, Sun, Moon } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";
import { useUIStore } from "@/store/ui";
import { scrollToSection } from "@/utils";

export function Navbar() {
  const { isNavOpen, setNavOpen, activeSection } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#070b14]/92 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-[70px]">

            {/* Logo with enhanced animation */}
            <motion.button
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-500 blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-cyan-sm group-hover:shadow-cyan-md transition-all duration-300">
                  MA
                </div>
              </div>
              <span className="hidden sm:block font-bold text-slate-100 text-lg tracking-tight">
                Mehran <span className="text-cyan-400">Ali</span>
              </span>
            </motion.button>

            {/* Desktop nav - Enhanced with better spacing and animations */}
            <nav className="hidden md:flex items-center gap-2 ml-8 mr-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                const isHovered = hoveredItem === item.href;
                
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    onHoverStart={() => setHoveredItem(item.href)}
                    onHoverEnd={() => setHoveredItem(null)}
                    className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                      isActive 
                        ? "text-cyan-400" 
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                  >
                    {/* Active indicator with enhanced animation */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 border border-cyan-500/30"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                      />
                    )}
                    
                    {/* Hover indicator */}
                    {isHovered && !isActive && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 rounded-lg bg-white/5"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                    
                    {/* Underline effect on hover */}
                    <motion.span
                      className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-400 rounded-full"
                      initial={{ width: 0, x: "-50%" }}
                      animate={{ 
                        width: isHovered && !isActive ? "60%" : 0,
                        x: "-50%"
                      }}
                      transition={{ duration: 0.2 }}
                    />
                    
                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            {/* Right actions - Balanced spacing */}
            <div className="flex items-center gap-3">
              {/* Social icons with enhanced animations */}
              <motion.a 
                href={siteConfig.github} 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <Github size={16} />
              </motion.a>
              
              <motion.a 
                href={siteConfig.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <Linkedin size={16} />
              </motion.a>
              
              <motion.a 
                href={`mailto:${siteConfig.email}`}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <Mail size={16} />
              </motion.a>

              {/* Divider for visual separation */}
              <div className="hidden md:block w-px h-6 bg-white/10 mx-1" />

              {/* Dark / Light toggle with enhanced animation */}
              <motion.button
                onClick={() => setIsDark(!isDark)}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span 
                      key="sun" 
                      initial={{ rotate: -180, opacity: 0, scale: 0.5 }} 
                      animate={{ rotate: 0, opacity: 1, scale: 1 }} 
                      exit={{ rotate: 180, opacity: 0, scale: 0.5 }} 
                      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                    >
                      <Sun size={16} />
                    </motion.span>
                  ) : (
                    <motion.span 
                      key="moon" 
                      initial={{ rotate: 180, opacity: 0, scale: 0.5 }} 
                      animate={{ rotate: 0, opacity: 1, scale: 1 }} 
                      exit={{ rotate: -180, opacity: 0, scale: 0.5 }} 
                      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                    >
                      <Moon size={16} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Mobile toggle - repositioned for better balance */}
              <motion.button
                onClick={() => setNavOpen(!isNavOpen)}
                whileTap={{ scale: 0.92 }}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isNavOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={18} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={18} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu - Enhanced version without Resume button */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[70px] left-0 right-0 z-40 bg-[#0d1117]/95 backdrop-blur-xl border-b border-white/10 lg:hidden"
          >
            <div className="container-custom px-4 py-6">
              <div className="flex flex-col gap-2">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    onClick={() => handleNavClick(item.href)}
                    className={`text-left px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeSection === item.href.replace("#", "")
                        ? "bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 text-cyan-400 border border-cyan-500/30"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
              
              {/* Social links only - removed Resume button */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 + 0.1, duration: 0.3 }}
                className="flex gap-3 mt-6 pt-6 border-t border-white/10"
              >
                <motion.a 
                  href={siteConfig.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-slate-400 text-sm font-medium hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Github size={14} /> GitHub
                </motion.a>
                <motion.a 
                  href={siteConfig.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-slate-400 text-sm font-medium hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Linkedin size={14} /> LinkedIn
                </motion.a>
                <motion.a 
                  href={`mailto:${siteConfig.email}`}
                  whileHover={{ y: -2 }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-slate-400 text-sm font-medium hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Mail size={14} /> Email
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}