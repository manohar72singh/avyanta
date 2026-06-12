import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2, X, Upload, Utensils } from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const AdminDining = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    description: "",
    image: null,
  });

  const fetchData = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/dining`);
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("title", formData.title);
    fd.append("description", formData.description);
    if (formData.image) fd.append("image", formData.image);

    try {
      if (editingItem) {
        await axios.put(`${API_URL}/api/dining/${editingItem.id}`, fd);
      } else {
        await axios.post(`${API_URL}/api/dining`, fd);
      }
      setIsModalOpen(false);
      setEditingItem(null);
      setFormData({ name: "", title: "", description: "", image: null });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`${API_URL}/api/dining/${id}`);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      title: item.title,
      description: item.description,
      image: null,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-4 md:p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Utensils className="text-blue-500" /> Dining Manager
          </h2>
          <p className="text-gray-500 text-sm">Manage your restaurant and dining options</p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({ name: "", title: "", description: "", image: null });
            setIsModalOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center w-full md:w-auto gap-2 transition-all"
        >
          <Plus size={20} /> Add Dining Option
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div key={item.id} className="border rounded-xl overflow-hidden group hover:shadow-md transition-all">
              <div className="h-48 overflow-hidden bg-stone-100 relative">
                {item.image ? (
                  <img loading="lazy"
                    src={`${API_URL}/uploads/${item.image}`}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">No Image</div>
                )}
                <div className="absolute top-2 right-2 flex gap-2">
                  <button onClick={() => openEdit(item)} className="p-2 bg-white/90 hover:bg-white text-blue-600 rounded-full shadow-sm">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 bg-white/90 hover:bg-white text-red-600 rounded-full shadow-sm">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <span className="text-blue-600 text-[10px] font-bold uppercase tracking-widest">{item.title}</span>
                <h3 className="text-lg font-bold text-gray-800 mt-1">{item.name}</h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b flex justify-between items-center bg-stone-50 shrink-0">
              <h3 className="font-bold text-lg">{editingItem ? "Edit" : "Add"} Dining Option</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-500 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                  placeholder="e.g., Sky Lounge"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title (Subheading)</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                  placeholder="e.g., Fine Dining & Bar"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-gray-900"
                  placeholder="Describe the dining experience..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-blue-400 transition-colors cursor-pointer relative">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-10 w-10 text-stone-500" />
                    <div className="flex text-sm text-gray-600">
                      <span className="relative rounded-md font-medium text-blue-600 hover:text-blue-500">
                        {formData.image ? formData.image.name : "Upload a file"}
                      </span>
                    </div>
                  </div>
                  <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-200 mt-4"
              >
                {editingItem ? "Update Dining Option" : "Create Dining Option"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDining;
