import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowUpRight, Loader2, Hotel } from "lucide-react";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const FEATURED_API = `${BASE}/api/featuredhotels`;
const IMAGE_API = `${BASE}/api/featuredetailshotelsimage`;

export default function MorefeaturedHotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const res = await axios.get(FEATURED_API);
        const hotelList = Array.isArray(res.data) ? res.data : [];

        const hotelsWithImages = await Promise.all(
          hotelList.map(async (hotel) => {
            try {
              const imgRes = await axios.get(
                `${IMAGE_API}/${hotel.id}/images`
              );
              const galleryImg =
                imgRes.data?.[0]?.image_url ||
                imgRes.data?.[0]?.url;

              return {
                ...hotel,
                displayImage: galleryImg
                  ? `${BASE}${galleryImg}`
                  : hotel.image
                  ? `${BASE}${hotel.image}`
                  : "https://via.placeholder.com/600x400?text=Hotel",
              };
            } catch {
              return {
                ...hotel,
                displayImage: hotel.image
                  ? `${BASE}${hotel.image}`
                  : "https://via.placeholder.com/600x400?text=Hotel",
              };
            }
          })
        );

        setHotels(hotelsWithImages);
      } catch (err) {
        console.error("Error fetching featured hotels:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  if (loading)
    return (
      <div className="h-screen bg-bg flex flex-col items-center justify-center gap-4 px-4 text-center">
        <Loader2 className="animate-spin text-primary" size={36} />
        <p className="text-primary text-[10px] sm:text-[11px] uppercase tracking-[0.4em]">
          Curating Destinations...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-bg px-4 sm:px-6 md:px-12 lg:px-16 py-20 sm:py-24 md:py-28">
      
      {/* HEADER */}
      <div className="text-center mb-16 sm:mb-20 md:mb-24 max-w-2xl mx-auto">
        <p className="font-body text-[10px] sm:text-[11px] tracking-[0.35em] text-primary mb-3 sm:mb-4 uppercase">
          Extended Collection
        </p>

        <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-text uppercase leading-tight">
          All Featured{" "}
          <span className="italic text-primary">Hotels</span>
        </h2>

        <div className="w-16 sm:w-20 md:w-24 h-[1px] bg-primary/30 mx-auto mt-6 sm:mt-8"></div>
      </div>

      {/* EMPTY STATE */}
      {hotels.length === 0 ? (
        <div className="text-center py-20">
          <Hotel size={42} className="mx-auto text-primary/20 mb-4" />
          <p className="text-xs sm:text-sm tracking-widest uppercase text-gray-500">
            No hotels available
          </p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto grid gap-8 sm:gap-10 md:gap-12 lg:gap-14 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          
          {hotels.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-xl transition-all duration-500"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden h-64 sm:h-72 md:h-80">
                <img loading="lazy"
                  src={item.displayImage}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                />

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="bg-bg/80 backdrop-blur-md text-primary text-[8px] sm:text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-primary/20">
                    Featured
                  </span>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6 sm:p-7 md:p-8 flex flex-col flex-grow justify-between min-h-[240px] sm:min-h-[260px] md:min-h-[280px]">
                
                <div>
                  <h3 className="font-playfair text-lg sm:text-xl uppercase text-text mb-2 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <div className="w-4 h-[1px] bg-primary/50"></div>
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-primary font-medium">
                      {item.location || "Luxury Destination"}
                    </p>
                  </div>

                  <p className="font-body text-[12px] sm:text-[13px] text-muted leading-relaxed line-clamp-3 mb-5 sm:mb-6">
                    {item.description ||
                      "Experience unparalleled luxury."}
                  </p>
                </div>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    navigate(`/featuredhotel/${item.id}`)
                  }
                  className="group/btn relative h-11 sm:h-12 w-full overflow-hidden rounded-full bg-primary flex items-center justify-center gap-2 transition-all duration-300 hover:opacity-90"
                >
                  <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] text-bg">
                    View Property
                  </span>

                  <ArrowUpRight
                    size={14}
                    className="text-bg transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                  />
                </button>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}
