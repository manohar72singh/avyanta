import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Utensils, Info, Loader2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function HomeDining() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/dining`);
      setData(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load dining options.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-bg pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-7xl mx-auto text-center mb-20">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary text-[10px] uppercase tracking-[0.4em] font-semibold mb-4 block">Gourmet Experiences</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-serif text-text mb-6">Dining & <span className="italic text-text/60">Cuisine</span></motion.h1>
      </section>

      <section className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 grayscale opacity-40">
            <Loader2 className="animate-spin mb-4" size={32} />
            <p className="text-xs uppercase tracking-widest">Loading Dining Experience</p>
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-20 text-text/20 uppercase tracking-widest text-xs">No dining options available currently.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {data.map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className="group relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all duration-500">
                <div className="relative h-72 overflow-hidden">
                  {item.image ? (
                    <img loading="lazy" src={`${API_URL}/uploads/${item.image}`} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="w-full h-full bg-white/[0.03] flex items-center justify-center"><Utensils size={32} className="text-text/10" /></div>
                  )}
                </div>
                <div className="p-8">
                  <span className="text-primary text-[10px] uppercase tracking-widest">{item.title}</span>
                  <h3 className="text-xl font-serif text-text mb-4">{item.name}</h3>
                  <p className="text-text/50 font-body text-xs leading-relaxed mb-6 line-clamp-3">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
