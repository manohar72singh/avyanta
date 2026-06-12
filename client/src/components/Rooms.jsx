// src/components/Rooms.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowUpRight, Maximize2, Coffee, Wind } from "lucide-react";
import { Link ,useNavigate} from "react-router-dom"; // upar import me add karein

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();   // 👈 YE LINE ADD KARO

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
        <p className="text-text/70">Loading rooms...</p>
      </div>
    );
  }

  return (
    <section className="relative py-14 sm:py-16 md:py-20 bg-bg overflow-hidden">
      {/* Background ornaments */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />

      {/* Background Text Decoration */}
      <div className="absolute top-10 left-4 sm:left-10 pointer-events-none opacity-[0.04] hidden sm:block">
        <h2 className="text-[7rem] md:text-[10rem] lg:text-[12rem] font-heading leading-none select-none tracking-[0.18em] text-text">
          ROOMS
        </h2>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 md:mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-primary uppercase tracking-[0.35em] text-[10px] font-bold mb-2 sm:mb-3">
                Accommodation
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0.12em] text-text uppercase leading-tight">
                Explore Our{" "}
                <span className="text-primary italic normal-case tracking-normal">
                  Sanctuaries
                </span>
              </h2>
              <p className="mt-2 sm:mt-3 text-text/70 text-sm sm:text-base max-w-xl">
                Thoughtfully designed rooms with calm comfort and refined
                detail.
              </p>
            </div>

            <div className="h-px flex-1 hidden md:block bg-gradient-to-r from-transparent via-border to-transparent mx-10 mb-4" />

            
<button
  className="
    self-start md:self-auto
    text-primary
    text-[10px] sm:text-[11px]
    font-black
    uppercase
    tracking-[0.25em]
    hover:text-text
    transition-colors
    border-b border-primary/30 pb-1
  "
>
  <Link to="/all-suites">View All Suites</Link>
</button>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
          {rooms.map((r) => (
            <div
              key={r.id}
              className="
                group
                relative
                flex
                flex-col
                rounded-2xl sm:rounded-3xl
                overflow-hidden
                border border-border
                bg-bg/80
                backdrop-blur-xl
                shadow-soft
                transition-all duration-500
                hover:border-primary/35
              "
            >
              {/* Image Container */}
              <div className="relative h-[240px] sm:h-[300px] md:h-[360px] lg:h-[400px] overflow-hidden">
                <img
                  src={`${BASE}${r.image}`}
                  alt={r.name}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-[1200ms]
                    group-hover:scale-110
                  "
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-text/70 via-text/10 to-transparent" />

                {/* Features */}
                <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                  {r.features?.map((feat, idx) => (
                    <span
                      key={idx}
                      className="
                        px-2.5 py-1
                        sm:px-3
                        bg-bg/75
                        backdrop-blur-md
                        border border-white/30
                        rounded-full
                        text-[9px] sm:text-[10px]
                        text-text/70
                        uppercase
                        tracking-[0.15em]
                      "
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4 text-right">
                  <p className="text-[9px] sm:text-[10px] text-bg/70 uppercase tracking-[0.28em] font-bold">
                    Starts from
                  </p>
                  <p className="text-xl sm:text-2xl font-heading text-bg uppercase tracking-[0.08em]">
                    ₹ {r.price}
                    <span className="text-[10px] sm:text-[11px] text-bg/60 font-body tracking-normal normal-case">
                      {" "}
                      / night
                    </span>
                  </p>
                </div>
              </div>

              {/* Bottom Content */}
              <div
                className="
                p-5 sm:p-6 md:p-7 lg:p-8
                flex
                flex-col
                sm:flex-row
                items-start sm:items-center
                justify-between
                gap-5 sm:gap-6
              "
              >
                <div>
                  <h3
                    className="
                    text-lg sm:text-xl md:text-2xl
                    font-heading
                    tracking-[0.1em]
                    uppercase
                    text-text
                    group-hover:text-primary
                    transition-colors
                  "
                  >
                    {r.name}
                  </h3>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 sm:mt-3 text-text/55">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Maximize2 size={15} /> {r.size || "40"} sqm
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Coffee size={15} />{" "}
                      {r.breakfast ? "Breakfast" : "No Breakfast"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Wind size={15} /> {r.ac ? "AC" : "No AC"}
                    </span>
                  </div>
                </div>

                {/* Book Button */}
            <button
  onClick={() => navigate(`/room/${r.id}`)}
  className="group/btn relative h-11 sm:h-12 md:h-14 w-full sm:w-44 md:w-48 overflow-hidden rounded-full bg-primary px-6 transition-all duration-300 hover:bg-primaryHover active:scale-[0.98]"
>
  <span className="flex h-full w-full items-center justify-center gap-2 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-bg">
    Book Now
    <ArrowUpRight
      size={14}
      className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
    />
  </span>
</button>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-3 right-3 h-6 w-6 border-t border-r border-primary/60 rounded-tr-xl" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Line */}
        <div className="mt-12 sm:mt-16 md:mt-20 h-px w-full bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      </div>
    </section>
  );
}
