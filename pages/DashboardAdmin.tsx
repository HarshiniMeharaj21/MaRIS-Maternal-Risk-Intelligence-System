
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const DISTRICT_DATA = [
  { name: 'Jan', referrals: 400, delay: 45 },
  { name: 'Feb', referrals: 300, delay: 38 },
  { name: 'Mar', referrals: 520, delay: 32 },
  { name: 'Apr', referrals: 450, delay: 28 },
  { name: 'May', referrals: 610, delay: 24 },
  { name: 'Jun', referrals: 590, delay: 22 },
];

const RISK_MIX = [
  { name: 'High Risk', value: 15, color: '#e11d48' },
  { name: 'Medium Risk', value: 25, color: '#f59e0b' },
  { name: 'Low Risk', value: 60, color: '#059669' },
];

const DashboardAdmin: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">District Health Informatics Portal</h1>
          <p className="text-slate-500">Kansara District | Maternal Outcomes (Real-time)</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-slate-200 rounded-lg font-semibold hover:bg-slate-50 transition text-slate-600">Download Report</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">Manage Facilities</button>
        </div>
      </div>

      {/* Top Level KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Current MMR (Projected)', val: '92', change: '-12%', positive: true },
          { label: 'Total Enrolled', val: '8,421', change: '+8%', positive: true },
          { label: 'Critical Referrals', val: '142', change: '+2%', positive: false },
          { label: 'System Compliance', val: '98.2%', change: '+1.5%', positive: true },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 -mr-8 -mt-8 rounded-full opacity-50"></div>
            <div className="text-sm font-semibold text-slate-400 mb-2">{kpi.label}</div>
            <div className="text-3xl font-black text-slate-900 mb-2">{kpi.val}</div>
            <div className={`text-xs font-bold ${kpi.positive ? 'text-green-600' : 'text-red-500'}`}>
              {kpi.change} vs Last Quarter
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Referral Analytics */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-900 text-lg">Referral Orchestration Volume</h3>
            <select className="text-xs bg-slate-50 border border-slate-200 rounded p-1">
              <option>Last 6 Months</option>
              <option>Year to Date</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DISTRICT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="referrals" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Delay Metrics */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-900 text-lg">Referral-to-Admission Delay (Mins)</h3>
            <span className="text-xs text-blue-600 font-bold">Target: &lt; 30 mins</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DISTRICT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="delay" stroke="#e11d48" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Distribution */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-8">District Risk Mix</h3>
          <div className="h-64 flex flex-col items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={RISK_MIX} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {RISK_MIX.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-4">
              {RISK_MIX.map((r, i) => (
                <div key={i} className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: r.color }}></div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap Simulation / Facility Status */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-6">Facility Readiness Dashboard</h3>
          <div className="space-y-4">
            {[
              { name: 'Kansara District Hospital', capacity: '92%', status: 'Critical', color: 'bg-red-500' },
              { name: 'Surajpur PHC-A', capacity: '45%', status: 'Stable', color: 'bg-green-500' },
              { name: 'Ramgarh PHC-B', capacity: '78%', status: 'Alert', color: 'bg-amber-500' },
              { name: 'Sector 4 Community Center', capacity: '30%', status: 'Stable', color: 'bg-green-500' },
            ].map((facility, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-4 ${facility.color}`}></div>
                  <span className="font-bold text-slate-800">{facility.name}</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-xs text-slate-400 font-medium">Beds Filled</div>
                    <div className="font-bold text-slate-700">{facility.capacity}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${facility.status === 'Critical' ? 'bg-red-100 text-red-600' : facility.status === 'Alert' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>
                    {facility.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
