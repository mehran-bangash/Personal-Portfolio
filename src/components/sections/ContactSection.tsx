"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, MapPin, Github, Linkedin, Send, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedOrbs } from "@/components/ui/AnimatedOrbs";
import { siteConfig, contactInfo } from "@/config/site";
import { fadeUpVariant, slideInLeftVariant, slideInRightVariant } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  mail: Mail, phone: Phone, "map-pin": MapPin, github: Github, linkedin: Linkedin,
};

export function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#070b14]" />
      <AnimatedOrbs variant="violet" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-cyan-500/4 blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="Get In Touch"
          title="Contact"
          highlight="Me"
          subtitle="Always open to discussing new opportunities, interesting projects, or just a chat about technology."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* ── Form ── */}
          <motion.div
            variants={slideInLeftVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl bg-[#111827] border border-white/6 p-7 card-shimmer">
              <h3 className="text-xl font-bold text-slate-100 mb-6">Send Message</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(["name", "email"] as const).map((field) => (
                    <div key={field}>
                      <label className="block text-sm text-slate-400 mb-1.5 capitalize font-medium">{field}</label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        required
                        placeholder={field === "name" ? "Your name" : "your@email.com"}
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        className="w-full bg-[#0d1117] border border-white/8 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-500/5 transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-1.5 font-medium">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#0d1117] border border-white/8 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-500/5 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-1.5 font-medium">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#0d1117] border border-white/8 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-500/5 transition-all resize-none"
                  />
                </div>

                {/* Error message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                  >
                    <AlertCircle size={14} />
                    {error}
                  </motion.div>
                )}

                {/* Success message */}
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm"
                  >
                    <CheckCircle size={14} />
                    Message sent! I'll get back to you within 24 hours.
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={sending || sent}
                  whileHover={{ scale: sending || sent ? 1 : 1.02 }}
                  whileTap={{ scale: sending || sent ? 1 : 0.98 }}
                  className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-bold text-base shadow-cyan-md hover:shadow-cyan-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </>
                  ) : sent ? (
                    <>
                      <CheckCircle size={16} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* ── Contact Info ── */}
          <motion.div
            variants={slideInRightVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <h3 className="text-xl font-bold text-slate-100 mb-2">Contact Information</h3>

            {contactInfo.map((item, i) => {
              const Icon = iconMap[item.icon] ?? Mail;
              return (
                <motion.div
                  key={item.label}
                  variants={fadeUpVariant}
                  custom={i * 0.08}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 rounded-xl bg-[#111827] border border-white/6 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-200 group card-shimmer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                        <Icon size={16} className="text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                        <p className="text-sm text-slate-300 font-semibold">{item.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[#111827] border border-white/6">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                        <p className="text-sm text-slate-300 font-semibold">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}

            {/* Quick response card */}
            <motion.div
              variants={fadeUpVariant}
              custom={0.6}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="p-5 rounded-xl bg-[#111827] border border-white/6 mt-1"
            >
              <div className="flex items-center gap-2 mb-2">
                <Clock size={15} className="text-cyan-400" />
                <span className="text-base font-bold text-slate-200">Quick Response</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                I typically respond within 24 hours. For urgent matters, reach out directly via phone or LinkedIn.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
