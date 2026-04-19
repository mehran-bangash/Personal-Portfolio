"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Search, Tag, ArrowRight } from "lucide-react";
import { blogPosts, tagColors } from "@/content/blog";
import { fadeUpVariant, staggerContainer } from "@/utils";

export function BlogPageClient() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(
    () => Array.from(new Set(blogPosts.flatMap((p) => p.tags))),
    []
  );

  const filtered = useMemo(
    () =>
      blogPosts.filter((post) => {
        const matchSearch =
          !search ||
          post.title.toLowerCase().includes(search.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(search.toLowerCase());
        const matchTag = !activeTag || post.tags.includes(activeTag);
        return matchSearch && matchTag;
      }),
    [search, activeTag]
  );

  return (
    <main className="min-h-screen bg-[#070b14]">
      {/* Header */}
      <div className="relative section-padding pb-12 overflow-hidden border-b border-white/6">
        <div className="absolute inset-0 mesh-bg grid-bg" />
        <div className="container-custom relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] font-mono text-cyan-500 tracking-[3px] uppercase mb-3">
              Thoughts & Learnings
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-50 mb-4">
              Blog <span className="text-gradient">Posts</span>
            </h1>
            <p className="text-slate-400 text-base max-w-xl leading-relaxed">
              Lessons from building production Flutter apps, integrating AI/ML, and scaling mobile architecture.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative mt-8 max-w-md"
          >
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#111827] border border-white/8 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/40 transition-all"
            />
          </motion.div>

          {/* Tag filters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 mt-5"
          >
            <button
              onClick={() => setActiveTag(null)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                !activeTag
                  ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-400"
                  : "border-white/8 text-slate-400 hover:border-white/20"
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className="text-xs px-3 py-1.5 rounded-full border transition-all"
                style={
                  activeTag === tag
                    ? {
                        borderColor: `${tagColors[tag] ?? "#06b6d4"}50`,
                        background: `${tagColors[tag] ?? "#06b6d4"}15`,
                        color: tagColors[tag] ?? "#06b6d4",
                      }
                    : { borderColor: "rgba(255,255,255,0.08)", color: "#64748b" }
                }
              >
                {tag}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Posts grid */}
      <div className="container-custom section-padding pt-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            No posts found. Try a different search term.
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                variants={fadeUpVariant}
                custom={i * 0.07}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group rounded-2xl bg-[#111827] border border-white/6 hover:border-cyan-500/20 overflow-hidden card-shimmer transition-all duration-300 flex flex-col"
              >
                <div className="h-[2px] bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-60" />
                <div className="p-6 flex flex-col flex-1">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border font-mono"
                        style={{
                          color: tagColors[tag] ?? "#06b6d4",
                          borderColor: `${tagColors[tag] ?? "#06b6d4"}30`,
                          background: `${tagColors[tag] ?? "#06b6d4"}10`,
                        }}
                      >
                        <Tag size={7} />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-[15px] font-bold text-slate-100 group-hover:text-white leading-snug mb-3 flex-1 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-[13px] text-slate-400 leading-relaxed mb-5 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-4 border-t border-white/6">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short", day: "numeric", year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {post.readTime}
                      </span>
                    </div>
                    <span className="text-cyan-500 flex items-center gap-1">
                      Read <ArrowRight size={10} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
