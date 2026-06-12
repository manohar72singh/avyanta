import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Star,
  Crown,
  Building2,
  Home,
  X,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const ROOM_TYPE_META = {
  "Deluxe Room": {
    icon: Star,
    tagline: "Comfortable and elegant",
    color: "#D8C6AE",
    gradient: "from-amber-900/30 to-transparent",
  },
  "Premium Room": {
    icon: Crown,
    tagline: "Spacious and stylish",
    color: "#c0a9f0",
    gradient: "from-purple-900/30 to-transparent",
  },
  "Villas/Suites": {
    icon: Building2,
    tagline: "Exclusive luxury experience",
    color: "#93c5fd",
    gradient: "from-blue-900/30 to-transparent",
  },
};

export default function RoomVillaDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/room-villas/${id}`);
        setItem(res.data);
      } catch (err) {
        setError("Could not load room details.");
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 opacity-40">
          <Loader2 className="animate-spin" size={36} />
          <p className="text-xs uppercase tracking-widest text-text">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-6">
        <p className="text-red-400 text-sm">{error || "Room not found."}</p>
        <Link
          to="/explore/rooms-villas"
          className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-text/60 hover:text-white transition-colors"
        >
          <ArrowLeft size={12} /> Back to Rooms & Villas
        </Link>
      </div>
    );
  }

  const images =
    item.images && item.images.length > 0
      ? item.images
      : item.image
      ? [item.image]
      : [];

  const meta = ROOM_TYPE_META[item.room_type] || ROOM_TYPE_META["Deluxe Room"];
  const Icon = meta.icon;

  const prevImage = () => setActiveIdx((p) => (p - 1 + images.length) % images.length);
  const nextImage = () => setActiveIdx((p) => (p + 1) % images.length);

  return (
    <div className="min-h-screen bg-bg text-text pt-28 pb-20">
      {/* Back Link */}
      <div className="max-w-6xl mx-auto px-4 mb-8">
        <Link
          to="/explore/rooms-villas"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-text/50 hover:text-primary transition-colors"
        >
          <ArrowLeft size={12} /> Back to Rooms & Villas
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* LEFT — Image Gallery */}
          <div className="lg:col-span-7">
            {images.length > 0 ? (
              <>
                {/* Main Image */}
                <div
                  className="relative overflow-hidden rounded-[2rem] h-[420px] md:h-[520px] cursor-pointer mb-4"
                  onClick={() => setLightbox(true)}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeIdx}
                      src={`${API_URL}/uploads/${images[activeIdx]}`}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </AnimatePresence>

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />

                  {/* Room Type Badge */}
                  <div
                    className="absolute top-5 left-5 flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm bg-black/50"
                    style={{ color: meta.color }}
                  >
                    <Icon size={10} />
                    {item.room_type || "Deluxe Room"}
                  </div>

                  {/* Nav Arrows (only if multiple images) */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => { e.stopPropagation(); prevImage(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm rounded-full p-2 hover:bg-black/70 transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); nextImage(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm rounded-full p-2 hover:bg-black/70 transition-colors"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  {images.length > 1 && (
                    <div className="absolute bottom-5 right-5 text-[10px] bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white/70">
                      {activeIdx + 1} / {images.length}
                    </div>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {images.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIdx(i)}
                        className={`flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200
                          ${i === activeIdx ? "border-[#D8C6AE]" : "border-transparent opacity-50 hover:opacity-80"}`}
                      >
                        <img loading="lazy"
                          src={`${API_URL}/uploads/${img}`}
                          alt=""
                          className="h-20 w-28 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-[2rem] h-96 bg-white/[0.03] flex items-center justify-center">
                <Home size={48} className="text-text/10" />
              </div>
            )}
          </div>

          {/* RIGHT — Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {/* Category */}
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] font-semibold mb-4"
                style={{ color: meta.color }}
              >
                <Icon size={12} />
                {item.room_type || "Deluxe Room"} · {meta.tagline}
              </div>

              {/* Name */}
              <h1 className="text-4xl md:text-5xl font-serif text-text mb-3 leading-snug">
                {item.name}
              </h1>

              {/* Title/Subtitle */}
              {item.title && (
                <p
                  className="text-sm font-body mb-8 opacity-60"
                  style={{ color: meta.color }}
                >
                  {item.title}
                </p>
              )}

              {/* Divider */}
              <div className="h-px bg-white/5 mb-8" />

              {/* Description */}
              <p className="text-text/60 font-body text-sm leading-relaxed mb-10">
                {item.description || "No description available."}
              </p>

              {/* CTA */}
              <div className="flex flex-col gap-3">
                <a
                  href="/contact"
                  className="w-full text-center py-4 rounded-2xl font-semibold text-[13px] uppercase tracking-widest transition-all duration-300"
                  style={{
                    background: meta.color,
                    color: "#0b0b0f",
                  }}
                >
                  Enquire Now
                </a>
                <Link
                  to="/explore/rooms-villas"
                  className="w-full text-center py-3 rounded-2xl border border-white/10 text-[11px] uppercase tracking-widest text-text/50 hover:text-white hover:border-white/30 transition-all duration-300"
                >
                  View All Rooms
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={() => setLightbox(false)}
          >
            <button
              onClick={() => setLightbox(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <img loading="lazy"
              src={`${API_URL}/uploads/${images[activeIdx]}`}
              alt=""
              className="max-h-[85vh] max-w-[85vw] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
            <div className="absolute bottom-6 text-[10px] uppercase tracking-widest text-white/40">
              {activeIdx + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
