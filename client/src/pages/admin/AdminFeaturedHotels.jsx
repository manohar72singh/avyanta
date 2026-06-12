import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { X, Edit, Trash2, Plus } from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function AdminFeaturedHotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal & form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    slug: "",
    description: "",
    imageFile: null, // file object
    imagePreview: "", // preview URL
    location: "",
    price_per_night: "",
  });

  // Fetch hotels
  const fetchHotels = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/featuredhotels`);
      setHotels(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch hotels");
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // Open modal
  const openModal = (hotel = null) => {
    setFormData(
      hotel
        ? {
            id: hotel.id,
            name: hotel.name,
            slug: hotel.slug,
            description: hotel.description,
            imageFile: null,
            imagePreview: hotel.image,
            location: hotel.location,
            price_per_night: hotel.price_per_night,
          }
        : {
            id: null,
            name: "",
            slug: "",
            description: "",
            imageFile: null,
            imagePreview: "",
            location: "",
            price_per_night: "",
          }
    );
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Image select
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        imageFile: file,
        imagePreview: URL.createObjectURL(file),
      });
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("slug", formData.slug);
      data.append("description", formData.description);
      data.append("location", formData.location);
      data.append("price_per_night", formData.price_per_night);
      if (formData.imageFile) {
        data.append("image", formData.imageFile);
      }

      if (formData.id) {
        await axios.put(`${API_URL}/api/featuredhotels/${formData.id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(`${API_URL}/api/featuredhotels`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      fetchHotels();
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Error saving hotel");
    }
  };

  // Delete hotel
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this hotel?")) {
      try {
        await axios.delete(`${API_URL}/api/featuredhotels/${id}`);
        fetchHotels();
      } catch (err) {
        console.error(err);
        alert("Error deleting hotel");
      }
    }
  };

  if (loading)
    return <div className="py-28 text-center text-stone-600">Loading hotels...</div>;
  if (error)
    return <div className="py-28 text-center text-red-500">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 text-stone-900">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Featured Hotels Admin</h1>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-[#d6b36a] text-stone-900 rounded hover:bg-[#d6b36a] transition"
        >
          <Plus size={16} /> Add Hotel
        </button>
      </div>

      {/* Hotels Table */}
      <div className="overflow-x-auto rounded-lg shadow-soft bg-white">
        <table className="w-full table-auto text-stone-900 border border-stone-200 min-w-[800px]">
          <thead className="bg-stone-50">
            <tr>
              <th className="px-4 py-2 border border-stone-200">ID</th>
              <th className="px-4 py-2 border border-stone-200">Image</th>
              <th className="px-4 py-2 border border-stone-200">Name</th>
              <th className="px-4 py-2 border border-stone-200">Slug</th>
              <th className="px-4 py-2 border border-stone-200">Location</th>
              <th className="px-4 py-2 border border-stone-200">Price/Night</th>
              <th className="px-4 py-2 border border-stone-200">Actions</th>
            </tr>
          </thead>
          <tbody>
            {hotels.length ? (
              hotels.map((hotel) => (
                <tr key={hotel.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-4 py-2 border border-stone-200">{hotel.id}</td>
                  <td className="px-4 py-2 border border-stone-200">
                    {hotel.image ? (
                      <img loading="lazy"
                        src={`${API_URL}${hotel.image}`}
                        alt={hotel.name}
                        className="w-20 h-14 object-cover rounded"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td className="px-4 py-2 border border-stone-200">{hotel.name}</td>
                  <td className="px-4 py-2 border border-stone-200">{hotel.slug}</td>
                  <td className="px-4 py-2 border border-stone-200">{hotel.location}</td>
                  <td className="px-4 py-2 border border-stone-200">{hotel.price_per_night}</td>
                  <td className="px-4 py-2 border border-stone-200 flex gap-2">
                    <button
                      onClick={() => openModal(hotel)}
                      className="p-2 bg-blue-600 text-stone-900 rounded hover:bg-blue-700 transition"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(hotel.id)}
                      className="p-2 bg-red-600 text-stone-900 rounded hover:bg-red-700 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-4 text-stone-500">
                  No hotels found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <motion.div
          className="fixed inset-0 bg-stone-900/40 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="bg-white rounded-xl w-full max-w-xl p-6 relative shadow-soft max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-900"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold mb-4 text-stone-900">
              {formData.id ? "Edit Hotel" : "Add Hotel"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-stone-900">
              <input
                type="text"
                name="name"
                placeholder="Hotel Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-stone-200 bg-stone-50 text-stone-900 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
              <input
                type="text"
                name="slug"
                placeholder="Slug"
                value={formData.slug}
                onChange={handleChange}
                className="w-full border border-stone-200 bg-stone-50 text-stone-900 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border border-stone-200 bg-stone-50 text-stone-900 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="number"
                name="price_per_night"
                placeholder="Price per Night"
                value={formData.price_per_night}
                onChange={handleChange}
                className="w-full border border-stone-200 bg-stone-50 text-stone-900 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {/* Image Upload */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-stone-900"
              />
              {formData.imagePreview && (
                <img loading="lazy"
                  src={formData.imagePreview}
                  alt="Preview"
                  className="w-40 h-24 object-cover mt-2 rounded"
                />
              )}
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full border border-stone-200 bg-stone-50 text-stone-900 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                rows={3}
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-stone-900 py-2 rounded hover:bg-blue-700 transition"
              >
                {formData.id ? "Update Hotel" : "Add Hotel"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
