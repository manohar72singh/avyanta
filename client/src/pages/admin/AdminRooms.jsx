// src/components/admin/AdminRooms.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2, X, Search, Loader2, RefreshCw, BedDouble, DollarSign, Maximize, Wind, Coffee } from "lucide-react";

/* ================= CONFIG FROM .ENV ================= */
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API = `${BASE}/api/rooms`;

const emptyRoom = {
  name: "",
  price: "",
  size: "",
  breakfast: false,
  ac: false,
  image: null,
  features: ""
};

export default function AdminRooms() {
  const [rooms, setRooms] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyRoom);

  /* ================= LOAD ROOMS ================= */
  const loadRooms = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setRooms(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  /* ================= SEARCH ================= */
  useEffect(() => {
    const f = rooms.filter(r =>
      (r.name || "").toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(f);
  }, [search, rooms]);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({
        ...form,
        [name]: type === "checkbox" ? checked : value
      });
    }
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("size", form.size);
    formData.append("breakfast", form.breakfast ? 1 : 0);
    formData.append("ac", form.ac ? 1 : 0);
    formData.append("features", JSON.stringify(form.features.split(",").map(f => f.trim())));

    if (form.image) formData.append("image", form.image);

    try {
      setLoading(true);
      if (editing) {
        await axios.put(`${API}/${editing}`, formData);
      } else {
        await axios.post(API, formData);
      }
      setEditing(null);
      setForm(emptyRoom);
      loadRooms();
    } catch (err) {
      alert("Error saving room.");
    } finally {
      setLoading(false);
    }
  };

  /* ================= EDIT & DELETE ================= */
  const handleEdit = (room) => {
    setEditing(room.id);
    setForm({
      ...room,
      image: null,
      features: (room.features || []).join(", ")
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this inventory item?")) return;
    try {
      setLoading(true);
      await axios.delete(`${API}/${id}`);
      loadRooms();
    } catch (err) {
      alert("Error deleting room.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent p-6 md:p-10 text-stone-900 font-sans">
      
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-serif text-stone-700 tracking-tight">
              Room <span className="italic opacity-60 text-stone-900">Inventory</span>
            </h1>
            <p className="text-stone-400 text-[10px] uppercase tracking-[0.4em] mt-2">Manage Property Accommodations</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-900/20" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-white shadow-sm border border-stone-200 rounded-full py-2 pl-10 pr-4 text-xs focus:border-[#D8C6AE]/50 outline-none transition-all"
              />
            </div>
            <button onClick={loadRooms} className="p-2 text-stone-400 hover:text-stone-700 transition-colors">
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: FORM */}
        <div className="lg:col-span-4">
          <div className="bg-white/[0.03] border border-stone-100 rounded-[2.5rem] p-8 sticky top-10 shadow-2xl backdrop-blur-md">
            <h2 className="text-stone-700 text-xs font-bold uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              {editing ? <Pencil size={14} /> : <Plus size={14} />} {editing ? "Update Room" : "Create New Room"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Room Title</label>
                <input name="name" placeholder="Ex: Presidential Suite" value={form.name} onChange={handleChange} className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Price (NPR)</label>
                  <input name="price" type="number" placeholder="9999" value={form.price} onChange={handleChange} className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Size (sqft)</label>
                  <input name="size" placeholder="450" value={form.size} onChange={handleChange} className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Features (Comma Separated)</label>
                <textarea name="features" placeholder="WiFi, Ocean View, King Bed" value={form.features} onChange={handleChange} className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none min-h-[80px]" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-stone-400 uppercase tracking-widest ml-1">Cover Image</label>
                <input type="file" onChange={handleChange} className="w-full text-[10px] text-stone-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#b68b4f] file:text-black file:font-bold" />
              </div>

              <div className="flex items-center gap-6 py-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" name="breakfast" checked={form.breakfast} onChange={handleChange} className="accent-[#D8C6AE]" />
                  <span className="text-xs text-stone-500 group-hover:text-stone-900 transition-colors">Breakfast</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" name="ac" checked={form.ac} onChange={handleChange} className="accent-[#D8C6AE]" />
                  <span className="text-xs text-stone-500 group-hover:text-stone-900 transition-colors">Air Conditioned</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="flex-1 bg-[#b68b4f] text-black h-12 rounded-2xl font-bold text-[11px] uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2">
                  {loading ? <Loader2 className="animate-spin" size={16} /> : editing ? "Update Room" : "Save Room"}
                </button>
                {editing && (
                  <button type="button" onClick={() => { setEditing(null); setForm(emptyRoom); }} className="px-5 bg-stone-50 rounded-2xl hover:bg-white/20 transition-colors">
                    <X size={18} />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: TABLE */}
        <div className="lg:col-span-8">
          <div className="bg-white/[0.02] border border-stone-100 rounded-[2.5rem] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="bg-white/[0.03] text-[10px] uppercase tracking-[0.2em] text-stone-700/60">
                    <th className="px-8 py-5">Room</th>
                    <th className="px-6 py-5">Details</th>
                    <th className="px-6 py-5">Amenities</th>
                    <th className="px-8 py-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map((r) => (
                    <tr key={r.id} className="group hover:bg-white/[0.01] transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="h-14 w-20 rounded-xl overflow-hidden border border-stone-200 bg-stone-900/40 shrink-0 shadow-lg">
                            <img loading="lazy" 
                              src={r.image ? (r.image.startsWith("http") ? r.image : `${BASE}${r.image}`) : "https://via.placeholder.com/150"} 
                              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                              alt={r.name}
                            />
                          </div>
                          <div className="font-medium text-sm text-stone-700">{r.name}</div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex flex-col gap-1">
                          <span className="text-stone-700 font-bold text-xs">NPR {r.price}</span>
                          <span className="text-[10px] text-stone-400 uppercase tracking-tighter">{r.size} sqft</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex gap-3 text-stone-400">
                          {r.breakfast === 1 && <Coffee size={14} className="text-yellow-600/60" />}
                          {r.ac === 1 && <Wind size={14} className="text-blue-400/60" />}
                          <span className="text-[9px] truncate max-w-[120px]">{(r.features || []).slice(0, 2).join(", ")}..</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(r)} className="p-3 rounded-xl bg-white shadow-sm text-stone-400 hover:text-stone-700 transition-all">
                            <Pencil size={14} />
                          </button>
                          <button onClick={() => handleDelete(r.id)} className="p-3 rounded-xl bg-red-500/5 text-red-500/60 hover:bg-red-500 hover:text-stone-900 transition-all">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="py-20 text-center text-stone-900/20 uppercase text-[10px] tracking-widest">No rooms found</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}