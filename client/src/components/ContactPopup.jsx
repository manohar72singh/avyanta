import { useEffect, useState } from "react";
import { X, MessageCircle } from "lucide-react";

export default function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // ✅ ENV BASE URL
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Detect screen size properly
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Open popup after scroll (only once per session)
  useEffect(() => {
    const hasOpened = sessionStorage.getItem("contactPopupShown");

    if (hasOpened) return;

    const handleScroll = () => {
      if (window.scrollY > 150) {
        if (!isMobile) {
          setOpen(true);
        }
        sessionStorage.setItem("contactPopupShown", "true");
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const data = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      subject: e.target.subject?.value || "",
      message: e.target.message.value,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus({ type: "success", message: result.message });
        e.target.reset();

        setTimeout(() => {
          setOpen(false);
          setMobileOpen(false);
        }, 2000);
      } else {
        setStatus({
          type: "error",
          message: result.error || "Something went wrong",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    }

    setLoading(false);
  };

  // Desktop Modal
  const desktopModal = open && (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl p-8 shadow-2xl animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-gray-600 hover:text-black"
        >
          <X size={22} />
        </button>

        <h2 className="text-3xl font-bold text-center">
          Let’s Get In Touch
        </h2>

        {status && (
          <p
            className={`text-center mb-4 font-medium ${
              status.type === "success"
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {status.message}
          </p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border-2 rounded-lg"
            required
          />
          <input
            name="phone"
            type="tel"
            placeholder="Your Phone"
            className="w-full p-3 border-2 rounded-lg"
            required
          />
          <input
            name="subject"
            type="text"
            placeholder="Subject"
            className="w-full p-3 border-2 rounded-lg"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            className="w-full p-3 border-2 rounded-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg text-white bg-primary hover:opacity-90"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );

  // Mobile Floating Button
  const mobileButton =
    isMobile && !mobileOpen && (
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full shadow-lg"
      >
        <MessageCircle size={20} /> Contact
      </button>
    );

  const mobileModal =
    mobileOpen && (
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4"
        onClick={() => setMobileOpen(false)}
      >
        <div
          className="relative w-full max-w-md bg-white rounded-t-2xl p-6 animate-scaleIn"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 text-gray-600"
          >
            <X size={22} />
          </button>

          <h2 className="text-xl font-bold text-center mb-2">
            Contact Us
          </h2>

          <form className="space-y-3" onSubmit={handleSubmit}>
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border-2 rounded-lg"
              required
            />
            <input
              name="phone"
              type="tel"
              placeholder="Your Phone"
              className="w-full p-3 border-2 rounded-lg"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="3"
              className="w-full p-3 border-2 rounded-lg"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 rounded-lg text-white bg-primary"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    );

  return (
    <>
      {desktopModal}
      {mobileButton}
      {mobileModal}

      <style>
        {`
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        `}
      </style>
    </>
  );
}