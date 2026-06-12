// Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <Navbar />

      {/* IMPORTANT: Navbar fixed hai, isliye top padding */}
      <main className="flex-1 pt-24">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
