import { useEffect, useState } from "react";
import { CalendarDays, Users, MapPin, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DateRangePicker from "../pages/DateRangePicker";
import GuestsDropdown from "../pages/GuestsDropdown";
import { format } from "date-fns";

const images = [
  "/Copy of ARP08316-HDR copy.jpg",
  "/Copy of ARP08316-HDR copy.jpg",
  "/Copy of ARP08316-HDR copy.jpg",
];

export default function Hero() {
  const navigate = useNavigate();

  const [showDates, setShowDates] = useState(false);
  const [showGuests, setShowGuests] = useState(false);

  const [current, setCurrent] = useState(0);

  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState(null);
  const [rooms, setRooms] = useState([{ adults: 2, children: 0 }]);

  const totalAdults = rooms.reduce((a, r) => a + r.adults, 0);
  const totalRooms = rooms.length;

  /* 🔥 IMAGE SLIDER */
  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(slider);
  }, []);

  const handleSearch = () => {
    if (!destination) return alert("Enter destination");
    if (!dates?.from || !dates?.to) return alert("Select dates");

    navigate("/hotels");
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden">

      {/* ✅ IMAGE SLIDER */}
      {images.map((img, i) => (
        <img loading="lazy"
          key={i}
          src={img}
          alt="bg"
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-1000
            ${i === current ? "opacity-100" : "opacity-0"}
          `}
        />
      ))}

      {/* ✅ OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />

      {/* ✅ CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-[35vh]">

        <p className="mb-4 text-white/70 text-center md:text-left uppercase tracking-widest text-sm sm:text-base">
          Plan Your Stay
        </p>

        <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">

          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/20">

            {/* DESTINATION */}
            <div className="p-4 md:col-span-4 text-white flex flex-col justify-center">
              <p className="text-[10px] tracking-widest uppercase text-white/60 mb-1">
                Destination
              </p>
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Search hotels & resorts"
                  className="bg-transparent w-full outline-none placeholder:text-white/70"
                />
              </div>
            </div>

            {/* DATES */}
            <div className="p-4 md:col-span-4 text-white flex flex-col justify-center">
              <p className="text-[10px] tracking-widest uppercase text-white/60 mb-1">
                Check-In / Check-Out
              </p>
              <button
                onClick={() => setShowDates(true)}
                className="flex gap-2 items-center w-full text-left"
              >
                <CalendarDays size={20} />
                {dates?.from && dates?.to
                  ? `${format(dates.from, "dd MMM")} - ${format(
                      dates.to,
                      "dd MMM yyyy"
                    )}`
                  : "Select dates"}
              </button>
            </div>

            {/* GUESTS */}
            <div className="p-4 md:col-span-3 text-white flex flex-col justify-center">
              <p className="text-[10px] tracking-widest uppercase text-white/60 mb-1">
                Guests
              </p>
              <button
                onClick={() => setShowGuests(true)}
                className="flex gap-2 items-center w-full text-left"
              >
                <Users size={20} />
                {totalAdults} Adults · {totalRooms} Room
              </button>
            </div>

            {/* SEARCH */}
            <div className="p-4 md:col-span-1 flex items-center justify-center">
              <button
                onClick={handleSearch}
                className="bg-[#3B2C26] p-3 md:p-4 rounded-xl hover:scale-105 transition w-full md:w-auto flex justify-center items-center h-full md:h-auto"
              >
                <Search size={20} />
                <span className="md:hidden ml-2">Search</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ✅ MODALS */}
      {showDates && (
        <Modal onClose={() => setShowDates(false)}>
          <DateRangePicker value={dates} onChange={setDates} />
        </Modal>
      )}

      {showGuests && (
        <Modal onClose={() => setShowGuests(false)}>
          <GuestsDropdown data={rooms} setData={setRooms} />
        </Modal>
      )}
    </section>
  );
}

/* ✅ MODAL */
function Modal({ children, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex justify-center items-center bg-black/60 z-50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white p-6 rounded-xl relative w-full max-w-md max-h-[90vh] overflow-y-auto"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}