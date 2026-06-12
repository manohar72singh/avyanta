import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

/* ================= API CONFIG ================= */
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API = `${BASE}/api/featuredetailshotels`;
const FEATURED_API = `${BASE}/api/featuredhotels`;

export default function AdminFeatureddetailsHotels() {
  const [hotels, setHotels] = useState([]);
  const [featuredList, setFeaturedList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 5;

  const emptyForm = {
    featured_hotel_id: "",
    name: "",
    description: "",
    city: "",
    address: "",
    price_per_night: "",
    rating: "",
    max_guests: "",
    bed_type: "",
    check_in: "",
    check_out: "",
    has_wifi: false,
    has_parking: false,
    has_breakfast: false,
  };

  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);

  /* ================= FETCH DATA ================= */
  const loadData = async () => {
    try {
      const res = await axios.get(API);
      setHotels(Array.isArray(res.data) ? res.data : []);

      const featuredRes = await axios.get(FEATURED_API);
      setFeaturedList(Array.isArray(featuredRes.data) ? featuredRes.data : []);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /* ================= INPUT & AUTO-FILL ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "featured_hotel_id") {
      const selectedHotel = featuredList.find(
        (h) => h.id === parseInt(value)
      );

      if (selectedHotel) {
        setForm({
          ...form,
          featured_hotel_id: selectedHotel.id,
          name: selectedHotel.name,
          description: selectedHotel.description || "",
          price_per_night: selectedHotel.price_per_night || "",
          city: selectedHotel.location || "",
        });
      }
    } else {
      setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));
    if (image) fd.append("image", image);

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, fd);
      } else {
        await axios.post(API, fd);
      }
      resetForm();
      loadData();
    } catch (error) {
      console.error("Error saving hotel:", error);
    }
  };

  const handleEdit = (h) => {
    setEditingId(h.id);
    setForm(h);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete hotel?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      loadData();
    } catch (error) {
      console.error("Error deleting hotel:", error);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setImage(null);
  };

  /* ================= SEARCH + PAGINATION ================= */
  const filtered = useMemo(() => {
    return hotels.filter(
      (h) =>
        h.name?.toLowerCase().includes(search.toLowerCase()) ||
        h.city?.toLowerCase().includes(search.toLowerCase())
    );
  }, [hotels, search]);

  const totalPages = Math.ceil(filtered.length / limit);
  const currentData = filtered.slice((page - 1) * limit, page * limit);

  return (
    <div className="p-4 md:p-8 text-stone-900">
      <h2 className="text-stone-900xl font-bold mb-6">
        {editingId ? "Update Hotel Detail" : "Add New Hotel Detail"}
      </h2>

      {/* ================= FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:grid md:grid-cols-3 gap-4 bg-white shadow-sm border border-stone-200 p-4 md:p-6 rounded-xl mb-10"
      >
        {/* HOTEL SELECT DROPDOWN */}
        <div className="col-span-1 flex flex-col gap-1">
          <label className="text-xs text-stone-500">Select Hotel</label>
          <select
            name="featured_hotel_id"
            value={form.featured_hotel_id}
            onChange={handleChange}
            className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none"
            required
          >
            <option value="">-- Choose Featured Hotel --</option>
            {featuredList.map((fh) => (
              <option key={fh.id} value={fh.id}>
                {fh.name}
              </option>
            ))}
          </select>
        </div>

        {/* OTHER INPUTS */}
        {Object.keys(emptyForm)
          .filter((k) => k !== "featured_hotel_id")
          .map((k) =>
            k.includes("has_") ? (
              <label key={k} className="col-span-1 flex items-center gap-2">
                <input
                  type="checkbox"
                  name={k}
                  checked={form[k]}
                  onChange={handleChange}
                />
                <span className="capitalize">
                  {k.replace("has_", "")}
                </span>
              </label>
            ) : (
              <div key={k} className="flex flex-col gap-1">
                <label className="text-xs text-stone-500 capitalize">
                  {k.replace(/_/g, " ")}
                </label>
                <input
                  name={k}
                  value={form[k]}
                  onChange={handleChange}
                  className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none"
                />
              </div>
            )
          )}

        {/* MAIN IMAGE */}
        <div className="col-span-1 flex flex-col gap-1">
          <label className="text-xs text-stone-500">Main Image</label>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} className="w-full text-xs text-stone-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#d6b36a] file:text-black file:font-bold file:cursor-pointer mt-1" />
        </div>

        <button className="bg-[#d6b36a] col-span-3 py-2 rounded text-black font-bold mt-4 hover:bg-[#c4a259] transition">
          {editingId ? "Update Details" : "Create Details"}
        </button>
      </form>

      {/* ================= SEARCH ================= */}
      <input
        placeholder="Search hotel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/3 bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none mb-4"
      />

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full border border-stone-300 text-center min-w-[800px]">
          <thead className="bg-stone-100">
            <tr>
              <th className="p-3">Main</th>
              <th>Name</th>
              <th>City</th>
              <th>Price</th>
              <th>Guests</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((h) => (
              <tr key={h.id} className="border-t border-stone-200 hover:bg-white shadow-sm">
                <td className="p-2">
                  {h.image_url && (
                    <img loading="lazy"
                      src={`${BASE}${h.image_url}`}
                      alt={h.name}
                      className="h-14 w-20 object-cover mx-auto rounded"
                    />
                  )}
                </td>
                <td>{h.name}</td>
                <td>{h.city}</td>
                <td>₹{h.price_per_night}</td>
                <td>{h.max_guests}</td>
                <td className="flex gap-2 justify-center py-4">
                  <button
                    onClick={() => handleEdit(h)}
                    className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(h.id)}
                    className="bg-yellow-600 px-3 py-1 rounded hover:bg-yellow-700 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= PAGINATION ================= */}
      <div className="flex gap-3 justify-center mt-6">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 rounded transition ${
              page === i + 1
                ? "bg-yellow-600"
                : "bg-stone-100 hover:bg-stone-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>


    </div>
  );
}
