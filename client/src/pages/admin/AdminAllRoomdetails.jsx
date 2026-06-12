import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

/* ================= API CONFIG ================= */
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const ROOMS_API = `${BASE}/api/allrooms`;
const HOTELS_API = `${BASE}/api/rooms`;

export default function AdminHotelRooms() {

  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedHotelId, setSelectedHotelId] = useState("");

  const [roomForm, setRoomForm] = useState({
    id: null,
    name: "",
    description: "",
    price_per_night: "",
    size_sqm: 40,
    bed_type: "",
    max_guests: 2,
    has_wifi: false,
    has_ac: false,
    has_breakfast: false,
    features: "",
    image: null,
    image_url: "",
  });

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 5;

  /* ================= FETCH HOTELS ================= */
  const loadHotels = async () => {
    try {
      const res = await axios.get(HOTELS_API);
      setHotels(res.data);
    } catch (err) {
      console.error("Error fetching hotels:", err);
    }
  };

  /* ================= FETCH ROOMS ================= */
  const loadRooms = async (hotelId) => {
    try {
      const url = hotelId ? `${ROOMS_API}/hotel/${hotelId}` : ROOMS_API;
      const res = await axios.get(url);

      const safeRooms = Array.isArray(res.data)
        ? res.data.map(r => ({
            ...r,
            features: Array.isArray(r.features)
              ? r.features
              : typeof r.features === "string"
              ? r.features.split(",")
              : []
          }))
        : [];

      setRooms(safeRooms);

    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };

  useEffect(() => {
    loadHotels();
  }, []);

  useEffect(() => {
    if (selectedHotelId) loadRooms(selectedHotelId);
    else setRooms([]);
  }, [selectedHotelId]);

  /* ================= HANDLERS ================= */

  const handleHotelChange = (e) => {
    setSelectedHotelId(e.target.value);
    setRoomForm({
      id: null,
      name: "",
      description: "",
      price_per_night: "",
      size_sqm: 40,
      bed_type: "",
      max_guests: 2,
      has_wifi: false,
      has_ac: false,
      has_breakfast: false,
      features: "",
      image: null,
      image_url: "",
    });
  };

  const handleRoomChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setRoomForm(prev => ({ ...prev, [name]: checked }));
    } else if (type === "file") {
      setRoomForm(prev => ({ ...prev, image: files[0] }));
    } else {
      setRoomForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleRoomSubmit = async (e) => {
    e.preventDefault();
    if (!selectedHotelId) return alert("Please select a hotel first!");

    const fd = new FormData();

    Object.keys(roomForm).forEach(k => {

      if (k === "image") return;

      if (k === "features") {
        fd.append(
          k,
          JSON.stringify(
            roomForm[k]
              ? roomForm[k].split(",").map(f => f.trim())
              : []
          )
        );
      } else {
        fd.append(k, roomForm[k]);
      }
    });

    fd.append("hotel_id", selectedHotelId);

    if (roomForm.image) {
      fd.append("image", roomForm.image);
    }

    try {
      if (roomForm.id) {
        await axios.put(`${ROOMS_API}/${roomForm.id}`, fd);
      } else {
        await axios.post(ROOMS_API, fd);
      }

      setRoomForm({
        id: null,
        name: "",
        description: "",
        price_per_night: "",
        size_sqm: 40,
        bed_type: "",
        max_guests: 2,
        has_wifi: false,
        has_ac: false,
        has_breakfast: false,
        features: "",
        image: null,
        image_url: "",
      });

      loadRooms(selectedHotelId);

    } catch (err) {
      console.error(err);
      alert("Error saving room");
    }
  };

  const handleRoomEdit = (room) => {
    setRoomForm({
      id: room.id,
      name: room.name,
      description: room.description,
      price_per_night: room.price_per_night,
      size_sqm: room.size_sqm,
      bed_type: room.bed_type,
      max_guests: room.max_guests,
      has_wifi: room.has_wifi,
      has_ac: room.has_ac,
      has_breakfast: room.has_breakfast,
      features: Array.isArray(room.features)
        ? room.features.join(", ")
        : "",
      image: null,
      image_url: room.image_url || "",
    });
  };

  const handleRoomDelete = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    try {
      await axios.delete(`${ROOMS_API}/${id}`);
      loadRooms(selectedHotelId);
    } catch (err) {
      console.error(err);
      alert("Error deleting room");
    }
  };

  /* ================= SEARCH + PAGINATION ================= */

  const filteredRooms = useMemo(() => {
    return rooms.filter(r =>
      r.name?.toLowerCase().includes(search.toLowerCase())
    );
  }, [rooms, search]);

  const totalPages = Math.ceil(filteredRooms.length / limit);
  const currentRooms = filteredRooms.slice((page - 1) * limit, page * limit);

  /* ================= RENDER ================= */

  return (
    <div className="p-4 md:p-8 text-stone-900">

      <h1 className="text-stone-900xl font-bold mb-6">
        Admin Hotel & Room Management
      </h1>

      <div className="mb-6">
        <label className="block text-stone-500 mb-2">Select Hotel:</label>
        <select
          value={selectedHotelId}
          onChange={handleHotelChange}
          className="w-full md:w-1/3 bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none"
        >
          <option value="">-- Select Hotel --</option>
          {hotels.map(h => (
            <option key={h.id} value={h.id}>{h.name}</option>
          ))}
        </select>
      </div>

      {selectedHotelId && (
        <form
          onSubmit={handleRoomSubmit}
          className="flex flex-col md:grid md:grid-cols-2 gap-4 bg-white shadow-sm border border-stone-200 p-4 md:p-6 rounded-xl mb-6"
        >

          {["name","description","price_per_night","size_sqm","bed_type","max_guests","features"].map(k => (
            <div key={k} className="flex flex-col gap-1">
              <label className="text-xs text-stone-500">
                {k.replace(/_/g," ")}
              </label>
              <input
                name={k}
                value={roomForm[k]}
                onChange={handleRoomChange}
                className="w-full bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none"
              />
            </div>
          ))}

          {["has_wifi","has_ac","has_breakfast"].map(k => (
            <label key={k} className="flex items-center gap-2">
              <input
                type="checkbox"
                name={k}
                checked={roomForm[k]}
                onChange={handleRoomChange}
              />
              {k.replace("has_","").replace(/_/g," ")}
            </label>
          ))}

          <div>
            <label className="text-xs text-stone-500">
              Upload Image
            </label>
            <input
              type="file"
              onChange={(e)=>setRoomForm(prev=>({
                ...prev,
                image:e.target.files[0]
              }))}
              className="w-full text-xs text-stone-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#d6b36a] file:text-black file:font-bold file:cursor-pointer mt-1"
            />
          </div>

          <button className="bg-yellow-600 col-span-2 py-2 rounded font-bold mt-4 hover:bg-yellow-700 transition">
            {roomForm.id ? "Update Room" : "Add Room"}
          </button>

        </form>
      )}

      <input
        placeholder="Search rooms..."
        value={search}
        onChange={e=>setSearch(e.target.value)}
        className="w-full md:w-1/3 bg-white shadow-sm border border-stone-200 rounded-2xl py-3 px-4 text-sm focus:border-[#D8C6AE]/50 outline-none mb-4"
      />

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-stone-300 text-center min-w-[600px]">
          <thead className="bg-stone-100">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Guests</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRooms.map(r=>(
              <tr key={r.id} className="border-t border-stone-200 hover:bg-white shadow-sm">
                <td>
                  {r.image_url &&
                    <img loading="lazy"
                      src={`${BASE}${r.image_url}`}
                      className="h-14 w-20 object-cover mx-auto rounded"
                      alt=""
                    />
                  }
                </td>
                <td>{r.name}</td>
                <td>₹{r.price_per_night}</td>
                <td>{r.max_guests}</td>
                <td className="flex gap-2 justify-center py-2">
                  <button
                    onClick={()=>handleRoomEdit(r)}
                    className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={()=>handleRoomDelete(r.id)}
                    className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3 justify-center">
        {Array.from({ length: totalPages }, (_,i)=>(
          <button
            key={i}
            onClick={()=>setPage(i+1)}
            className={`px-3 py-1 rounded ${
              page===i+1
                ? "bg-yellow-600"
                : "bg-stone-100 hover:bg-stone-200"
            }`}
          >
            {i+1}
          </button>
        ))}
      </div>



    </div>
  );
}
