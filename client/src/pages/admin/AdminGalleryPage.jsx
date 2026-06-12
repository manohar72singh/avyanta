// src/components/admin/AdminGalleryPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, ImagePlus, Loader2, RefreshCw, Layers, Type, Image as ImageIcon } from "lucide-react";

/* ================= CONFIG FROM .ENV ================= */
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API = `${BASE}/api/gallery`;

const categories = ["Suites", "Dining", "Wellness", "Architecture"];

export default function AdminGalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  
  const [form, setForm] = useState({
    title: "",
    category: "Suites",
    file: null,
    preview: "",
  });

  /* ================= FETCH DATA ================= */
  const fetchImages = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setImages(res.data);
    } catch (err) {
      setMessage("Failed to load gallery items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  /* ================= FILE PREVIEW ================= */
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        file,
        preview: URL.createObjectURL(file),
      });
    }
  };

  /* ================= UPLOAD LOGIC ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.file) return setMessage("Please select an image first.");

    const data = new FormData();
    data.append("title", form.title);
    data.append("category", form.category);
    data.append("image", form.file);

    try {
      setLoading(true);
      await axios.post(API, data);
      // Reset Form
      setForm({ title: "", category: "Suites", file: null, preview: "" });
      setMessage("");
      fetchImages();
    } catch (err) {
      setMessage("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE LOGIC ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this visual asset?")) return;
    try {
      setLoading(true);
      await axios.delete(`${API}/${id}`);
      fetchImages();
    } catch (err) {
      setMessage("Delete failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent p-6 md:p-10 text-stone-900 font-sans">
      
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-serif text-stone-700 tracking-tight">
              Gallery <span className="italic opacity-60 text-stone-900">Archives</span>
            </h1>
            <p className="text-stone-400 text-[10px] uppercase tracking-[0.4em] mt-2">
              Curate the Visual Identity of your Property
            </p>
          </div>
          <button 
            onClick={fetchImages}
            className="flex items-center gap-2 text-[10px] text-stone-400 hover:text-stone-700 transition-all uppercase tracking-[0.2em] bg-white shadow-sm px-4 py-2 rounded-full border border-stone-200"
          >
            <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
            Sync Gallery
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: UPLOAD FORM (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {message && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] uppercase tracking-wider animate-pulse">
              {message}
            </div>
          )}

          <div className="bg-white/[0.03] border border-stone-100 rounded-[2.5rem] p-8 shadow-2xl backdrop-blur-sm">
            <h2 className="text-stone-700 text-xs font-bold uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <ImagePlus size={14} className="text-stone-700" /> New Media Asset
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title Input */}
              <div className="space-y-2">
                <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Asset Title</label>
                <div className="relative">
                  <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-900/20" size={16} />
                  <input
                    type="text"
                    placeholder="e.g. Sunset Suite View"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:border-[#D8C6AE]/50 outline-none transition-all placeholder:text-stone-900/10"
                  />
                </div>
              </div>

              {/* Category Select */}
              <div className="space-y-2">
                <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Collection</label>
                <div className="relative">
                  <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-900/20" size={16} />
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:border-[#D8C6AE]/50 outline-none transition-all appearance-none cursor-pointer text-stone-600"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-white text-stone-900">{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* File Dropzone Preview */}
              <div className="space-y-2">
                <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Visual Media</label>
                <label className="group flex flex-col items-center justify-center w-full aspect-video rounded-3xl border-2 border-dashed border-stone-100 hover:border-[#b68b4f]/30 transition-all cursor-pointer overflow-hidden relative bg-stone-50">
                  {form.preview ? (
                    <img loading="lazy" src={form.preview} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center gap-3 opacity-20 group-hover:opacity-50 transition-opacity">
                      <ImagePlus size={32} strokeWidth={1.5} />
                      <span className="text-[10px] uppercase tracking-[0.2em]">Select Image</span>
                    </div>
                  )}
                  <input type="file" onChange={handleFile} className="hidden" accept="image/*" />
                </label>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#b68b4f] text-white h-14 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#D8C6AE]/5"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <>Publish Asset <ImagePlus size={16} /></>}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: LIST VIEW (8 Cols) */}
        <div className="lg:col-span-8">
          <div className="bg-white/[0.02] border border-stone-100 rounded-[2.5rem] overflow-hidden backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead>
                  <tr className="bg-white/[0.03] text-[10px] uppercase tracking-[0.3em] text-stone-700/70">
                    <th className="px-8 py-6 font-bold">Visual</th>
                    <th className="px-6 py-6 font-bold">Identity</th>
                    <th className="px-6 py-6 font-bold">Collection</th>
                    <th className="px-8 py-6 font-bold text-right">Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {images.map((img) => (
                    <tr key={img.id} className="group hover:bg-white/[0.02] transition-colors">
                      <td className="px-8 py-5">
                        <div className="h-16 w-24 rounded-2xl overflow-hidden border border-stone-200 bg-stone-900/40 group-hover:scale-105 transition-all duration-500 shadow-lg">
                          <img loading="lazy"
                            src={BASE + img.image_url}
                            className="h-full w-full object-cover"
                            alt={img.title}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="text-[13px] font-medium text-stone-700 group-hover:text-stone-700 transition-colors">{img.title}</div>
                        <div className="text-[9px] text-stone-900/20 mt-1 uppercase tracking-widest font-mono">UID_{img.id}</div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-[9px] px-4 py-1.5 rounded-full bg-white shadow-sm border border-stone-200 text-stone-400 uppercase tracking-[0.15em]">
                          {img.category}
                        </span>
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
                <div className="py-32 text-center flex flex-col items-center justify-center">
                  <div className="relative mb-6">
                    <ImageIcon size={60} className="text-stone-900/5" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] to-transparent" />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.4em] text-stone-900/20">The Archive is Empty</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}