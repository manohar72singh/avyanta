import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen font-poppins">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="relative flex-1 p-6 text-gray-300">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#081a2b] via-[#0e2a44] to-[#081a2b]" />
        <div className="absolute inset-0 bg-[url('/factory.png')] bg-cover bg-center opacity-10" />

        {/* Page Content */}
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
