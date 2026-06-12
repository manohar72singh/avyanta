// src/pages/admin/Dashboard.jsx
import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { Hotel, Mail, CheckCircle, Clock, ArrowUpRight, ChevronLeft, ChevronRight, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [latest, setLatest] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Pagination States
  const [enquiryPage, setEnquiryPage] = useState(1);
  const [hotelPage, setHotelPage] = useState(1);
  const itemsPerPage = 5;

  // Mock Data for Charts (Aap isse backend se bhi la sakte hain)
  const chartData = [
    { month: 'Jan', enquiries: 45 }, { month: 'Feb', enquiries: 52 },
    { month: 'Mar', enquiries: 38 }, { month: 'Apr', enquiries: 65 },
    { month: 'May', enquiries: 48 }, { month: 'Jun', enquiries: 70 },
  ];

  const pieData = [
    { name: 'Active', value: stats?.hotels?.active || 0 },
    { name: 'Inactive', value: stats?.hotels?.inactive || 0 },
  ];
  const COLORS = ['#D8C6AE', '#3B2C26'];

  useEffect(() => {
    const load = async () => {
      try {
        const [s, l] = await Promise.all([
          api.get("/api/admin/dashboard/stats"),
          api.get("/api/admin/dashboard/latest"),
        ]);
        setStats(s.data);
        setLatest(l.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-pulse text-stone-700 font-serif tracking-widest uppercase text-sm">Loading Excellence...</div>
      </div>
    );
  }

  const paginatedEnquiries = (latest?.latestEnquiries || []).slice((enquiryPage - 1) * itemsPerPage, enquiryPage * itemsPerPage);
  const paginatedHotels = (latest?.latestHotels || []).slice((hotelPage - 1) * itemsPerPage, hotelPage * itemsPerPage);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      {/* Header Section */}
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-stone-900 font-serif uppercase" style={{ fontFamily: 'Playfair Display, serif' }}>
            Dashboard
          </h2>
          <span className="text-stone-700 text-xs font-sans tracking-[0.3em] uppercase mt-2 block opacity-80">
            Estate Intelligence Overview
          </span>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-stone-400 text-[10px] uppercase tracking-widest">System Status</p>
          <p className="text-stone-700 text-sm font-medium flex items-center justify-end gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Synchronized
          </p>
        </div>
      </header>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Properties" value={stats?.hotels?.total} icon={<Hotel className="w-5 h-5" />} color="bg-[#b68b4f]" />
        <StatCard title="Active Status" value={stats?.hotels?.active} subValue={`${stats?.hotels?.inactive || 0} Inactive`} icon={<CheckCircle className="w-5 h-5" />} color="bg-emerald-500/20 text-emerald-400 border-emerald-500/20" />
        <StatCard title="Inquiries Received" value={stats?.enquiries?.total} subValue={`${stats?.enquiries?.new || 0} New`} icon={<Mail className="w-5 h-5" />} color="bg-stone-100 text-stone-700 border-[#D8C6AE]/20" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Monthly Trend Chart */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-[2rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-serif text-stone-700 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Monthly Enquiries Trend
            </h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorEnq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D8C6AE" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D8C6AE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="month" stroke="#ffffff30" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff30" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #3B2C26', borderRadius: '12px' }}
                  itemStyle={{ color: '#D8C6AE' }}
                />
                <Area type="monotone" dataKey="enquiries" stroke="#D8C6AE" strokeWidth={3} fillOpacity={1} fill="url(#colorEnq)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Distribution Chart */}
        <div className="bg-white border border-stone-200 rounded-[2rem] p-6 shadow-sm">
          <h3 className="text-lg font-serif text-stone-700 mb-6 flex items-center gap-2">
            <PieChartIcon className="w-4 h-4" /> Property Split
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs uppercase tracking-widest text-stone-400">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#b68b4f]"></span> Active</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-stone-100"></span> Inactive</span>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Latest Enquiries */}
        <div className="flex flex-col gap-4">
          <section className="bg-white border border-stone-200 rounded-[2rem] overflow-hidden shadow-sm">
            <div className="p-6 border-b border-stone-200">
              <h3 className="text-lg font-serif font-semibold text-stone-700 flex items-center gap-2 tracking-wide">
                <Clock className="w-4 h-4 opacity-70" /> Latest Enquiries
              </h3>
            </div>
            <TableEnquiries data={paginatedEnquiries} />
          </section>
          <Pagination current={enquiryPage} total={latest?.latestEnquiries?.length || 0} pageSize={itemsPerPage} onChange={setEnquiryPage} />
        </div>

        {/* New Properties */}
        <div className="flex flex-col gap-4">
          <section className="bg-white border border-stone-200 rounded-[2rem] overflow-hidden shadow-sm">
            <div className="p-6 border-b border-stone-200">
              <h3 className="text-lg font-serif font-semibold text-stone-700 flex items-center gap-2 tracking-wide">
                <Hotel className="w-4 h-4 opacity-70" /> New Properties
              </h3>
            </div>
            <TableHotels data={paginatedHotels} />
          </section>
          <Pagination current={hotelPage} total={latest?.latestHotels?.length || 0} pageSize={itemsPerPage} onChange={setHotelPage} />
        </div>
      </div>
    </div>
  );
}

// --- Reusable Internal Components ---

function TableEnquiries({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="text-stone-400 uppercase tracking-[0.15em] text-[10px] border-b border-stone-100">
            <th className="px-6 py-5">Guest Detail</th>
            <th className="px-6 py-5">Subject</th>
            <th className="px-6 py-5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {data.map((e) => (
            <tr key={e.id} className="bg-stone-50 transition-colors group">
              <td className="px-6 py-4 font-medium text-stone-900">{e.full_name}</td>
              <td className="px-6 py-4 text-stone-400 italic font-light">"{e.subject}"</td>
              <td className="px-6 py-4 text-[9px] uppercase font-bold tracking-[0.1em]">
                <span className={e.status === 'resolved' ? 'text-emerald-400' : 'text-stone-700'}>{e.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TableHotels({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="text-stone-400 uppercase tracking-[0.15em] text-[10px] border-b border-stone-100">
            <th className="px-6 py-5">Property</th>
            <th className="px-6 py-5">Location</th>
            <th className="px-6 py-5 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {data.map((h) => (
            <tr key={h.id} className="bg-stone-50 transition-colors">
              <td className="px-6 py-4 font-medium text-stone-900">{h.name}</td>
              <td className="px-6 py-4 text-stone-400 text-[11px] uppercase tracking-widest">{h.city}</td>
              <td className="px-6 py-4 text-right">
                <div className={`inline-block w-2 h-2 rounded-full ${h.is_active ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-red-500'}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({ title, value, subValue, icon, color }) {
  return (
    <div className="relative group p-8 bg-white/[0.02] border border-[#3B2C26] rounded-[2rem] hover:border-[#D8C6AE]/40 transition-all duration-500">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-2xl ${color || 'bg-white shadow-sm text-stone-700'}`}>{icon}</div>
        <ArrowUpRight className="w-5 h-5 text-stone-900/10 group-hover:text-stone-700 transition-all" />
      </div>
      <div className="mt-6">
        <h4 className="text-stone-400 text-[11px] uppercase tracking-[0.2em] font-semibold">{title}</h4>
        <div className="flex items-baseline gap-3 mt-2">
          <span className="text-4xl font-bold text-stone-900 tracking-tighter tabular-nums">{value ?? "0"}</span>
          {subValue && <span className="text-[10px] text-stone-700 uppercase tracking-[0.1em] font-medium opacity-80">{subValue}</span>}
        </div>
      </div>
    </div>
  );
}

function Pagination({ current, total, pageSize, onChange }) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white shadow-sm border border-[#3B2C26] rounded-2xl">
      <span className="text-[10px] uppercase tracking-widest text-stone-400">Showing {Math.min(total, (current - 1) * pageSize + 1)}-{Math.min(total, current * pageSize)} of {total}</span>
      <div className="flex gap-2">
        <button onClick={() => onChange(Math.max(1, current - 1))} disabled={current === 1} className="p-1.5 rounded-lg border border-stone-200 text-stone-900 disabled:opacity-20 hover:bg-[#b68b4f] hover:text-[#4A3A32]"><ChevronLeft className="w-4 h-4" /></button>
        <button onClick={() => onChange(Math.min(totalPages, current + 1))} disabled={current === totalPages} className="p-1.5 rounded-lg border border-stone-200 text-stone-900 disabled:opacity-20 hover:bg-[#b68b4f] hover:text-[#4A3A32]"><ChevronRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
}