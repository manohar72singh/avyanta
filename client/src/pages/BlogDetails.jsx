import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, User, Share2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5026";

export default function BlogDetails() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/my-blogs/slug/${slug}`);
        setBlog(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-primary uppercase tracking-[0.2em] text-xs font-bold">Unfolding Story...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center">
        <h2 className="text-3xl font-heading mb-4 text-text">Story Not Found</h2>
        <Link to="/blog" className="text-primary hover:underline uppercase tracking-widest text-xs font-bold">
          Return to Journals
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e6ded3] font-body pb-24 selection:bg-[#3B2C26]/20 overflow-x-hidden">
      
      {/* Hero Header Wrapper */}
      <div className="w-full pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto relative rounded-[2rem] overflow-hidden shadow-2xl min-h-[50vh] flex flex-col">
          <img loading="lazy"
            src={blog.image ? `${API_URL}/uploads/${blog.image}` : "https://images.unsplash.com/photo-1542314831-c53cd4b85ca4?q=80&w=2000&auto=format&fit=crop"}
            alt={blog.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          
          {/* Overlay Content */}
          <div className="relative z-10 flex flex-col justify-end p-8 md:p-12 lg:p-16 text-white mt-auto w-full flex-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-auto pt-12"
            >
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-[10px] md:text-xs font-bold tracking-widest uppercase mb-4 md:mb-6 text-white/90">
                {blog.category && <span className="bg-primary/80 text-white px-3 py-1.5 rounded-full">{blog.category}</span>}
                <span className="flex items-center gap-1.5"><Calendar size={14} /> {formatDate(blog.date)}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} /> {blog.read_time}</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-[1.2] text-white mb-6 md:mb-8">
                {blog.title}
              </h1>
              
              <div className="flex items-center gap-4 border-t border-white/20 pt-6">
                <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                  <User size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase">
                    {blog.author || "Avyanta Editors"}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#3B2C26] mb-12 hover:opacity-70 transition-opacity"
        >
          <ArrowLeft size={16} /> Back to Journals
        </Link>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div 
            className="text-gray-800 text-lg md:text-xl leading-relaxed font-serif html-content-container break-words overflow-hidden"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </motion.div>
      </div>
    </div>
  );
}
