import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Maximize2, X } from "lucide-react";

/* ================= API CONFIG ================= */
// Using the variable from your .env file
const BASE = import.meta.env.VITE_API_BASE_URL ;
const API = `${BASE}/api/gallery`;

const categories = ["All", "Suites", "Dining", "Wellness", "Architecture"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState(null);
  const [images, setImages] = useState([]);

  const galleryBgImage = "/heroo.png";

  /* ================= FETCH IMAGES ================= */
  const fetchImages = async (cat = "All") => {
    try {
      const url = cat === "All" ? API : `${API}?category=${cat}`;
      const res = await axios.get(url);
      setImages(res.data);
    } catch (error) {
      console.error("Error fetching gallery images:", error);
    }
  };

  useEffect(() => {
    fetchImages(filter);
  }, [filter]);

  /* ================= UI ================= */
  return (
    <section className="relative py-24 lg:py-32 bg-bg min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: `url(${galleryBgImage})` }}
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <span className="flex items-center justify-center gap-3 text-primary uppercase tracking-[0.55em] text-[10px] font-bold mb-6">
            <Crown size={16} />
            Visual Journey
          </span>

          <h2 className="text-5xl font-playfair text-text mb-10">
            The <span className="italic text-primary">Gallery</span>
          </h2>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold border transition-colors ${
                  filter === cat
                    ? "bg-primary text-black border-primary"
                    : "border-border text-text/60 hover:border-primary/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ================= GRID ================= */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {images.map((item) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImg(item)}
                className="group relative h-72 overflow-hidden rounded-2xl border border-border bg-white/10"
              >
                <img loading="lazy"
                  src={BASE + item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 p-5 text-left">
                    <p className="text-primary text-xs uppercase mb-1">
                      {item.category}
                    </p>
                    <h4 className="text-white text-sm">{item.title}</h4>
                    <Maximize2 size={14} className="mt-2 text-white/60" />
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ================= MODAL ================= */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedImg(null)}
            >
              <button
                className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImg(null);
                }}
              >
                <X size={30} />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-5xl w-full rounded-3xl overflow-hidden shadow-2xl"
              >
                <img loading="lazy"
                  src={BASE + selectedImg.image_url}
                  alt={selectedImg.title}
                  className="w-full max-h-[80vh] object-contain bg-black/20"
                />

                <div className="bg-black/80 p-6 backdrop-blur-md">
                  <p className="text-primary text-xs uppercase tracking-widest">
                    {selectedImg.category}
                  </p>
                  <h3 className="text-white text-xl font-playfair mt-1">
                    {selectedImg.title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}