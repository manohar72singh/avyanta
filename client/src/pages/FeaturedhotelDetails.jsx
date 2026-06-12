import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft, X, Loader2, MapPin, Users, Bed, Clock, ShieldCheck, Wifi, Car, Coffee
} from "lucide-react";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const HOTEL_API = `${BASE}/api/featuredetailshotels`;
const IMAGE_API = `${BASE}/api/featuredetailshotelsimage`;
const BOOKING_API = `${BASE}/api/hotel-bookings`;

export default function FeaturedHotelDetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(null);

  // Booking states
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    if (!id) return;
    window.scrollTo(0, 0);
    loadHotel();
  }, [id]);

  const loadHotel = async () => {
    try {
      setLoading(true);
      const hotelRes = await axios.get(`${HOTEL_API}/${id}`);
      const hotelData = hotelRes.data.hotel || null;
      setHotel(hotelData);

      let imageRes = { data: [] };
      if (hotelData?.id) {
        imageRes = await axios.get(`${IMAGE_API}/${hotelData.id}/images`);
      }

      const images = Array.isArray(imageRes.data)
        ? imageRes.data.map((img) => {
            const cleanPath = img.image_url.startsWith("/")
              ? img.image_url
              : `/${img.image_url}`;
            return {
              ...img,
              full_url: `${BASE}${cleanPath}`,
            };
          })
        : [];

      setGallery(images);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    try {
      await axios.post(BOOKING_API, {
        hotel_id: hotel.id,
        hotel_name: hotel.name,
        user_name: userName,
        user_email: userEmail,
        user_phone: userPhone,
        check_in: checkIn,
        check_out: checkOut,
        guests: guests,
        total_price: hotel.price_per_night,
      });

      alert("Booking successful");
    } catch (err) {
      console.error(err);
      alert("Booking failed");
    }
  };

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );

  if (!hotel)
    return (
      <div className="min-h-screen bg-bg pt-32 text-center px-4">
        <h2 className="font-heading text-xl sm:text-2xl text-muted uppercase tracking-widest">
          Hotel Not Found
        </h2>
        <Link
          to="/hotels"
          className="mt-6 inline-block text-primary font-bold border-b border-primary"
        >
          Back to Hotels
        </Link>
      </div>
    );

  const imgSrc = hotel.image_url ? `${BASE}${hotel.image_url}` : "/fallback.jpg";
  const galleryImgs = gallery.length > 0 ? gallery.map((img) => img.full_url) : [imgSrc, imgSrc, imgSrc, imgSrc];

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
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              Premium Stay
            </span>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* LEFT */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-12">

            {/* MAIN IMAGE */}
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

            {/* TITLE & INFO */}
            <div className="space-y-4 sm:space-y-6">
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary uppercase leading-tight">
                {hotel.name}
              </h1>

              <div className="flex flex-wrap gap-4 sm:gap-8 py-4 sm:py-6 border-y">
                <DetailItem icon={MapPin} label={hotel.city} />
                <DetailItem icon={Users} label={`${hotel.max_guests || 2} Guests`} />
                <DetailItem icon={Bed} label={hotel.bed_type || "King Suite"} />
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
                {galleryImgs.slice(0, 4).map((src, i) => (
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

          {/* RIGHT - BOOKING CARD */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6 sm:space-y-8">

              <div className="bg-white border rounded-xl sm:rounded-2xl p-5 sm:p-8">

                <p className="text-2xl sm:text-3xl font-heading text-primary">
                  ₹{Number(hotel.price_per_night).toLocaleString("en-IN")}
                  <span className="text-sm text-muted"> /night</span>
                </p>

                <div className="space-y-4 mt-6">
                  <BookingInput label="Full Name" value={userName} onChange={(e) => setUserName(e.target.value)} />
                  <BookingInput label="Email" type="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
                  <BookingInput label="Phone" value={userPhone} onChange={(e) => setUserPhone(e.target.value)} />
                  <BookingInput label="Check-in" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                  <BookingInput label="Check-out" type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                  <BookingInput label="Guests" type="number" value={guests} onChange={(e) => setGuests(e.target.value)} />
                </div>

                <button
                  onClick={handleBooking}
                  className="w-full mt-6 sm:mt-8 bg-primary text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm uppercase"
                >
                  Book Now
                </button>

              </div>

              {/* AMENITIES */}
              <div className="border rounded-xl sm:rounded-2xl p-5 sm:p-8">
                <h4 className="text-xs sm:text-sm font-bold text-primary mb-4">
                  Amenities
                </h4>
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {hotel.has_wifi && <AmenityItem icon={Wifi} label="WiFi" />}
                  {hotel.has_breakfast && <AmenityItem icon={Coffee} label="Breakfast" />}
                  {hotel.has_parking && <AmenityItem icon={Car} label="Parking" />}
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
      <span className="text-xs sm:text-sm uppercase">{label}</span>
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
