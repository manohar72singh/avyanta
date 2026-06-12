// src/components/admin/AdminHotelGalleryManager.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Upload, Loader2, RefreshCw, Hotel, ImageIcon, Globe } from "lucide-react";

/* ================= CONFIG FROM .ENV ================= */
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const HOTEL_API = `${BASE}/api/featuredetailshotels`;
const IMAGE_API = `${BASE}/api/featuredetailshotelsimage`;

export default function AdminHotelGalleryManager() {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState("");
  const [images, setImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  /* ================= LOAD HOTELS ================= */
  const loadHotels = async () => {
    try {
      setLoading(true);
      const res = await axios.get(HOTEL_API);
      setHotels(res.data);
    } catch (err) {
      setMessage("Failed to load hotels list.");
    } finally {
      setLoading(false);
    }
  };

  /* ================= LOAD IMAGES ================= */
  const loadImages = async (hotelId) => {
    if (!hotelId) return;
    try {
      setLoading(true);
      const res = await axios.get(`${IMAGE_API}/${hotelId}/images`);
      setImages(res.data);
    } catch (err) {
      setMessage("Error loading hotel gallery.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHotels();
  }, []);

  useEffect(() => {
    if (selectedHotel) loadImages(selectedHotel);
    else setImages([]);
  }, [selectedHotel]);

  /* ================= UPLOAD LOGIC ================= */
  const handleUpload = async () => {
    if (!files.length) return alert("Select images first");

    const fd = new FormData();
    files.forEach((f) => fd.append("images", f));

    try {
      setLoading(true);
      await axios.post(`${IMAGE_API}/${selectedHotel}/images`, fd);
      setFiles([]);
      setMessage(""); 
      loadImages(selectedHotel);
    } catch (err) {
      setMessage("Upload failed. Check server limits.");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE LOGIC ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this visual asset?")) return;
    try {
      setLoading(true);
      await axios.delete(`${IMAGE_API}/image/${id}`);
      loadImages(selectedHotel);
    } catch (err) {
      setMessage("Delete failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent p-6 md:p-10 text-stone-900 font-sans">
      
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-serif text-stone-700 tracking-tight">
              Property <span className="italic opacity-60 text-stone-900">Media Manager</span>
            </h1>
            <p className="text-stone-400 text-[10px] uppercase tracking-[0.4em] mt-2">
              Manage multi-property visual collections
            </p>
          </div>
          <button 
            onClick={loadHotels}
            className="flex items-center gap-2 text-[10px] text-stone-400 hover:text-stone-700 transition-all uppercase tracking-[0.2em] bg-white shadow-sm px-4 py-2 rounded-full border border-stone-200"
          >
            <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
            Sync Database
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: SELECTION & UPLOAD (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {message && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] uppercase tracking-widest animate-fade-in">
              {message}
            </div>
          )}

          {/* 1. Hotel Selector */}
          <div className="bg-white/[0.03] border border-stone-100 rounded-[2.5rem] p-8 shadow-2xl backdrop-blur-sm">
            <h2 className="text-stone-700 text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Hotel size={14} className="text-stone-700" /> 1. Select Property
            </h2>
            
            <div className="relative">
              <select
                value={selectedHotel}
                onChange={(e) => setSelectedHotel(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-2xl py-4 px-5 text-sm focus:border-[#D8C6AE]/50 outline-none transition-all appearance-none cursor-pointer text-stone-600"
              >
                <option value="">Choose a Hotel...</option>
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} — {h.city}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">▼</div>
            </div>
          </div>

          {/* 2. Media Upload (Only shows if hotel selected) */}
          {selectedHotel && (
            <div className="bg-white/[0.03] border border-stone-100 rounded-[2.5rem] p-8 shadow-2xl backdrop-blur-sm animate-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-stone-700 text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <Upload size={14} className="text-stone-700" /> 2. Add Media Assets
              </h2>

              <div className="space-y-6">
                <label className="group flex flex-col items-center justify-center w-full h-32 rounded-3xl border-2 border-dashed border-stone-100 hover:border-[#b68b4f]/30 transition-all cursor-pointer bg-stone-50">
                  <div className="flex flex-col items-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity">
                    <ImageIcon size={28} strokeWidth={1.5} />
                    <span className="text-[10px] uppercase tracking-[0.1em]">
                      {files.length > 0 ? `${files.length} Files Selected` : "Browse Images"}
                    </span>
                  </div>
                  <input 
                    type="file" 
                    multiple 
                    onChange={(e) => setFiles([...e.target.files])} 
                    className="hidden" 
                    accept="image/*" 
                  />
                </label>

                <button
                  onClick={handleUpload}
                  disabled={loading || files.length === 0}
                  className="w-full bg-[#b68b4f] text-white h-14 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-20 shadow-xl shadow-[#D8C6AE]/5"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : "Upload to Gallery"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: GALLERY VIEW (8 Cols) */}
        <div className="lg:col-span-8">
          <div className="bg-white/[0.02] border border-stone-100 rounded-[2.5rem] overflow-hidden backdrop-blur-sm min-h-[400px]">
            {selectedHotel ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[700px]">
                  <thead>
                    <tr className="bg-white/[0.03] text-[10px] uppercase tracking-[0.3em] text-stone-700/70">
                      <th className="px-8 py-6 font-bold">Preview</th>
                      <th className="px-6 py-6 font-bold">Identity / Path</th>
                      <th className="px-8 py-6 font-bold text-right">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {images.map((img) => (
                      <tr key={img.id} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-5">
                          <div className="h-16 w-24 rounded-2xl overflow-hidden border border-stone-200 bg-stone-900/40 group-hover:scale-105 transition-all duration-500 shadow-lg">
                            <img loading="lazy"
                              src={`${BASE}${img.image_url}`}
                              className="h-full w-full object-cover"
                              alt="Property Visual"
                            />
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 text-stone-400 text-xs font-mono">
                            <Globe size={12} className="opacity-40" />
                            <span className="truncate max-w-[250px]">{img.image_url}</span>
                          </div>
                          <div className="text-[10px] text-stone-700/40 mt-1 uppercase tracking-widest">Asset ID: {img.id}</div>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <button
                            onClick={() => handleDelete(img.id)}
                            className="p-3.5 rounded-2xl bg-red-500/5 text-red-500/60 hover:bg-red-500 hover:text-stone-900 transition-all transform active:scale-90"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {images.length === 0 && !loading && (
                  <div className="py-32 text-center flex flex-col items-center justify-center opacity-20">
                    <ImageIcon size={48} strokeWidth={1} className="mb-4" />
                    <p className="text-[11px] uppercase tracking-[0.4em]">Gallery is currently empty</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-40 text-center flex flex-col items-center justify-center">
                <div className="relative mb-6">
                  <Hotel size={64} className="text-stone-900/5" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] to-transparent" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.4em] text-stone-900/20 px-20 leading-relaxed">
                  Select a property from the sidebar to manage its visual collection
                </p>
              </div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}