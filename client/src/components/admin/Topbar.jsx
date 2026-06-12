import React, { useEffect, useState } from "react";
import { Menu, Search, LogOut, UserCircle2, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

const getStoredUser = () => {
  const u =
    localStorage.getItem("user") || sessionStorage.getItem("user") || null;
  try {
    return u ? JSON.parse(u) : null;
  } catch {
    return null;
  }
};

export default function Topbar({ onMenu }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(getStoredUser());

  // If user changes in storage later
  useEffect(() => {
    const sync = () => setUser(getStoredUser());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-stone-200 bg-white sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          className="lg:hidden rounded-xl border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-900"
          onClick={onMenu}
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex flex-col">
          <p className="text-sm font-semibold text-stone-900">Admin Dashboard</p>
          <p className="text-xs text-stone-500">
            {user?.email ? `Logged in: ${user.email}` : "Manage your platform"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications/Search */}
        <div className="hidden sm:flex h-10 w-10 rounded-xl bg-stone-50 border border-stone-200 items-center justify-center">
          <Bell className="h-4 w-4 text-stone-500" />
        </div>

        {/* User badge */}
        <div className="hidden md:flex items-center gap-2 rounded-2xl border border-stone-200 bg-stone-50 px-3 h-10">
          <UserCircle2 className="h-4 w-4 text-stone-500" />
          <span className="text-sm text-stone-700 font-medium">
            {user?.email || "Admin"}
          </span>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="rounded-2xl border border-stone-200 bg-white px-3 h-10 text-sm text-stone-600 hover:text-stone-900 hover:bg-stone-50 inline-flex items-center gap-2"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
