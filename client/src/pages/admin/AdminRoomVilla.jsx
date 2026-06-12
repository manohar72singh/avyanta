// src/pages/admin/AdminRoomVilla.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Trash2,
  Loader2,
  RefreshCw,
  Home,
  ImageIcon,
  Pencil,
  X,
  Images,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const ROOM_TYPES = ["Deluxe Room", "Premium Room", "Villas/Suites"];

export default function AdminRoomVilla() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    title: "",
    description: "",
    room_type: "Deluxe Room",
    images: [],
  });

  const [previews, setPreviews] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  /* ================= FETCH ================= */
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/room-villas`);
      if (Array.isArray(res.data)) setData(res.data);
      else if (Array.isArray(res.data.data)) setData(res.data.data);
      else setData([]);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  /* ================= INPUT ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= MULTI-IMAGE ================= */
  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setForm({ ...form, images: files });
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  };

  const removePreview = (idx) => {
    const newFiles = form.images.filter((_, i) => i !== idx);
    const newPreviews = previews.filter((_, i) => i !== idx);
    setForm({ ...form, images: newFiles });
    setPreviews(newPreviews);
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("title", form.title);
    fd.append("description", form.description);
    fd.append("room_type", form.room_type);
    form.images.forEach((file) => fd.append("images", file));

    try {
      setLoading(true);
      if (editId) {
        await axios.put(`${API_URL}/api/room-villas/${editId}`, fd);
      } else {
        await axios.post(`${API_URL}/api/room-villas`, fd);
      }
      resetForm();
      fetchData();
    } catch (err) {
      console.error(err);
      setMessage("Save failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      name: item.name,
      title: item.title,
      description: item.description,
      room_type: item.room_type || "Deluxe Room",
      images: [],
    });
    // Show existing images as previews
    const existingPreviews = (item.images || []).map(
      (img) => `${API_URL}/uploads/${img}`
    );
    setPreviews(existingPreviews);
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      setLoading(true);
      await axios.delete(`${API_URL}/api/room-villas/${id}`);
      fetchData();
    } catch (err) {
      setMessage("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= RESET ================= */
  const resetForm = () => {
    setForm({ name: "", title: "", description: "", room_type: "Deluxe Room", images: [] });
    setPreviews([]);
    setEditId(null);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-transparent p-6 md:p-10 text-stone-900">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-serif text-stone-700">
            Room & Villa <span className="italic text-stone-500">Manager</span>
          </h1>
          <p className="text-stone-400 text-[10px] uppercase tracking-[0.4em] mt-2">
            Manage luxury stay inventory
          </p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] bg-white shadow-sm px-4 py-2 rounded-full border border-stone-200 hover:border-[#b68b4f]/30 transition-colors"
        >
          <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT FORM */}
        <div className="lg:col-span-4 space-y-6">
          {message && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl">
              {message}
            </div>
          )}

          <div className="bg-white/[0.03] border border-stone-100 rounded-[2rem] p-6">
            <h2 className="text-stone-700 text-xs uppercase mb-6 flex gap-2 items-center">
              <Home size={14} /> {editId ? "Edit" : "Add"} Room/Villa
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <input
                type="text"
                name="name"
                placeholder="Name (e.g. Deluxe Garden View)"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-white text-stone-900 p-3 rounded-xl border border-stone-200 placeholder-stone-400 focus:outline-none focus:border-[#b68b4f]/40"
                required
              />

              {/* Room Type Dropdown */}
              <select
                name="room_type"
                value={form.room_type}
                onChange={handleChange}
                className="w-full bg-white text-stone-900 p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-[#b68b4f]/40"
              >
                {ROOM_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-white">
                    {t}
                  </option>
                ))}
              </select>

              {/* Title */}
              <input
                type="text"
                name="title"
                placeholder="Subtitle / Tagline"
                value={form.title}
                onChange={handleChange}
                className="w-full bg-white text-stone-900 p-3 rounded-xl border border-stone-200 placeholder-stone-400 focus:outline-none focus:border-[#b68b4f]/40"
              />

              {/* Description */}
              <textarea
                name="description"
                placeholder="Full description..."
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full bg-white text-stone-900 p-3 rounded-xl border border-stone-200 placeholder-stone-400 focus:outline-none focus:border-[#b68b4f]/40 resize-none"
              />

              {/* Multiple Images Upload */}
              <label className="flex flex-col items-center justify-center h-28 border-2 border-dashed border-stone-200 rounded-xl cursor-pointer hover:border-[#b68b4f]/30 transition-colors">
                <Images size={24} className="opacity-40" />
                <span className="text-xs mt-2 text-stone-400">
                  Upload Multiple Images
                </span>
                <span className="text-[10px] text-stone-900/25 mt-1">
                  (Select multiple files)
                </span>
                <input
                  type="file"
                  onChange={handleImages}
                  multiple
                  accept="image/*"
                  hidden
                />
              </label>

              {/* Image Previews Grid */}
              {previews.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {previews.map((src, idx) => (
                    <div key={idx} className="relative group">
                      <img loading="lazy"
                        src={src}
                        className="h-20 w-full object-cover rounded-lg"
                        alt={`preview-${idx}`}
                      />
                      {/* Only show remove button if new files selected */}
                      {form.images.length > 0 && (
                        <button
                          type="button"
                          onClick={() => removePreview(idx)}
                          className="absolute top-1 right-1 bg-red-600 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={10} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {previews.length > 0 && (
                <p className="text-[10px] text-stone-400 text-center">
                  {form.images.length > 0
                    ? `${form.images.length} new image(s) selected`
                    : "Existing images shown"}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#b68b4f] text-black py-3 rounded-xl flex justify-center items-center gap-2 font-semibold hover:bg-[#c8b69e] transition-colors"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : editId ? (
                  "Update Entry"
                ) : (
                  "Add Entry"
                )}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full border border-stone-300 py-2 rounded-xl text-stone-500 hover:text-stone-900 transition-colors"
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>
        </div>

        {/* RIGHT TABLE */}
        <div className="lg:col-span-8">
          <div className="bg-white/[0.02] border border-stone-100 rounded-[2rem] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead className="text-xs text-stone-700/70 uppercase">
                  <tr>
                    <th className="p-4">Images</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Title</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(data) &&
                    data.map((item) => (
                      <tr key={item.id} className="border-t border-stone-100 hover:bg-white/[0.02] transition-colors">
                        <td className="p-4">
                          <div className="flex gap-1 flex-wrap">
                            {(item.images && item.images.length > 0
                              ? item.images.slice(0, 3)
                              : item.image
                              ? [item.image]
                              : []
                            ).map((img, i) => (
                              <img loading="lazy"
                                key={i}
                                src={`${API_URL}/uploads/${img}`}
                                className="h-12 w-16 object-cover rounded-lg"
                                alt=""
                              />
                            ))}
                            {item.images && item.images.length > 3 && (
                              <div className="h-12 w-12 rounded-lg bg-white shadow-sm flex items-center justify-center text-[10px] text-stone-400">
                                +{item.images.length - 3}
                              </div>
                            )}
                            {(!item.images || item.images.length === 0) && !item.image && (
                              <div className="h-12 w-16 rounded-lg bg-white shadow-sm flex items-center justify-center">
                                <ImageIcon size={14} className="opacity-20" />
                              </div>
                            )}
                          </div>
                        </td>

                        <td className="p-4 text-sm text-stone-600">{item.name}</td>
                        <td className="p-4">
                          <span className="text-[10px] bg-[#b68b4f]/10 text-stone-700 rounded-full px-2 py-1 whitespace-nowrap">
                            {item.room_type || "—"}
                          </span>
                        </td>
                        <td className="p-4 text-xs text-stone-400">{item.title}</td>

                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(item)}
                              className="p-2 bg-blue-500/10 rounded-lg hover:bg-blue-500/20 transition-colors"
                            >
                              <Pencil size={14} className="text-blue-400" />
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition-colors"
                            >
                              <Trash2 size={14} className="text-red-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {(!data || data.length === 0) && !loading && (
                <div className="py-20 text-center opacity-20 text-sm">
                  No Rooms or Villas Found
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
