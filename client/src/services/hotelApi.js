import axios from "axios";

// Accessing the base URL from .env (e.g., http://localhost:5000)
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const API = axios.create({
  // Appending /api to the base URL from .env
  baseURL: `${BASE_URL}/api`,
});

/* HOTELS */
export const getHotels = () => API.get("/hotels");
export const createHotel = (data) => API.post("/hotels", data);
export const updateHotel = (id, data) => API.put(`/hotels/${id}`, data);
export const deleteHotel = (id) => API.delete(`/hotels/${id}`);

/* ROOMS */
export const addRoom = (data) => API.post("/rooms", data);
export const deleteRoom = (id) => API.delete(`/rooms/${id}`);

/* BOOKINGS */
export const getBookings = () => API.get("/bookings");
export const updateBookingStatus = (id, status) =>
  API.put(`/bookings/${id}/status`, { status });

export default API;