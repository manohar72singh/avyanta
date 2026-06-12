import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Hotel,
  Star,
  MapPin,
  Users,
  BedDouble,
  Wifi,
  Car,
  Coffee,
  Sparkles,
  ArrowRight,
  Loader2,
  AlertTriangle,
  Search,
  SlidersHorizontal,
} from "lucide-react";

export default function Hotels() {
  const API_BASE = useMemo(
    () => import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
    []
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [hotels, setHotels] = useState([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Recommended");

  const fetchHotels = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(`${API_BASE}/api/hotels`);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data?.message || "Failed to load hotels.");

      setHotels(data.hotels || data || []);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const filtered = useMemo(() => {
    let list = [...hotels];

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (h) =>
          (h.name || "").toLowerCase().includes(q) ||
          (h.city || "").toLowerCase().includes(q)
      );
    }

    if (sort === "Price: Low")
      list.sort(
        (a, b) =>
          Number(a.price_per_night || 0) -
          Number(b.price_per_night || 0)
      );

    if (sort === "Price: High")
      list.sort(
        (a, b) =>
          Number(b.price_per_night || 0) -
          Number(a.price_per_night || 0)
      );

    if (sort === "Top Rated")
      list.sort(
        (a, b) =>
          Number(b.rating || 0) - Number(a.rating || 0)
      );

    return list;
  }, [hotels, query, sort]);

  return (
    <main className="relative min-h-screen bg-bg text-text overflow-hidden">

      {/* Background blur */}
      <div className="pointer-events-none absolute -top-40 sm:-top-48 left-1/2 h-[400px] sm:h-[600px] w-[400px] sm:w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[250px] sm:h-[400px] w-[250px] sm:w-[400px] rounded-full bg-primary/5 blur-[100px]" />

      <section className="relative pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* HERO HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">

            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/50 px-3 sm:px-4 py-1 backdrop-blur-md mb-4 sm:mb-6">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-text/70">
                  Premium Selection
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-text leading-tight uppercase">
                Handpicked{" "}
                <span className="text-primary italic normal-case font-serif">
                  Luxury
                </span>{" "}
                stays
              </h1>
            </div>

            <p className="max-w-xs text-xs sm:text-sm text-text/60 leading-relaxed border-l border-primary/30 pl-4">
              Discover a curated collection of world-class hotels verified for excellence.
            </p>

          </div>


          {/* SEARCH BAR */}
          <div className="sticky top-3 sm:top-6 z-30 mb-10 sm:mb-12">

            <div className="rounded-2xl sm:rounded-3xl border border-border bg-white/70 p-2 backdrop-blur-2xl shadow-lg">

              <div className="flex flex-col lg:flex-row gap-2">

                {/* search input */}
                <div className="relative w-full lg:flex-1">

                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />

                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search destination or hotel name..."
                    className="h-12 sm:h-14 w-full rounded-xl sm:rounded-2xl bg-transparent pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  />

                </div>

                {/* filters */}
                <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">

                  <div className="relative flex-1 sm:w-48">

                    <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text/40" />

                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="h-12 sm:h-14 w-full rounded-xl sm:rounded-2xl border border-border bg-white/50 pl-11 pr-4 text-xs font-bold uppercase tracking-wider outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="Recommended">Recommended</option>
                      <option value="Top Rated">Top Rated</option>
                      <option value="Price: Low">Price: Low</option>
                      <option value="Price: High">Price: High</option>
                    </select>

                  </div>

                  <button
                    onClick={fetchHotels}
                    disabled={loading}
                    className="h-12 sm:h-14 px-6 rounded-xl sm:rounded-2xl bg-text text-bg text-xs font-bold uppercase tracking-widest hover:bg-text/90 disabled:opacity-50 flex items-center justify-center"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Refresh"
                    )}
                  </button>

                </div>

              </div>

            </div>

            <div className="mt-3 px-2 sm:px-6">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-text/40">
                Found <span className="text-primary">{filtered.length}</span> Results
              </p>
            </div>

          </div>


          {/* ERROR */}
          {message && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-red-600 flex items-center gap-3">
              <AlertTriangle className="h-5 w-5" />
              <p className="text-sm">{message}</p>
            </div>
          )}


          {/* GRID */}
          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-3
            gap-6
            sm:gap-8
          ">
            {filtered.map((h) => (
              <HotelCard key={h.id} h={h} API_BASE={API_BASE} />
            ))}
          </div>


          {/* EMPTY */}
          {!loading && filtered.length === 0 && (
            <div className="py-16 sm:py-20 text-center">
              <Hotel className="h-10 w-10 mx-auto text-primary/40 mb-4" />
              <h3 className="text-lg sm:text-xl font-heading uppercase">
                No Matches Found
              </h3>
              <p className="text-sm text-text/50">
                Try adjusting your search.
              </p>
            </div>
          )}

        </div>

      </section>

    </main>
  );
}



function HotelCard({ h, API_BASE }) {

  const imgSrc =
    h.image_url && h.image_url.startsWith("/uploads/")
      ? `${API_BASE}${h.image_url}`
      : h.image_url ||
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb210ff";

  const rating = Number(h.rating || 0).toFixed(1);
  const price = Number(h.price_per_night || 0);

  const hasWifi = Number(h.has_wifi) === 1;
  const hasParking = Number(h.has_parking) === 1;
  const hasBreakfast = Number(h.has_breakfast) === 1;

  return (
    <article className="group flex flex-col h-full rounded-3xl border border-border bg-white/40 backdrop-blur-sm hover:shadow-xl transition-all duration-500">

      {/* IMAGE */}
      <div className="relative m-2 sm:m-3 overflow-hidden rounded-2xl h-52 sm:h-64">

        <img loading="lazy"
          src={imgSrc}
          alt={h.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-[9px] font-bold">
          {h.city || "Exclusive"}
        </div>

        <div className="absolute top-3 right-3 bg-primary text-bg px-2 py-1 rounded-full text-[10px] flex items-center gap-1">
          <Star className="h-3 w-3 fill-current" />
          {rating}
        </div>

      </div>


      {/* CONTENT */}
      <div className="flex flex-col flex-1 p-4 sm:p-6">

        <h3 className="text-base sm:text-lg font-heading uppercase mb-2">
          {h.name}
        </h3>

        <div className="flex items-center justify-between mb-4">

          <div className="flex gap-2 text-text/40 text-xs">
            {hasWifi && <Wifi className="h-4 w-4" />}
            {hasParking && <Car className="h-4 w-4" />}
            {hasBreakfast && <Coffee className="h-4 w-4" />}
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase text-primary">
              Per Night
            </p>
            <p className="text-lg sm:text-xl font-bold">
              ₹{price.toLocaleString("en-IN")}
            </p>
          </div>

        </div>

        <Link
          to={`/hotels/${h.id}`}
          className="mt-auto bg-primary/10 hover:bg-primary hover:text-white text-primary text-xs font-bold uppercase tracking-widest py-3 rounded-xl flex items-center justify-center gap-2 transition"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </Link>

      </div>

    </article>
  );
}
