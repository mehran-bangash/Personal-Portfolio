"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { siteConfig, footerLinks, socialLinks } from "@/config/site";
import { scrollToSection } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  github: Github, linkedin: Linkedin, mail: Mail,
};

export function Footer() {
  return (
    <footer className="relative bg-[#050810] border-t border-white/6 pt-14 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="container-custom px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                MA
              </div>
              <span className="text-lg font-bold text-cyan-400">{siteConfig.name}</span>
            </div>
            <p className="text-base text-slate-400 leading-relaxed mb-5 max-w-[260px]">
              Flutter Developer passionate about building cross-platform mobile apps and integrating cutting-edge AI. Let's build something amazing together!
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon] ?? Mail;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-white/8 flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/8 transition-all duration-200"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-slate-500 hover:text-cyan-400 transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-4">Contact</h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-slate-500">{siteConfig.email}</li>
              <li className="text-sm text-slate-500">{siteConfig.phone}</li>
              <li className="text-sm text-slate-500">{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <motion.button
            onClick={() => scrollToSection("#home")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 flex items-center justify-center shadow-cyan-sm hover:shadow-cyan-md transition-shadow"
          >
            <ArrowUp size={15} className="text-white" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
