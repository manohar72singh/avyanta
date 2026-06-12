import { Link } from "react-router-dom";
import {
  Instagram,
  Youtube,
  PhoneCall,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-border bg-bg pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12 overflow-hidden"
    >
      {/* Glow Effects */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] rounded-full bg-primary/8 blur-[140px]" />
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[240px] w-[240px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-3 items-start text-center md:text-left">

          {/* Brand Section */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="font-heading text-xl sm:text-2xl tracking-[0.22em] uppercase text-text">
              Avyanta{" "}
              <span className="text-primary italic normal-case tracking-normal">
                Stay
              </span>
            </h2>

            <div className="mt-4 h-px w-20 bg-gradient-to-r from-primary/70 to-transparent" />

            <p className="mt-6 text-sm leading-relaxed text-text/60 max-w-xs">
              Thoughtful hospitality, shaped by quiet luxury—crafted for calm,
              comfort, and refined detail.
            </p>

            {/* Social Icons */}
            <div className="mt-8 flex justify-center md:justify-start gap-4">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/avyanta_hotels"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-full border border-border bg-bg/60 text-text/55 backdrop-blur-xl
                hover:border-primary hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-full border border-border bg-bg/60 text-text/55 backdrop-blur-xl
                hover:border-primary hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <Youtube size={18} />
              </a>

              {/* TripAdvisor */}
              <a
                href="https://www.tripadvisor.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-full border border-border bg-bg/60 text-text/55 backdrop-blur-xl
                hover:border-primary hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <img loading="lazy"
                  src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg"
                  alt="Tripadvisor"
                  className="h-4"
                />
              </a>

            </div>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-heading text-sm sm:text-base tracking-[0.14em] uppercase text-text">
              Quick Navigation
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-text/60 font-medium">
              {[
                { name: "Featured Hotels", path: "/featuredhotels" },
                { name: "Luxury Rooms", path: "/hotels" },
                { name: "Booking Guide", path: "/booking" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="hover:text-primary hover:pl-2 transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-heading text-sm sm:text-base tracking-[0.14em] uppercase text-text">
              Concierge
            </h3>

            <div className="mt-6 space-y-6 text-sm w-full max-w-xs">

              {/* Phone */}
              <div className="flex items-center gap-4 group justify-center md:justify-start">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl border border-border bg-bg/60 text-primary backdrop-blur-xl">
                  <PhoneCall size={16} />
                </div>
                <div>
                  <p className="text-text/45 text-[10px] uppercase tracking-[0.22em] font-bold">
                    Call Us
                  </p>
                  <a
                    href="tel:+918679222309"
                    className="text-text/80 hover:text-primary"
                  >
                    +91 8679222309
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 group justify-center md:justify-start">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl border border-border bg-bg/60 text-primary backdrop-blur-xl">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-text/45 text-[10px] uppercase tracking-[0.22em] font-bold">
                    Email
                  </p>
                  <a
                    href="mailto:avyantahotels@gmail.com"
                    className="text-text/80 hover:text-primary"
                  >
                    avyantahotels@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 group justify-center md:justify-start">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl border border-border bg-bg/60 text-primary backdrop-blur-xl">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-text/45 text-[10px] uppercase tracking-[0.22em] font-bold">
                    Visit
                  </p>
                  <a
                    href="https://www.google.com/maps/place/Rishikesh,+Uttarakhand"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text/80 text-xs hover:text-primary"
                  >
                    1, Manjola Village Bhogpur-Kaudasi Road, Bhogpur,
                    Ranipokhari, Rishikesh, Uttarakhand 248143
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">

          {/* Copyright */}
          <p className="text-[10px] uppercase tracking-[0.22em] text-text/40">
            © {new Date().getFullYear()} Avyanta. Crafted with care.
          </p>

          {/* Developer Credit */}
          <a
            href="https://urgentitsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.22em] text-text/40 hover:text-primary transition-all duration-300"
          >
            Developed By Urgent IT Solution
          </a>

          {/* Policies */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[10px] uppercase tracking-[0.22em] text-text/40">
            <Link
              to="/privacy"
              onClick={scrollToTop}
              className="hover:text-primary transition-all duration-300"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              onClick={scrollToTop}
              className="hover:text-primary transition-all duration-300"
            >
              Terms of Use
            </Link>

            <Link
              to="/cookies"
              onClick={scrollToTop}
              className="hover:text-primary transition-all duration-300"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}