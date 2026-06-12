import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function FeaturedHotels() {
  const navigate = useNavigate();

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  /* Fetch Hotels */
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);

        const res = await axios.get(`${API_BASE_URL}/api/featuredhotels`);

        const data = (Array.isArray(res.data) ? res.data : []).map((h) => ({
          ...h,
          image: h.image ? `${API_BASE_URL}${h.image}` : "/placeholder.jpg",
        }));

        setHotels(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load hotels");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const toggleReadMore = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  /* STATES */

  if (loading)
    return (
      <section className="py-16 sm:py-20 md:py-28 text-center">
        <p className="text-muted font-body text-sm sm:text-base">
          Loading featured hotels...
        </p>
      </section>
    );

  if (error)
    return (
      <section className="py-16 sm:py-20 md:py-28 text-center">
        <p className="text-red-500 text-sm sm:text-base">{error}</p>
      </section>
    );

  if (!hotels.length)
    return (
      <section className="py-16 sm:py-20 md:py-28 text-center">
        <p className="text-muted font-body text-sm sm:text-base">
          No featured hotels available.
        </p>
      </section>
    );

  /* UI */

  return (
    <section className="bg-bg py-16 sm:py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16 md:mb-24">

          <p className="
            font-body
            text-[10px] sm:text-[11px]
            tracking-[0.30em]
            text-primary
            mb-3 sm:mb-4
            uppercase
          ">
            The Avyanta Collection
          </p>

          <h2 className="
            font-playfair
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl
            text-text
            uppercase
            leading-tight
          ">
            Featured <span className="italic text-primary">Destinations</span>
          </h2>

        </div>

        {/* Cards Grid */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6 sm:gap-8 md:gap-12 lg:gap-14
        ">

          {hotels.slice(0, 3).map((item, index) => {

            const isExpanded = expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="
                  bg-white
                  rounded-xl
                  overflow-hidden
                  shadow-soft
                  group
                "
              >

                {/* Image */}
                <div className="overflow-hidden">

                  <img loading="lazy"
                    src={item.image}
                    alt={item.name}
                    className="
                      w-full
                      h-[240px]
                      sm:h-[280px]
                      md:h-[320px]
                      lg:h-[360px]
                      object-cover
                      transition-transform
                      duration-[1500ms]
                      group-hover:scale-110
                    "
                  />

                </div>

                {/* Content */}
                <div className="
                  p-5 sm:p-6 md:p-8 lg:p-10
                  flex
                  flex-col
                  justify-between
                  min-h-[220px]
                  sm:min-h-[240px]
                  md:min-h-[260px]
                ">

                  {/* Title + Description */}
                  <div>

                    <h3 className="
                      font-playfair
                      text-[15px] sm:text-[16px] md:text-lg
                      uppercase
                      text-text
                      mb-3 sm:mb-4
                      leading-snug
                    ">
                      {item.name}
                    </h3>

                    <div className="relative">

                      <AnimatePresence>

                        <motion.p
                          key={isExpanded ? "open" : "closed"}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`
                            font-body
                            text-[13px] sm:text-[14px]
                            text-muted
                            leading-relaxed
                            ${isExpanded ? "" : "line-clamp-2"}
                          `}
                        >
                          {item.description || "No description available."}
                        </motion.p>

                      </AnimatePresence>

                      {!isExpanded && (
                        <div className="
                          absolute
                          bottom-0
                          left-0
                          w-full
                          h-10
                          bg-gradient-to-t
                          from-white
                          to-transparent
                          pointer-events-none
                        " />
                      )}

                    </div>

                    {item.description?.length > 90 && (
                      <button
                        onClick={() => toggleReadMore(item.id)}
                        className="
                          mt-2 sm:mt-3
                          text-[10px] sm:text-[11px]
                          tracking-[0.25em]
                          uppercase
                          text-primary
                          hover:opacity-70
                        "
                      >
                        {isExpanded ? "Read Less" : "Read More"}
                      </button>
                    )}

                  </div>

                  {/* Book Button */}
                  <button
                    onClick={() => navigate(`/featuredhotel/${item.id}`)}
                    className="
                      group/btn
                      mt-6 sm:mt-8
                      h-11 sm:h-12
                      w-full
                      rounded-full
                      bg-primary
                      flex
                      items-center
                      justify-center
                      gap-2
                      text-bg
                      text-[10px] sm:text-[11px]
                      font-black
                      uppercase
                      tracking-[0.25em] sm:tracking-[0.30em]
                      transition-all
                      duration-300
                      hover:shadow-soft
                      hover:opacity-90
                      active:scale-[0.98]
                    "
                  >

                    Book Now

                    <ArrowRight
                      size={15}
                      className="
                        transition-transform
                        duration-300
                        group-hover/btn:translate-x-1
                        group-hover/btn:-translate-y-1
                      "
                    />

                  </button>

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* View All Button */}
        {hotels.length > 3 && (
          <div className="flex justify-center mt-12 sm:mt-16 md:mt-20">

            <button
              onClick={() => navigate("/featuredhotels")}
              className="
                rounded-full
                border border-primary
                px-6 sm:px-8 md:px-10
                py-2.5 sm:py-3
                text-primary
                text-[10px] sm:text-[11px]
                tracking-[0.25em] sm:tracking-[0.30em]
                uppercase
                font-body
                transition-all
                hover:bg-primary
                hover:text-white
              "
            >
              View All Hotels →
            </button>

          </div>
        )}

      </div>

    </section>
  );
}
