// Navbar.jsx (AVYANTA — Fully Responsive Mobile Optimized)
import { useEffect, useMemo, useState } from "react";
import { Menu, X, User, ChevronDown } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const LINKS = [
  { name: "Home", to: "/" },
  { name: "Hotels", to: "/hotels" },
  { name: "About Us", to: "/about" },
  { name: "Gallery", to: "/gallery" },
  { name: "Blog", to: "/blog" },
  { name: "Contact", to: "/contact" },
  {
    name: "Explore",
    to: "#",
    dropdown: [
      { name: "Rooms & Villas", to: "luxury-rooms-in-rishikesh" },
      { name: "Dining", to: "/best-restaurant-in-rishikesh" },
      { name: "Wedding Event", to: "/destination-wedding-in-rishikesh" },
      { name: "Offers", to: "/resort-offers-in-rishikesh" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { pathname } = useLocation();

  // scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  // close menu on route change
  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // prevent scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const headerClass = useMemo(() => {
    return scrolled
      ? "bg-bg/95 backdrop-blur-xl border-b border-border shadow-sm py-3"
      : "bg-transparent py-5";
  }, [scrolled]);

  const desktopLink =
    "font-body text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors relative";

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${headerClass}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* LOGO */}
            <NavLink to="/" className="flex items-center">
              <img loading="lazy"
                src="/logo.png"
                alt="AVYANTA"
                className="h-10 w-auto object-contain"
              />
            </NavLink>

            {/* DESKTOP MENU */}
            <nav className="hidden lg:flex items-center gap-10">
              {LINKS.map((l) =>
                l.dropdown ? (
                  <div
                    key={l.name}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      className={`${desktopLink} flex items-center gap-1`}
                    >
                      {l.name} <ChevronDown size={12} />
                    </button>
                    <div
                      className={`absolute top-full left-0 mt-2 w-48 bg-bg border border-border rounded-md shadow-lg py-2 transition-all ${dropdownOpen
                          ? "opacity-100 visible"
                          : "opacity-0 invisible"
                        }`}
                    >
                      {l.dropdown.map((d) => (
                        <NavLink
                          key={d.name}
                          to={d.to}
                          className="block px-4 py-2 text-sm text-text/80 hover:text-primary hover:bg-bg/50 transition"
                        >
                          {d.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={l.name}
                    to={l.to}
                    className={({ isActive }) =>
                      `${desktopLink} ${isActive
                        ? "text-primary"
                        : "text-text/70 hover:text-primary"
                      }`
                    }
                  >
                    {l.name}
                  </NavLink>
                ),
              )}
            </nav>

            {/* DESKTOP ACTIONS */}
            <div className="hidden lg:flex items-center gap-6 font-body">
              <NavLink
                to="/login"
                className="flex items-center gap-2 text-[11px] uppercase text-text/70 hover:text-primary"
              >
                <User size={14} />
                Login
              </NavLink>

              <NavLink
                to="/signup"
                className="bg-primary text-bg px-6 py-2 rounded-full text-[11px] uppercase hover:bg-primaryHover"
              >
                Sign Up
              </NavLink>
            </div>

            {/* MOBILE BUTTON */}
            <button
              className="lg:hidden z-[1100]"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <X size={26} className="text-text" />
              ) : (
                <Menu size={26} className="text-text" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU */}
      <div
        className={`fixed inset-0 bg-bg z-[999] transition-all duration-500 ${open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }`}
      >
        {/* CENTER CONTENT */}
        <div className="flex flex-col justify-start sm:justify-center items-center h-full overflow-y-auto pt-24 pb-12">
          {/* LINKS */}
          <div className="flex flex-col items-center gap-8">
            {LINKS.map((l) =>
              l.dropdown ? (
                <div key={l.name} className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="text-xl font-body uppercase tracking-widest flex items-center gap-1"
                  >
                    {l.name} <ChevronDown size={14} />
                  </button>
                  {dropdownOpen &&
                    l.dropdown.map((d) => (
                      <NavLink
                        key={d.name}
                        to={d.to}
                        className="text-lg font-body uppercase tracking-widest text-text hover:text-primary transition"
                      >
                        {d.name}
                      </NavLink>
                    ))}
                </div>
              ) : (
                <NavLink
                  key={l.name}
                  to={l.to}
                  className="text-xl font-body uppercase tracking-widest transition text-text hover:text-primary"
                >
                  {l.name}
                </NavLink>
              ),
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-12 flex flex-col gap-4 w-[200px]">
            <NavLink
              to="/login"
              className="border border-border py-3 text-center uppercase text-sm hover:border-primary hover:text-primary transition"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className="bg-primary py-3 text-center uppercase text-sm text-bg hover:bg-primaryHover transition"
            >
              Sign Up
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}
