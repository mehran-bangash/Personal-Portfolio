"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { blogPosts, tagColors } from "@/content/blog";
import { fadeUpVariant, staggerContainer } from "@/utils";

export function BlogSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const preview = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1117]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-indigo-500/4 blur-[80px] pointer-events-none" />

      <div className="container-custom relative z-10" ref={ref}>
        <SectionHeader
          label="Thoughts & Learnings"
          title="Latest"
          highlight="Blog Posts"
          subtitle="Lessons from building production Flutter apps, integrating AI/ML, and scaling mobile architecture"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          {preview.map((post, i) => (
            <motion.article
              key={post.id}
              variants={fadeUpVariant}
              custom={i * 0.1}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative rounded-2xl bg-[#111827] border border-white/6 hover:border-cyan-500/20 overflow-hidden card-shimmer transition-all duration-300 flex flex-col"
            >
              {/* Top gradient bar */}
              <div className="h-[2px] w-full bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-60" />

              <div className="p-6 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-full border"
                      style={{
                        color: tagColors[tag] ?? "#06b6d4",
                        borderColor: `${tagColors[tag] ?? "#06b6d4"}30`,
                        background: `${tagColors[tag] ?? "#06b6d4"}10`,
                      }}
                    >
                      <Tag size={8} />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-100 group-hover:text-white leading-snug mb-3 transition-colors flex-1">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-4 border-t border-white/6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={10} />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} />
                      {post.readTime}
                    </span>
                  </div>
                  <span className="text-cyan-500 group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                    Read
                    <ArrowRight size={10} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View all button */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0.4}
          className="flex justify-center"
        >
          <Link
            href="/blog"
            className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/30 hover:bg-cyan-500/5 font-semibold text-sm transition-all duration-200"
          >
            View All Posts
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
