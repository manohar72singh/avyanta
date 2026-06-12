import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowRight, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5026";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/my-blogs`);
      setBlogs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const featuredBlog = blogs.find((b) => b.featured === 1) || blogs[0];
  const regularBlogs = blogs.filter((b) => b.id !== featuredBlog?.id);

  return (
    <div className="min-h-screen bg-bg pt-28 pb-20 px-4 sm:px-6 lg:px-8 font-body text-text overflow-hidden">
      {/* Background Decor */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <section className="max-w-7xl mx-auto text-center mb-16 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary uppercase tracking-[0.35em] text-xs font-bold mb-4"
        >
          Journals & Stories
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading text-text tracking-[0.05em] uppercase"
        >
          The Royal <span className="text-primary italic normal-case tracking-normal">Chronicle</span>
        </motion.h1>
      </section>

      <section className="max-w-7xl mx-auto relative z-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="animate-spin text-primary mb-4" size={40} />
            <p className="text-muted tracking-widest uppercase text-sm">Loading Chronicles...</p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {featuredBlog && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-20 group"
              >
                <Link to={`/blog/${featuredBlog.slug}`} className="block">
                  <div className="grid lg:grid-cols-2 bg-surface/30 rounded-3xl overflow-hidden border border-primary/10 shadow-soft hover:border-primary/30 transition-all duration-500">
                    <div className="relative h-[350px] lg:h-[500px] overflow-hidden">
                      <img loading="lazy"
                        src={`${API_URL}/uploads/${featuredBlog.image}`}
                        alt={featuredBlog.title}
                        className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-bg/80 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-text/80">
                        Featured Story
                      </div>
                    </div>

                    <div className="p-8 lg:p-14 flex flex-col justify-center">
                      <div className="flex flex-wrap gap-4 text-[11px] uppercase tracking-widest text-muted mb-6">
                        <span className="flex items-center gap-1.5"><Calendar size={14} /> {formatDate(featuredBlog.date)}</span>
                        <span className="flex items-center gap-1.5"><Clock size={14} /> {featuredBlog.read_time}</span>
                      </div>

                      <h2 className="text-3xl lg:text-4xl font-heading mb-6 leading-tight group-hover:text-primary transition-colors">
                        {featuredBlog.title}
                      </h2>

                      <p className="text-muted/80 leading-relaxed mb-8 line-clamp-3">
                        {featuredBlog.excerpt}
                      </p>

                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary border-b border-primary/30 pb-1 self-start group-hover:border-primary transition-colors">
                        Read Story <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Grid divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-16" />

            {/* Regular Posts Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {regularBlogs.map((blog, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx, duration: 0.5 }}
                  key={blog.id}
                >
                  <Link to={`/blog/${blog.slug}`} className="group block h-full flex flex-col">
                    <div className="relative rounded-2xl overflow-hidden mb-6 h-64 shadow-soft">
                      <img loading="lazy"
                        src={`${API_URL}/uploads/${blog.image}`}
                        alt={blog.title}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-text/0 group-hover:bg-text/10 transition-colors duration-500" />
                    </div>

                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted/70 mb-4">
                        <span>{formatDate(blog.date)}</span>
                        <span className="h-1 w-1 bg-primary/40 rounded-full" />
                        <span>{blog.read_time}</span>
                      </div>

                      <h3 className="text-xl font-heading mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {blog.title}
                      </h3>

                      <p className="text-sm text-muted/80 mb-5 line-clamp-3 flex-1">
                        {blog.excerpt}
                      </p>

                      <div className="mt-auto flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary transition-colors">
                        Continue Reading <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
