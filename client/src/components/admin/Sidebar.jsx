import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users as UsersIcon,
  CalendarCheck2,
  Building2,
  Settings as SettingsIcon,
  LogOut,
  Hotel,
  ImageIcon,
  X,
  Utensils,
  Heart,
  Tag,
  Newspaper,
} from "lucide-react";

const navItemClass =
  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition border border-transparent font-medium";
const activeClass =
  "bg-[#b68b4f]/10 border-[#b68b4f]/20 text-[#b68b4f]";
const idleClass = "text-stone-500 hover:text-stone-900 hover:bg-stone-50";

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside
      className={[
        "fixed z-50 inset-y-0 left-0 w-72",
        "bg-white border-r border-stone-200",
        "shadow-[0_0_40px_rgba(0,0,0,0.05)]",
        "transform transition-transform duration-300",
        "lg:translate-x-0 flex flex-col", // Added flex-col for layout control
        open ? "translate-x-0" : "-translate-x-full",
      ].join(" ")}
    >
      {/* Header - Fixed */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-stone-200 shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#d6b36a] via-[#b68b4f] to-[#8a6a2f] flex items-center justify-center shadow-sm">
            <Hotel className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-semibold leading-none text-stone-900">RoyalStay</p>
            <p className="text-xs text-stone-500 mt-1">Admin Panel</p>
          </div>
        </div>

        {/* Close button on mobile */}
        <button
          className="lg:hidden text-stone-500 hover:text-stone-900"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation - Scrollable Section */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/hotels"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <Building2 className="h-4 w-4" />
          Hotels
        </NavLink>
        <NavLink
          to="/admin/images"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <ImageIcon className="h-4 w-4" />
          Hotel Images
        </NavLink>

        <NavLink
          to="/admin/gallery"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <SettingsIcon className="h-4 w-4" />
          Gallery Manager
        </NavLink>

        <NavLink
          to="/admin/featuredhotels"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <ImageIcon className="h-4 w-4" />
          Featured Hotels
        </NavLink>
        <NavLink
          to="/admin/roomvilla"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <ImageIcon className="h-4 w-4" />
          RoomVilla
        </NavLink>
        <NavLink
          to="/admin/dining"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <Utensils className="h-4 w-4" />
          Dining Manager
        </NavLink>
        <NavLink
          to="/admin/wedding-events"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <Heart className="h-4 w-4" />
          Wedding & Events
        </NavLink>
        <NavLink
          to="/admin/offers"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <Tag className="h-4 w-4" />
          Offers Manager
        </NavLink>

        <NavLink
          to="/admin/featureddetailshotels"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <ImageIcon className="h-4 w-4" />
          Featured Hotel Details
        </NavLink>

        <NavLink
          to="/admin/featureddetailshotelsimage"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <ImageIcon className="h-4 w-4" />
          Featured Hotel img
        </NavLink>

        <NavLink
          to="/admin/rooms"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <SettingsIcon className="h-4 w-4" />
          Sanctuaries Room
        </NavLink>

        <NavLink
          to="/admin/alldetails"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <UsersIcon className="h-4 w-4" />
          All Details room
        </NavLink>

        <NavLink
          to="/admin/bookings"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <CalendarCheck2 className="h-4 w-4" />
          Bookings
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <SettingsIcon className="h-4 w-4" />
          Settings
        </NavLink>

        <NavLink
          to="/admin/blogs"
          className={({ isActive }) =>
            [navItemClass, isActive ? activeClass : idleClass].join(" ")
          }
        >
          <Newspaper className="h-4 w-4" />
          Blog Manager
        </NavLink>

        {/* Divider */}
        <div className="pt-3 mt-3 border-t border-stone-200" />

        {/* Logout */}
        <button
          onClick={logout}
          className={[
            navItemClass,
            "w-full text-left text-red-600 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-100",
          ].join(" ")}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </nav>

      {/* Footer - Fixed at Bottom */}
      <div className="p-4 border-t border-stone-200 shrink-0 bg-stone-50/50">
        <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
          <p className="text-sm font-semibold text-stone-800">Admin Tips</p>
          <p className="text-xs text-stone-500 mt-1">
            Users & bookings ko manage karne ke liye sidebar use karo.
          </p>
        </div>
      </div>

      {/* Inline Style for thin scrollbar */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(182, 139, 79, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(182, 139, 79, 0.4);
        }
      `,
        }}
      />
    </aside>
  );
}
