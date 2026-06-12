// src/components/admin/AdminBookings.jsx

import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  RefreshCw,
  Loader2,
  Calendar,
  Users,
  Mail,
  Phone,
  Hotel,
  Search,
  ChevronLeft,
  ChevronRight,
  FileText
} from "lucide-react";

/* ================= CONFIG ================= */

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API = `${BASE}/api/hotel-bookings`;

const ITEMS_PER_PAGE = 8;

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  /* ================= FETCH ================= */
  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  /* ================= SEARCH FILTER ================= */
  const filteredBookings = useMemo(() => {
    const q = search.toLowerCase();
    return bookings.filter(
      (b) =>
        b.hotel_name?.toLowerCase().includes(q) ||
        b.user_name?.toLowerCase().includes(q) ||
        b.user_email?.toLowerCase().includes(q) ||
        b.user_phone?.toLowerCase().includes(q)
    );
  }, [bookings, search]);

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(filteredBookings.length / ITEMS_PER_PAGE);
  const paginatedBookings = filteredBookings.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  /* ================= FORMAT DATE ================= */
  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /* ================= EXPORT CSV / EXCEL ================= */
  const exportCSV = () => {
    if (!filteredBookings.length) return;
    const headers = ["ID", "Hotel", "Guest", "Email", "Phone", "Check In", "Check Out", "Guests", "Created"];
    const rows = filteredBookings.map((b) => [
      b.id,
      b.hotel_name,
      b.user_name || "Guest",
      b.user_email || "-",
      b.user_phone || "-",
      formatDate(b.check_in),
      formatDate(b.check_out),
      b.guests,
      formatDate(b.created_at),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `hotel_bookings_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-transparent text-stone-900 p-6 md:p-10">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-serif text-stone-700">
              Booking <span className="italic text-stone-500">Registry</span>
            </h1>
            <p className="text-stone-400 text-[10px] uppercase tracking-[0.4em] mt-2">
              Monitor All Guest Reservations
            </p>
          </div>

          {/* SEARCH + SYNC + EXPORT */}
          <div className="flex items-center gap-4">
            {/* SEARCH */}
            <div className="relative">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search bookings..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="bg-white shadow-sm border border-stone-200 rounded-full pl-10 pr-4 py-2 text-sm focus:border-[#D8C6AE]/50 outline-none w-[220px]"
              />
            </div>

            {/* SYNC BUTTON */}
            <button
              onClick={fetchBookings}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-400 hover:text-stone-700 bg-white shadow-sm px-5 py-3 rounded-full border border-stone-200 transition-all"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
              Sync
            </button>

            {/* EXPORT BUTTON */}
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-400 hover:text-stone-700 bg-white shadow-sm px-5 py-3 rounded-full border border-stone-200 transition-all"
            >
              <FileText size={14} />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/[0.02] border border-stone-100 rounded-[2.5rem] overflow-hidden backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead>
                <tr className="bg-white/[0.03] text-[10px] uppercase tracking-[0.35em] text-stone-700/70">
                  <th className="px-8 py-6">Hotel</th>
                  <th className="px-6 py-6">Guest</th>
                  <th className="px-6 py-6">Contact</th>
                  <th className="px-6 py-6">Stay</th>
                  <th className="px-8 py-6">Guests</th>
                  <th className="px-8 py-6">Created</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {paginatedBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.02]">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <Hotel size={16} className="text-stone-700/60" />
                        <div>
                          <div className="text-stone-700">{b.hotel_name}</div>
                          <div className="text-[9px] text-stone-900/20">BOOKING_ID_{b.id}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-6">{b.user_name || "Guest"}</td>

                    <td className="px-6 py-6">
                      <div className="text-stone-500 flex items-center gap-2">
                        <Mail size={12} />
                        {b.user_email}
                      </div>
                      <div className="text-stone-400 flex items-center gap-2 mt-1">
                        <Phone size={12} />
                        {b.user_phone}
                      </div>
                    </td>

                    <td className="px-6 py-6 text-stone-500">
                      <div className="flex items-center gap-2">
                        <Calendar size={12} />
                        {formatDate(b.check_in)} — {formatDate(b.check_out)}
                      </div>
                    </td>

                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <Users size={14} />
                        {b.guests}
                      </div>
                    </td>

                    <td className="px-8 py-6 text-stone-400">{formatDate(b.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* EMPTY */}
            {filteredBookings.length === 0 && !loading && (
              <div className="py-20 text-center text-stone-400">No Bookings Found</div>
            )}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-8 py-5 border-t border-stone-100">
              <div className="text-stone-400 text-sm">
                Page {page} of {totalPages}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prevPage}
                  disabled={page === 1}
                  className="p-2 rounded-lg bg-white shadow-sm hover:bg-stone-50 disabled:opacity-30"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={nextPage}
                  disabled={page === totalPages}
                  className="p-2 rounded-lg bg-white shadow-sm hover:bg-stone-50 disabled:opacity-30"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
