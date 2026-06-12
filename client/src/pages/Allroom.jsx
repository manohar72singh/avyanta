// src/pages/AllSuites.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowUpRight, Maximize2, Coffee, Wind } from "lucide-react";
import { Link } from "react-router-dom";

export default function AllSuites() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get(`${BASE}/api/rooms`);
        setRooms(res.data);
      } catch (err) {
        console.error("Error fetching rooms:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-text/70">Loading suites...</p>
      </div>
    );
  }

  return (
    <section className="relative py-14 sm:py-16 md:py-20 bg-bg overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 sm:mb-14 md:mb-16 text-center">
          <p className="text-primary uppercase tracking-[0.35em] text-[10px] font-bold mb-2 sm:mb-3">
            Our Suites
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0.12em] text-text uppercase leading-tight">
            All <span className="text-primary italic normal-case tracking-normal">Suites</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-text/70 text-sm sm:text-base max-w-2xl mx-auto">
            Explore all our thoughtfully designed suites with calm comfort and refined detail.
          </p>
          <Link
            to="/rooms"
            className="mt-4 inline-block text-primary text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] hover:text-text border-b border-primary/30 pb-1 transition-colors"
          >
            Back to Rooms
          </Link>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {rooms.map((r) => (
            <div
              key={r.id}
              className="group relative flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden border border-border bg-bg/80 backdrop-blur-xl shadow-soft transition-all duration-500 hover:border-primary/35"
            >
              {/* Image */}
              <div className="relative h-[240px] sm:h-[300px] md:h-[280px] lg:h-[320px] overflow-hidden">
                <img
                  src={`${BASE}${r.image}`}
                  alt={r.name}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text/70 via-text/10 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                  {r.features?.map((feat, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 sm:px-3 bg-bg/75 backdrop-blur-md border border-white/30 rounded-full text-[9px] sm:text-[10px] text-text/70 uppercase tracking-[0.15em]"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-heading tracking-[0.1em] uppercase text-text group-hover:text-primary transition-colors">
                    {r.name}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 sm:mt-3 text-text/55">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Maximize2 size={15} /> {r.size || "40"} sqm
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Coffee size={15} /> {r.breakfast ? "Breakfast" : "No Breakfast"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Wind size={15} /> {r.ac ? "AC" : "No AC"}
                    </span>
                  </div>
                </div>

                <button className="group/btn relative h-11 sm:h-12 md:h-14 w-full sm:w-44 md:w-48 rounded-full bg-primary px-6 transition-all duration-300 hover:bg-primaryHover active:scale-[0.98]">
                  <span className="flex h-full w-full items-center justify-center gap-2 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-bg">
                    Book Now
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
