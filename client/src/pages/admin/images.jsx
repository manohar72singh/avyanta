// src/components/admin/HotelImagesManager.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, Image as ImageIcon, Loader2, RefreshCw } from "lucide-react";

const getToken = () =>
  localStorage.getItem("token") || sessionStorage.getItem("token") || "";

export default function HotelImagesManager() {
  const API_BASE = useMemo(
    () => import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
    []
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [hotels, setHotels] = useState([]);
  const [hotelId, setHotelId] = useState("");
  const [images, setImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [urlInput, setUrlInput] = useState("");

  // ---------------- Fetch Hotels ----------------
  const fetchHotels = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/admin/hotels?page=1&limit=200`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to load hotels");
      setHotels(data.hotels || []);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Fetch Images ----------------
  const fetchImages = async (hid) => {
    if (!hid) return setImages([]);
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/admin/hotels/${hid}/images`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to load images");
      setImages(data.images || []);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Add Images ----------------
  const addImages = async () => {
    if (!hotelId) return setMessage("Please select a hotel first.");
    try {
      setLoading(true);
      const fd = new FormData();
      files.forEach((f) => fd.append("images", f));

      const urls = urlInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (urls.length) urls.forEach((u) => fd.append("image_urls[]", u));

      if (!files.length && !urls.length) {
        setLoading(false);
        return setMessage("Please select images or enter URLs.");
      }

      const res = await fetch(`${API_BASE}/api/admin/hotels/${hotelId}/images`, {
        method: "POST",
        headers: { Authorization: `Bearer ${getToken()}` },
        body: fd,
      });

      if (!res.ok) throw new Error("Upload failed");
      setFiles([]);
      setUrlInput("");
      setMessage("");
      fetchImages(hotelId);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Remove Image ----------------
  const removeImage = async (imageId) => {
    if (!hotelId || !confirm("Delete this image?")) return;
    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE}/api/admin/hotels/${hotelId}/images/${imageId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${getToken()}` },
        }
      );
      if (!res.ok) throw new Error("Delete failed");
      fetchImages(hotelId);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  useEffect(() => {
    if (hotelId) fetchImages(hotelId);
    else setImages([]);
  }, [hotelId]);

  return (
    <div className="w-full min-h-screen bg-transparent p-4 md:p-8">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="font-serif text-3xl text-stone-900 tracking-wide">
          Image Portfolio Manager
        </h1>
        <p className="text-stone-500 text-sm mt-2">
          Update and manage property galleries
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        {message && (
          <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Controls (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-stone-200 bg-white shadow-sm p-6 space-y-4">
              <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-700">
                1. Select Estate
              </label>
              <select
                value={hotelId}
                onChange={(e) => setHotelId(e.target.value)}
                className="w-full h-12 rounded-2xl border border-stone-200 bg-white shadow-sm px-4 text-sm text-stone-900 focus:border-[#D8C6AE]/50 outline-none transition-all"
              >
                <option value="">-- Choose Hotel --</option>
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.city})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={fetchHotels}
                className="flex items-center gap-2 text-xs font-medium text-stone-500 hover:text-[#b68b4f] transition-colors"
              >
                <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                Refresh List
              </button>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white shadow-sm p-6 space-y-4">
              <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-700">
                2. Upload Assets
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
                className="block w-full text-xs text-stone-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:uppercase file:tracking-widest file:bg-[#b68b4f] file:text-white file:font-bold hover:file:opacity-90 cursor-pointer"
              />
              <textarea
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Or paste image URLs (comma separated)..."
                className="w-full min-h-[100px] rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs text-stone-900 outline-none focus:border-[#D8C6AE]/50 transition-all resize-none"
              />
              <button
                type="button"
                disabled={loading || !hotelId}
                onClick={addImages}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#b68b4f] h-12 text-white font-bold uppercase tracking-widest text-[11px] hover:brightness-110 active:scale-95 transition-all disabled:opacity-20"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                Add to Gallery
              </button>
            </div>
          </div>

          {/* Right: Gallery Grid (8 Columns) */}
          <div className="lg:col-span-8 rounded-3xl border border-stone-200 bg-white shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-700">
                Live Gallery ({images.length})
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images.map((img) => {
                const src = img.image_url?.startsWith("/uploads/")
                  ? `${API_BASE}${img.image_url}`
                  : img.image_url;
                return (
                  <div
                    key={img.id}
                    className="group relative aspect-square rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm"
                  >
                    <img loading="lazy"
                      src={src}
                      alt="hotel"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="p-3 rounded-full bg-red-500 text-white hover:bg-red-600 transition-transform scale-90 group-hover:scale-100 shadow-lg"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {!images.length && !loading && (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-stone-900/20 border-2 border-dashed border-stone-100 rounded-3xl">
                  <ImageIcon className="h-12 w-12 mb-3 opacity-10" />
                  <p className="text-xs uppercase tracking-widest">
                    {hotelId ? "No images found" : "Please select a hotel to view gallery"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}