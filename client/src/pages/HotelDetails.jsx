import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft, Star, MapPin, Users, BedDouble, Wifi, Car, Coffee,
  Sparkles, ShieldCheck, Clock, X, Loader2
} from "lucide-react";
import axios from "axios";

export default function HotelDetails() {
  const { id } = useParams();

  const API_BASE = useMemo(
    () => import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
    []
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [hotel, setHotel] = useState(null);
  const [images, setImages] = useState([]);
  const [selectedImg, setSelectedImg] = useState(null);

  const [bookingData, setBookingData] = useState({
    user_name: "",
    user_email: "",
    user_phone: "",
    check_in: "",
    check_out: "",
    guests: 1,
  });

  /* ================= FETCH ================= */

  const fetchHotel = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/hotels/${id}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Hotel not found");
      setHotel(data.hotel);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchImages = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/hotels/${id}/images`);
      const data = await res.json().catch(() => ({}));
      if (res.ok) setImages(data.images || []);
    } catch {}
  };

  useEffect(() => {
    if (!id) return;
    window.scrollTo(0, 0);
    fetchHotel();
    fetchImages();
  }, [id]);

  /* ================= BOOKING ================= */

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReserve = async () => {
    if (!hotel) return;
    try {
      const payload = {
        hotel_id: hotel.id,
        hotel_name: hotel.name,
        total_price: hotel.price_per_night, // price automatically
        ...bookingData,
      };
      const res = await axios.post(`${API_BASE}/api/hotel-bookings`, payload);
      if (res.data.success) {
        alert("Booking Successful! Check your email for confirmation.");
        setBookingData({
          user_name: "",
          user_email: "",
          user_phone: "",
          check_in: "",
          check_out: "",
          guests: 1,
        });
      }
    } catch (err) {
      console.error(err);
      alert("Booking Failed: " + (err.response?.data?.message || err.message));
    }
  };

  /* ================= LOADING ================= */

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );

  if (message || !hotel)
    return (
      <div className="min-h-screen bg-bg pt-32 text-center px-4">
        <h2 className="font-heading text-xl sm:text-2xl text-muted uppercase tracking-widest">
          {message || "Hotel Not Found"}
        </h2>

        <Link
          to="/hotels"
          className="mt-6 inline-block text-primary font-bold border-b border-primary"
        >
          Back to Hotels
        </Link>
      </div>
    );

  /* ================= IMAGE ================= */

  const getFullImgPath = (path) => {
    if (!path)
      return "https://images.unsplash.com/photo-1566073771259-6a8506099945";

    return path.startsWith("/uploads/") ? `${API_BASE}${path}` : path;
  };

  const imgSrc = getFullImgPath(hotel.image_url);

  const gallery =
    images.length > 0
      ? images.map((img) => getFullImgPath(img.image_url))
      : [imgSrc, imgSrc, imgSrc, imgSrc];

  /* ================= UI ================= */

  return (
    <main className="bg-bg min-h-screen text-text">

      {/* LIGHTBOX */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-6"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white">
            <X className="h-8 w-8 sm:h-10 sm:w-10" />
          </button>

          <img loading="lazy"
            src={selectedImg}
            className="max-w-full max-h-[85vh] sm:max-h-[90vh] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20 sm:pt-24 pb-16 sm:pb-20">

        {/* TOP BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-10">

          <Link
            to="/hotels"
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="h-4 w-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              Royal Stay Experience
            </span>
          </div>

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* LEFT */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-12">

            {/* IMAGE */}
            <div
              className="overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer"
              onClick={() => setSelectedImg(imgSrc)}
            >
              <div className="aspect-[16/10] sm:aspect-[16/9]">
                <img loading="lazy"
                  src={imgSrc}
                  className="w-full h-full object-cover hover:scale-105 transition"
                />
              </div>
            </div>

            {/* TITLE */}
            <div className="space-y-4 sm:space-y-6">

              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary uppercase leading-tight">
                {hotel.name}
              </h1>

              <div className="flex flex-wrap gap-4 sm:gap-8 py-4 sm:py-6 border-y">

                <DetailItem icon={MapPin} label={hotel.city} />

                <DetailItem
                  icon={Users}
                  label={`${hotel.max_guests || "2-4"} Guests`}
                />

                <DetailItem
                  icon={BedDouble}
                  label={hotel.bed_type || "King Suite"}
                />

              </div>

              <p className="text-muted text-sm sm:text-base lg:text-lg italic">
                {hotel.description}
              </p>

            </div>

            {/* GALLERY */}
            <div>

              <h3 className="text-lg sm:text-xl font-heading text-primary mb-4">
                Gallery
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">

                {gallery.slice(0, 4).map((src, i) => (
                  <div
                    key={i}
                    className="aspect-square overflow-hidden rounded-lg sm:rounded-xl cursor-pointer"
                    onClick={() => setSelectedImg(src)}
                  >
                    <img loading="lazy"
                      src={src}
                      className="w-full h-full object-cover hover:scale-110 transition"
                    />
                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <aside className="lg:col-span-5">

            <div className="lg:sticky lg:top-28 space-y-6 sm:space-y-8">

              {/* BOOK CARD */}
              <div className="bg-white border rounded-xl sm:rounded-2xl p-5 sm:p-8">

                <p className="text-2xl sm:text-3xl font-heading text-primary">
                  ₹{Number(hotel.price_per_night).toLocaleString("en-IN")}
                  <span className="text-sm text-muted"> /night</span>
                </p>

                <div className="space-y-4 mt-6">

                  <BookingInput
                    label="Name"
                    name="user_name"
                    value={bookingData.user_name}
                    onChange={handleBookingChange}
                  />

                  <BookingInput
                    label="Email"
                    name="user_email"
                    type="email"
                    value={bookingData.user_email}
                    onChange={handleBookingChange}
                  />

                  <BookingInput
                    label="Phone"
                    name="user_phone"
                    value={bookingData.user_phone}
                    onChange={handleBookingChange}
                  />

                  <BookingInput
                    label="Arrival"
                    name="check_in"
                    type="date"
                    value={bookingData.check_in}
                    onChange={handleBookingChange}
                  />

                  <BookingInput
                    label="Departure"
                    name="check_out"
                    type="date"
                    value={bookingData.check_out}
                    onChange={handleBookingChange}
                  />

                  <BookingInput
                    label="Guests"
                    name="guests"
                    type="number"
                    min={1}
                    value={bookingData.guests}
                    onChange={handleBookingChange}
                  />

                </div>

                <button
                  onClick={handleReserve}
                  className="w-full mt-6 sm:mt-8 bg-primary text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm uppercase"
                >
                  Reserve
                </button>

              </div>

              {/* AMENITIES */}
              <div className="border rounded-xl sm:rounded-2xl p-5 sm:p-8">

                <h4 className="text-xs sm:text-sm font-bold text-primary mb-4">
                  Amenities
                </h4>

                <div className="grid grid-cols-2 gap-4 sm:gap-6">

                  {Number(hotel.has_wifi) === 1 && (
                    <AmenityItem icon={Wifi} label="WiFi" />
                  )}

                  {Number(hotel.has_breakfast) === 1 && (
                    <AmenityItem icon={Coffee} label="Breakfast" />
                  )}

                  {Number(hotel.has_parking) === 1 && (
                    <AmenityItem icon={Car} label="Parking" />
                  )}

                  <AmenityItem icon={ShieldCheck} label="Security" />

                </div>

              </div>

            </div>

          </aside>

        </div>

      </section>
    </main>
  );
}

/* COMPONENTS */

function DetailItem({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
      <span className="text-xs sm:text-sm uppercase">
        {label}
      </span>
    </div>
  );
}

function BookingInput({ label, ...props }) {
  return (
    <div>
      <label className="text-xs block mb-1">{label}</label>

      <input
        {...props}
        className="w-full border rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-sm"
      />
    </div>
  );
}

function AmenityItem({ icon: Icon, label }) {
  return (
    <div className="flex flex-col items-center text-center gap-2">
      <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
      <span className="text-xs">{label}</span>
    </div>
  );
}
