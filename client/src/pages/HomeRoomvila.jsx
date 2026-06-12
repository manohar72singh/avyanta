import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Home, Loader2, ArrowRight, Star, Crown, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const ROOM_TYPE_META = {
  "Deluxe Room": {
    icon: Star,
    tagline: "Comfortable and elegant",
    color: "#D8C6AE",
    gradient: "from-amber-900/20 to-transparent",
  },
  "Premium Room": {
    icon: Crown,
    tagline: "Spacious and stylish",
    color: "#c0a9f0",
    gradient: "from-purple-900/20 to-transparent",
  },
  "Villas/Suites": {
    icon: Building2,
    tagline: "Exclusive luxury experience",
    color: "#93c5fd",
    gradient: "from-blue-900/20 to-transparent",
  },
};

export default function HomeRoomvila() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeType, setActiveType] = useState("All");

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/room-villas`);
      if (Array.isArray(res.data)) setData(res.data);
      else if (Array.isArray(res.data.data)) setData(res.data.data);
      else setData([]);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load rooms and villas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const types = ["All", "Deluxe Room", "Premium Room", "Villas/Suites"];

  const filtered =
    activeType === "All" ? data : data.filter((d) => d.room_type === activeType);

  return (
    <div className="min-h-screen bg-bg pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary text-[10px] uppercase tracking-[0.4em] font-semibold mb-4 block"
        >
          Exclusive Stays
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-serif text-text mb-6"
        >
          Rooms & <span className="italic text-text/60">Villas</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-text/60 font-body text-sm leading-relaxed"
        >
          Experience the pinnacle of luxury and comfort. Our carefully curated rooms and villas
          offer breathtaking views and world-class amenities for an unforgettable escape.
        </motion.p>
      </section>

      {/* Room Types Banner */}
      <section className="max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {Object.entries(ROOM_TYPE_META).map(([type, meta]) => {
            const Icon = meta.icon;
            return (
              <div
                key={type}
                onClick={() => setActiveType(activeType === type ? "All" : type)}
                className={`relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 p-8
                  ${activeType === type
                    ? "border-[#D8C6AE]/30 bg-white/[0.06]"
                    : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
                  }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${meta.gradient} opacity-60`} />
                <div className="relative z-10">
                  <Icon
                    size={28}
                    style={{ color: meta.color }}
                    className="mb-4 opacity-80"
                  />
                  <h3
                    className="text-lg font-serif mb-1"
                    style={{ color: meta.color }}
                  >
                    {type}
                  </h3>
                  <p className="text-text/50 text-xs font-body">{meta.tagline}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto mb-12">
        <div className="flex gap-3 flex-wrap justify-center">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`text-[10px] uppercase tracking-widest px-5 py-2 rounded-full border transition-all duration-300
                ${activeType === t
                  ? "bg-[#D8C6AE] text-black border-[#D8C6AE]"
                  : "border-white/10 text-text/50 hover:border-white/30 hover:text-white"
                }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 grayscale opacity-40">
            <Loader2 className="animate-spin mb-4" size={32} />
            <p className="text-xs uppercase tracking-widest">Loading Collection</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500/60 uppercase tracking-widest text-xs">
            {error}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-text/20 uppercase tracking-widest text-xs">
            No rooms or villas available currently.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((item, index) => {
              const meta = ROOM_TYPE_META[item.room_type] || ROOM_TYPE_META["Deluxe Room"];
              const Icon = meta.icon;
              const coverImage =
                item.images && item.images.length > 0
                  ? item.images[0]
                  : item.image;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all duration-500"
                >
                  {/* Image Container */}
                  <div className="relative h-72 overflow-hidden">
                    {coverImage ? (
                      <img loading="lazy"
                        src={`${API_URL}/uploads/${coverImage}`}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/[0.03] flex items-center justify-center">
                        <Home size={32} className="text-text/10" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />

                    {/* Room type badge */}
                    <div
                      className="absolute top-4 left-4 flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm"
                      style={{ color: meta.color, background: "rgba(0,0,0,0.45)" }}
                    >
                      <Icon size={10} />
                      {item.room_type || "Deluxe Room"}
                    </div>

                    {/* Image count badge */}
                    {item.images && item.images.length > 1 && (
                      <div className="absolute top-4 right-4 text-[9px] uppercase tracking-widest bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full text-white/60">
                        {item.images.length} photos
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-8">
                    <div className="mb-3">
                      <h3 className="text-xl font-serif text-text mb-1">{item.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest" style={{ color: meta.color }}>
                        {item.title || meta.tagline}
                      </p>
                    </div>

                    <p className="text-text/50 font-body text-xs leading-relaxed mb-6 line-clamp-3">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <Link
                        to={`/explore/room-villa/${item.id}`}
                        className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-text font-semibold hover:text-primary transition-colors group/btn"
                      >
                        View Details
                        <ArrowRight
                          size={12}
                          className="group-hover/btn:translate-x-1 transition-transform"
                        />
                      </Link>
                      <span className="text-[10px] uppercase tracking-widest text-text/30 font-semibold">
                        Luxury Living
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
