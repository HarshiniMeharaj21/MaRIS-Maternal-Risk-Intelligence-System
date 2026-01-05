
import React from 'react';

const DashboardNGO: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Public Health Insights</h1>
          <p className="text-slate-500">Research & NGO Strategic Portal</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export Anonymized Dataset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Sample Population', val: '124,500' },
          { label: 'Active Study Sites', val: '14' },
          { label: 'Avg Risk Accuracy', val: '94.2%' },
          { label: 'Total Outcomes Logged', val: '42,102' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-xs font-bold text-slate-400 uppercase mb-1">{stat.label}</div>
            <div className="text-2xl font-black text-slate-900">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 mb-10">
        <h3 className="text-xl font-bold text-blue-900 mb-4">Research Summary: Q1 2024</h3>
        <p className="text-blue-800 opacity-80 leading-relaxed mb-6">
          Our preliminary analysis suggests that the implementation of MaRIS+ in rural sectors has led to a statistically significant decrease in second-stage referral delays (p &lt; 0.05). High-risk detection sensitivity remains high across all participating facilities.
        </p>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm">View Full Analysis</button>
          <button className="px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-lg font-bold text-sm">Methodology PDF</button>
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-800 mb-6">Regional Performance Matrix</h3>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Region / District</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Enrollment Rate</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Referral Success</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Outcome Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: 'District Kansara', enrollment: '92%', success: '88%', status: 'Progressing' },
              { name: 'Surajpur North', enrollment: '78%', success: '94%', status: 'Exemplary' },
              { name: 'Ramgarh Rural', enrollment: '64%', success: '82%', status: 'Attention Needed' },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-bold text-slate-900">{row.name}</td>
                <td className="px-6 py-4 text-slate-600">{row.enrollment}</td>
                <td className="px-6 py-4 text-slate-600">{row.success}</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase ${row.status === 'Exemplary' ? 'bg-green-100 text-green-700' : row.status === 'Attention Needed' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardNGO;
