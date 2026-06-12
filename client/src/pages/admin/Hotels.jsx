import React, { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Search,
  Image as ImageIcon,
} from "lucide-react";

const getToken = () =>
  localStorage.getItem("token") || sessionStorage.getItem("token") || "";

const money = (v) => {
  const n = Number(v || 0);
  return Number.isFinite(n) ? n.toFixed(2) : "0.00";
};

const safeText = (v) =>
  v === null || v === undefined || v === "" ? "-" : String(v);

export default function Hotels() {
  const API_BASE = useMemo(
    () => import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
    []
  );

  const [loading, setLoading] = useState(false);
  const [hotels, setHotels] = useState([]);
  const [message, setMessage] = useState("");

  // pagination + search
  const [q, setQ] = useState("");
  const [active, setActive] = useState("all"); // all | 1 | 0
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // modal
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add"); // add | edit
  const [currentId, setCurrentId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  // image upload
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  // ✅ new fields added
  const [form, setForm] = useState({
    name: "",
    city: "",
    address: "",
    price_per_night: "",
    rating: "",
    image_url: "",
    description: "",
    bed_type: "",
    max_guests: "",
    has_breakfast: false,
    has_wifi: false,
    has_parking: false,
    check_in: "",
    check_out: "",
    is_active: true,
  });

  const buildQuery = () => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (q.trim()) params.set("q", q.trim());
    if (active === "1" || active === "0") params.set("active", active);
    return params.toString();
  };

  const fetchHotels = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(`${API_BASE}/api/admin/hotels?${buildQuery()}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to load hotels");

      setHotels(data.hotels || []);
      setPagination(
        data.pagination || { page, limit, total: 0, totalPages: 1 }
      );
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, active]);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      fetchHotels();
    }, 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      city: "",
      address: "",
      price_per_night: "",
      rating: "",
      image_url: "",
      description: "",
      bed_type: "",
      max_guests: "",
      has_breakfast: false,
      has_wifi: false,
      has_parking: false,
      check_in: "",
      check_out: "",
      is_active: true,
    });
  };

  const openAdd = () => {
    setMode("add");
    setCurrentId(null);
    resetForm();
    setFile(null);
    setPreview("");
    setOpen(true);
  };

  const openEdit = (h) => {
    setMode("edit");
    setCurrentId(h.id);

    setForm({
      name: h.name || "",
      city: h.city || "",
      address: h.address || "",
      price_per_night: h.price_per_night ?? "",
      rating: h.rating ?? "",
      image_url: h.image_url || "",
      description: h.description || "",
      bed_type: h.bed_type || "",
      max_guests: h.max_guests ?? "",
      has_breakfast: !!h.has_breakfast,
      has_wifi: !!h.has_wifi,
      has_parking: !!h.has_parking,
      check_in: h.check_in || "",
      check_out: h.check_out || "",
      is_active: !!h.is_active,
    });

    setFile(null);

    const img =
      h.image_url && h.image_url.startsWith("/uploads/")
        ? `${API_BASE}${h.image_url}`
        : h.image_url || "";
    setPreview(img);

    setOpen(true);
  };

  const onFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.name.trim() || !form.city.trim()) {
      setMessage("Name and City are required.");
      return;
    }

    try {
      setLoading(true);

      const url =
        mode === "add"
          ? `${API_BASE}/api/admin/hotels`
          : `${API_BASE}/api/admin/hotels/${currentId}`;

      const method = mode === "add" ? "POST" : "PUT";

      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("city", form.city);
      fd.append("address", form.address || "");
      fd.append("price_per_night", String(Number(form.price_per_night || 0)));
      fd.append("rating", String(Number(form.rating || 0)));
      fd.append("description", form.description || "");
      fd.append("is_active", form.is_active ? "1" : "0");

      // ✅ new fields
      fd.append("bed_type", form.bed_type || "");
fd.append("max_guests", String(form.max_guests === "" ? 0 : Number(form.max_guests)));
      fd.append("has_breakfast", form.has_breakfast ? "1" : "0");
      fd.append("has_wifi", form.has_wifi ? "1" : "0");
      fd.append("has_parking", form.has_parking ? "1" : "0");
      fd.append("check_in", form.check_in || "");
      fd.append("check_out", form.check_out || "");

      // manual URL optional
      fd.append("image_url", form.image_url || "");

      if (file) fd.append("image", file);

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
        body: fd,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Save failed");

      setOpen(false);
      await fetchHotels();
    } catch (e2) {
      setMessage(e2.message);
    } finally {
      setLoading(false);
    }
  };

  const removeHotel = async (id) => {
    if (!confirm("Delete this hotel?")) return;
    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(`${API_BASE}/api/admin/hotels/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Delete failed");

      await fetchHotels();
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = pagination.totalPages || 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl">Hotels</h2>
          <p className="text-stone-500 text-sm mt-1">
            Add / Edit / Delete hotels from admin panel.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-11 text-sm hover:bg-stone-50 w-fit"
        >
          <Plus className="h-4 w-4" /> Add Hotel
        </button>
      </div>

      {/* Search + Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-6 flex items-center gap-2 rounded-2xl border border-stone-200 bg-white shadow-sm px-3 h-11">
          <Search className="h-4 w-4 text-stone-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full bg-transparent outline-none text-sm placeholder:text-stone-500"
            placeholder="Search by name or city..."
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={active}
            onChange={(e) => {
              setActive(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-3 h-11 text-sm outline-none"
          >
            <option value="all">All</option>
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-3 h-11 text-sm outline-none"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
            <option value={50}>50 / page</option>
          </select>
        </div>
      </div>

      {message && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {message}
        </div>
      )}

      {/* TABLE */}
      <div className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden">
        <div className="p-4 border-b border-stone-200 flex items-center justify-between">
          <p className="text-sm text-stone-500">
            Total: {pagination.total} | Page {pagination.page} / {totalPages}
          </p>
          {loading && (
            <div className="text-stone-500 text-sm inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading...
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-stone-50">
              <tr className="text-stone-500">
                <th className="text-left px-4 py-3">Image</th>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">City</th>
                <th className="text-left px-4 py-3">Price/Night</th>
                <th className="text-left px-4 py-3">Rating</th>
                <th className="text-left px-4 py-3">Active</th>
                <th className="text-right px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {hotels.map((h) => {
                const imgSrc =
                  h.image_url && h.image_url.startsWith("/uploads/")
                    ? `${API_BASE}${h.image_url}`
                    : h.image_url || "";

                const yesNo = (v) => (Number(v) === 1 ? "Yes" : "No");

                return (
                  <React.Fragment key={h.id}>
                    <tr className="border-t border-stone-200 align-top hover:bg-stone-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="h-12 w-16 rounded-xl overflow-hidden border border-stone-200 bg-stone-50 flex items-center justify-center">
                          {imgSrc ? (
                            <img loading="lazy"
                              src={imgSrc}
                              alt={h.name}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <ImageIcon className="h-5 w-5 text-stone-500" />
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        <p className="font-medium">{safeText(h.name)}</p>
                        <p className="text-xs text-stone-400">ID: {h.id}</p>
                      </td>

                      <td className="px-4 py-3">{safeText(h.city)}</td>

                      <td className="px-4 py-3">₹ {money(h.price_per_night)}</td>
                      <td className="px-4 py-3">{safeText(h.rating)}</td>

                      <td className="px-4 py-3">
                        <span
                          className={[
                            "px-2 py-1 rounded-xl text-xs border",
                            h.is_active
                              ? "border-green-400/30 bg-green-400/10 text-green-200"
                              : "border-stone-200 bg-white shadow-sm text-stone-500",
                          ].join(" ")}
                        >
                          {h.is_active ? "Yes" : "No"}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setExpandedId(expandedId === h.id ? null : h.id)}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#b68b4f]/30 bg-[#b68b4f]/10 px-3 h-9 text-[#b68b4f] hover:bg-[#b68b4f]/20 transition-colors text-xs font-medium"
                          >
                            {expandedId === h.id ? "Hide Details" : "View Details"}
                          </button>
                          <button
                            onClick={() => openEdit(h)}
                            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white shadow-sm px-3 h-9 hover:bg-stone-50 text-xs font-medium"
                          >
                            <Pencil className="h-4 w-4" /> Edit
                          </button>
                          <button
                            onClick={() => removeHotel(h.id)}
                            className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3 h-9 hover:bg-red-500/15 text-red-200 text-xs font-medium"
                          >
                            <Trash2 className="h-4 w-4" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                    
                    {/* EXPANDED DETAILS ROW */}
                    {expandedId === h.id && (
                      <tr className="bg-stone-50/50 border-b border-stone-200">
                        <td colSpan={7} className="px-4 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 text-sm bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
                            <div className="col-span-2 md:col-span-4 lg:col-span-5 mb-2">
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Address</span>
                              <p className="text-stone-700">{safeText(h.address)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Bed Type</span>
                              <p className="font-medium">{safeText(h.bed_type)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Max Guests</span>
                              <p className="font-medium">{safeText(h.max_guests)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Check-in</span>
                              <p className="font-medium">{safeText(h.check_in)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Check-out</span>
                              <p className="font-medium">{safeText(h.check_out)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Breakfast</span>
                              <p className="font-medium">{yesNo(h.has_breakfast)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Wi-Fi</span>
                              <p className="font-medium">{yesNo(h.has_wifi)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Parking</span>
                              <p className="font-medium">{yesNo(h.has_parking)}</p>
                            </div>
                            <div>
                              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Created At</span>
                              <p className="font-medium">{h.created_at ? new Date(h.created_at).toLocaleString() : "-"}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}

              {!hotels.length && !loading && (
                <tr>
                  <td className="px-4 py-6 text-stone-500 text-center" colSpan={7}>
                    No hotels found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-stone-200 flex items-center justify-between">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-10 text-sm disabled:opacity-50"
          >
            Prev
          </button>

          <p className="text-sm text-stone-500">
            Page <span className="text-stone-900">{page}</span> of{" "}
            <span className="text-stone-900">{totalPages}</span>
          </p>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-10 text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            className="absolute inset-0 bg-stone-900/40"
            onClick={() => setOpen(false)}
            aria-label="Close modal overlay"
          />

          {/* ✅ Modal scroll added here */}
          <div className="relative w-full max-w-2xl rounded-3xl border border-stone-200 bg-white">
            <div className="p-5 border-b border-stone-200">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl">
                    {mode === "add" ? "Add Hotel" : "Edit Hotel"}
                  </h3>
                  <p className="text-stone-500 text-sm mt-1">
                    Upload image OR paste image URL. (File has priority)
                  </p>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-stone-200 bg-white shadow-sm p-2 hover:bg-stone-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* ✅ Scroll container */}
            <div className="max-h-[78vh] overflow-y-auto p-5">
              <form
                onSubmit={submit}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <Field label="Hotel Name">
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                  />
                </Field>

                <Field label="City">
                  <input
                    name="city"
                    value={form.city}
                    onChange={onChange}
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                  />
                </Field>

                <Field label="Price per night (₹)">
                  <input
                    name="price_per_night"
                    value={form.price_per_night}
                    onChange={onChange}
                    type="number"
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                  />
                </Field>

                <Field label="Rating (0-5)">
                  <input
                    name="rating"
                    value={form.rating}
                    onChange={onChange}
                    type="number"
                    step="0.1"
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                  />
                </Field>

                <div className="md:col-span-2">
                  <Field label="Address">
                    <input
                      name="address"
                      value={form.address}
                      onChange={onChange}
                      className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                    />
                  </Field>
                </div>

                {/* ✅ NEW FIELDS */}
                <Field label="Bed Type">
                  <input
                    name="bed_type"
                    value={form.bed_type}
                    onChange={onChange}
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                    placeholder="King / Queen / Twin..."
                  />
                </Field>

                <Field label="Max Guests">
                  <input
                    name="max_guests"
                    value={form.max_guests}
                    onChange={onChange}
                    type="number"
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                    placeholder="e.g. 4"
                  />
                </Field>

                <Field label="Check-in (time)">
                  <input
                    name="check_in"
                    value={form.check_in}
                    onChange={onChange}
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                    placeholder="e.g. 2:00 PM"
                  />
                </Field>

                <Field label="Check-out (time)">
                  <input
                    name="check_out"
                    value={form.check_out}
                    onChange={onChange}
                    className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                    placeholder="e.g. 12:00 PM"
                  />
                </Field>

                <div className="md:col-span-2 rounded-2xl border border-stone-200 bg-white shadow-sm p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
                    Facilities
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="inline-flex items-center gap-2 text-sm text-stone-500">
                      <input
                        type="checkbox"
                        name="has_breakfast"
                        checked={form.has_breakfast}
                        onChange={onChange}
                        className="h-4 w-4 accent-[#b68b4f]"
                      />
                      Breakfast
                    </label>
                    <label className="inline-flex items-center gap-2 text-sm text-stone-500">
                      <input
                        type="checkbox"
                        name="has_wifi"
                        checked={form.has_wifi}
                        onChange={onChange}
                        className="h-4 w-4 accent-[#b68b4f]"
                      />
                      Wi-Fi
                    </label>
                    <label className="inline-flex items-center gap-2 text-sm text-stone-500">
                      <input
                        type="checkbox"
                        name="has_parking"
                        checked={form.has_parking}
                        onChange={onChange}
                        className="h-4 w-4 accent-[#b68b4f]"
                      />
                      Car Parking
                    </label>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Field label="Upload Image (jpg/png/webp)">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={onFileChange}
                      className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 py-3 text-sm"
                    />
                    {preview && (
                      <div className="mt-3 rounded-2xl overflow-hidden border border-stone-200">
                        <img loading="lazy"
                          src={preview}
                          alt="preview"
                          className="w-full h-44 object-cover"
                        />
                      </div>
                    )}
                  </Field>
                </div>

                <div className="md:col-span-2">
                  <Field label="Or Image URL (optional)">
                    <input
                      name="image_url"
                      value={form.image_url}
                      onChange={onChange}
                      className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 h-12 outline-none"
                      placeholder="https://..."
                    />
                  </Field>
                </div>

                <div className="md:col-span-2">
                  <Field label="Description">
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={onChange}
                      rows={4}
                      className="w-full rounded-2xl border border-stone-200 bg-white shadow-sm px-4 py-3 outline-none"
                    />
                  </Field>
                </div>

                <div className="md:col-span-2 flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={form.is_active}
                    onChange={onChange}
                    className="h-4 w-4 accent-[#b68b4f]"
                  />
                  <span className="text-sm text-stone-500">Active</span>
                </div>

                <div className="md:col-span-2 flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-2xl border border-stone-200 bg-white shadow-sm px-5 h-11 hover:bg-stone-50"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={loading}
                    type="submit"
                    className="rounded-2xl border border-[#b68b4f]/30 bg-[#b68b4f]/10 px-5 h-11 text-[#b68b4f] hover:bg-[#b68b4f]/15 disabled:opacity-60"
                  >
                    {loading ? "Saving..." : "Save"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
