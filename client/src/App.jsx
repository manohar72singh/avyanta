import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Layout + Pages
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/Home.jsx";
import AboutUs from "./pages/About.jsx";
import GalleryPage from "./pages/Gallery.jsx";
import Contact from "./pages/Contact.jsx";
import Hotels from "./pages/Hotels.jsx";
import HotelDetails from "./pages/HotelDetails.jsx";
import Signup from "./pages/SignUp.jsx";
import Login from "./pages/Login.jsx";
import FeaturedHotelDetails from "./pages/FeaturedhotelDetails.jsx";
import HomeRoomvila from "./pages/HomeRoomvila.jsx";
import RoomVillaDetails from "./pages/RoomVillaDetails.jsx";
import HomeDining from "./pages/HomeDining.jsx";
import HomeWeddingEvent from "./pages/HomeWeddingEvent.jsx";
import HomeOffers from "./pages/HomeOffers.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import MorefeaturedHotels from "./pages/MoreFeaturedHotels.jsx";

// Protected Admin Layout + Pages
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Users from "./pages/admin/Users.jsx";
import AdminBookings from "./pages/admin/Bookings.jsx";
import Hotelss from "./pages/admin/Hotels.jsx";
import Settings from "./pages/admin/Settings.jsx";
import HotelImagesManager from "./pages/admin/images.jsx";
import AdminFeaturedHotels from "./pages/admin/AdminFeaturedHotels.jsx";
import AdminFeatureddetailsHotels from "./pages/admin/AdminFeatureddetailsHotels.jsx";
import AdminHotelImages from "./pages/admin/AdminHotelfeatureImages.jsx";
import AdminGalleryPage from "./pages/admin/AdminGalleryPage.jsx";
import AdminRooms from "./pages/admin/AdminRooms.jsx";
import AllSuites from "./pages/Allroom.jsx";
import AdminAlldetails from "./pages/admin/AdminAllRoomdetails.jsx";
import RoomDetail from "./pages/Roomdeatil.jsx";
import AdminRoomVilla from "./pages/admin/AdminRoomVilla.jsx";
import AdminDining from "./pages/admin/AdminDining.jsx";
import AdminWeddingEvent from "./pages/admin/AdminWeddingEvent.jsx";
import AdminOffers from "./pages/admin/AdminOffers.jsx";
import AdminBlog from "./pages/admin/AdminBlog.jsx";

export default function App() {
  return (
    <Routes>
      {/* Public website with Navbar/Footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/featuredhotel/:id" element={<FeaturedHotelDetails />} />
        <Route path="/featuredhotels" element={<MorefeaturedHotels />} />
        <Route path="/all-suites" element={<AllSuites />} />
        <Route path="/room/:id" element={<RoomDetail />} />
        <Route path="luxury-rooms-in-rishikesh" element={<HomeRoomvila />} />
        <Route path="/explore/room-villa/:id" element={<RoomVillaDetails />} />
        <Route path="/best-restaurant-in-rishikesh" element={<HomeDining />} />
        <Route path="/destination-wedding-in-rishikesh" element={<HomeWeddingEvent />} />
        <Route path="/resort-offers-in-rishikesh" element={<HomeOffers />} />
        <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
      </Route>

      {/* Protected Admin (No public Layout) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="hotels" element={<Hotelss />} />
          <Route path="images" element={<HotelImagesManager />} />
          <Route path="settings" element={<Settings />} />
          <Route path="featuredhotels" element={<AdminFeaturedHotels />} />
          <Route path="roomvilla" element={<AdminRoomVilla />} />
          <Route path="dining" element={<AdminDining />} />
          <Route path="wedding-events" element={<AdminWeddingEvent />} />
          <Route path="offers" element={<AdminOffers />} />
          <Route path="blogs" element={<AdminBlog />} />
         
          <Route
            path="featureddetailshotels"
            element={<AdminFeatureddetailsHotels />}
          />
          <Route
            path="featureddetailshotelsimage"
            element={<AdminHotelImages />}
          />
          <Route path="gallery" element={<AdminGalleryPage />} />
          <Route path="rooms" element={<AdminRooms />} />
          <Route path="alldetails" element={<AdminAlldetails />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
}
