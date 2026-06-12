import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  Loader2,
  Users,
  Bed,
  ShieldCheck,
  Wifi,
  Car,
  Coffee
} from "lucide-react";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const ROOM_API = `${BASE}/api/allrooms`;
const BOOKING_API = `${BASE}/api/hotel-bookings`;

export default function RoomDetail() {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    console.log("Fetching room ID:", id);
    loadRoom();
  }, [id]);

  const loadRoom = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(`${ROOM_API}/${id}`);

      console.log("Room API response:", res.data);

      setRoom(res.data || null);
    } catch (err) {
      console.error("ROOM FETCH ERROR:", err.response?.data || err.message);
      setRoom(null);
      setError("Room not found");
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
        room_id: room.id,
        room_name: room.name,
        user_name: userName,
        user_email: userEmail,
        user_phone: userPhone,
        check_in: checkIn,
        check_out: checkOut,
        guests: guests,
        total_price: room.price_per_night
      });

      alert("Booking successful ✅");
    } catch (err) {
      console.error("BOOKING ERROR:", err.response?.data || err.message);
      alert("Booking failed ❌");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="min-h-screen bg-bg pt-32 text-center px-4">
        <h2 className="font-heading text-xl sm:text-2xl text-muted uppercase tracking-widest">
          Room Not Found
        </h2>
        <Link
          to="/hotels"
          className="mt-6 inline-block text-primary font-bold border-b border-primary"
        >
          Back to Hotels
        </Link>
      </div>
    );
  }

  const imgSrc = room.image_url
    ? `${BASE}${room.image_url}`
    : "/fallback.jpg";

  return (
    <main className="bg-bg min-h-screen text-text">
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
          <div className="text-primary text-[10px] font-black uppercase tracking-[0.3em]">
            Premium Stay
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* LEFT */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-12">

            <div className="overflow-hidden rounded-xl sm:rounded-2xl">
              <div className="aspect-[16/10] sm:aspect-[16/9]">
                <img loading="lazy"
                  src={imgSrc}
                  className="w-full h-full object-cover"
                  alt={room.name}
                />
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary uppercase leading-tight">
                {room.name}
              </h1>

              <div className="flex flex-wrap gap-4 sm:gap-8 py-4 sm:py-6 border-y">
                <DetailItem icon={Users} label={`${room.max_guests || 2} Guests`} />
                <DetailItem icon={Bed} label={room.bed_type || "Standard Bed"} />
              </div>

              <p className="text-muted text-sm sm:text-base lg:text-lg italic">
                {room.description}
              </p>
            </div>

          </div>

          {/* RIGHT */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6 sm:space-y-8">

              <div className="bg-white border rounded-xl sm:rounded-2xl p-5 sm:p-8">

                <p className="text-2xl sm:text-3xl font-heading text-primary">
                  ₹{Number(room.price_per_night || 0).toLocaleString("en-IN")}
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

              <div className="border rounded-xl sm:rounded-2xl p-5 sm:p-8">
                <h4 className="text-xs sm:text-sm font-bold text-primary mb-4">
                  Amenities
                </h4>
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {room.has_wifi == 1 && <AmenityItem icon={Wifi} label="WiFi" />}
                  {room.has_breakfast == 1 && <AmenityItem icon={Coffee} label="Breakfast" />}
                  {room.has_ac == 1 && <AmenityItem icon={Car} label="AC" />}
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
