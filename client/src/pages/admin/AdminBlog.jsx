import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2, X, Upload, Newspaper, CheckCircle2, Circle } from "lucide-react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const AdminBlog = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    date: new Date().toISOString().split('T')[0],
    read_time: "",
    author: "",
    featured: false,
    image: null,
  });

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}],
      ['link'],
      ['clean']
    ],
    clipboard: {
      matchVisual: false,
    }
  };

  const quillFormats = [
    'header',
    'bold', 'italic', 'underline', 'blockquote',
    'list', 'bullet',
    'link'
  ];

  const fetchData = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/my-blogs`);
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
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === "checkbox" ? checked : value 
    });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const fd = new FormData();

  // 🔥 clean data append
  fd.append("title", formData.title || "");
  fd.append("excerpt", formData.excerpt || "");
  fd.append("content", formData.content || "");
  fd.append("category", formData.category || "");
  fd.append("date", formData.date || "");
  fd.append("read_time", formData.read_time || "");
  fd.append("author", formData.author || "");
  fd.append("featured", formData.featured);

  if (formData.image) {
    fd.append("image", formData.image);
  }

  // 🔥 debug
  console.log("FORM DATA:");
  for (let pair of fd.entries()) {
    console.log(pair[0], pair[1]);
  }

  try {
    if (editingItem) {
      await axios.put(`${API_URL}/api/my-blogs/${editingItem.id}`, fd, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } else {
      await axios.post(`${API_URL}/api/my-blogs`, fd, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    }

    setIsModalOpen(false);
    setEditingItem(null);
    resetForm();
    fetchData();
  } catch (err) {
    console.error("❌ FRONTEND ERROR:", err.response?.data || err);
  }
};

  const resetForm = () => {
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      date: new Date().toISOString().split('T')[0],
      read_time: "",
      author: "",
      featured: false,
      image: null,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`${API_URL}/api/my-blogs/${id}`);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setFormData({
      ...item,
      featured: item.featured === 1 || item.featured === true,
      image: null,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Newspaper className="text-indigo-500" /> Blog Manager
          </h2>
          <p className="text-gray-500 text-sm">Create and manage your articles and stories</p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            resetForm();
            setIsModalOpen(true);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-stone-900 px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
        >
          <Plus size={20} /> Write New Post
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div key={item.id} className="border rounded-xl overflow-hidden group hover:shadow-md transition-all flex flex-col">
              <div className="h-48 overflow-hidden bg-stone-100 relative">
                {item.image ? (
                  <img loading="lazy"
                    src={`${API_URL}/uploads/${item.image}`}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">No Image</div>
                )}
                {item.featured === 1 && (
                  <div className="absolute top-2 left-2 bg-indigo-600 text-stone-900 text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest">
                    Featured
                  </div>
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
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
                    <span className="text-stone-500 text-[10px]">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{item.title}</h3>
                <p className="text-gray-500 text-xs mt-2 line-clamp-2 italic">"{item.excerpt}"</p>
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-50">
                    <span className="text-[10px] text-stone-500">By {item.author}</span>
                    <span className="text-[10px] text-stone-500">{item.read_time} read</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-white backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 border-b flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-lg">{editingItem ? "Edit" : "Write"} Blog Post</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-500 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Read Time</label>
                  <input
                    type="text"
                    name="read_time"
                    value={formData.read_time}
                    onChange={handleChange}
                    placeholder="e.g., 5 min"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt (Summary)</label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  rows="2"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-gray-900"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <ReactQuill
                  theme="snow"
                  modules={quillModules}
                  formats={quillFormats}
                  value={formData.content}
                  onChange={(val) => setFormData({ ...formData, content: val })}
                  className="bg-white rounded-lg text-gray-900 pb-10 h-64 mb-10"
                />
              </div>

              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="featured"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <label htmlFor="featured" className="text-sm font-medium text-gray-700">Mark as Featured Post</label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-indigo-400 transition-colors cursor-pointer relative">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-10 w-10 text-stone-500" />
                    <div className="flex text-sm text-gray-600">
                      <span className="relative rounded-md font-medium text-indigo-600 hover:text-indigo-500">
                        {formData.image ? formData.image.name : "Upload image"}
                      </span>
                    </div>
                  </div>
                  <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-stone-900 font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-200 mt-4"
              >
                {editingItem ? "Update Article" : "Publish Article"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlog;
