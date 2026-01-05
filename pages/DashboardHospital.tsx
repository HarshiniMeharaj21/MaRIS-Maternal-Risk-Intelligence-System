
import React from 'react';
import { Referral } from '../types';

const MOCK_INCOMING: Partial<Referral>[] = [
  { id: 'REF-001', patientId: 'Sunita Devi', reason: 'Severe Pre-eclampsia', status: 'TRANSIT', timestamp: '10 mins ago' },
  { id: 'REF-002', patientId: 'Geeta Kumari', reason: 'Obstructed Labor', status: 'PENDING', timestamp: '25 mins ago' },
];

const DashboardHospital: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hospital Command Center</h1>
          <p className="text-slate-500">District Referral Hospital | Level 3 Facility</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg font-bold flex items-center">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
            Triage Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="text-sm font-medium text-slate-400 mb-1">Obstetric ICU Beds</div>
          <div className="text-3xl font-bold text-slate-900">04 <span className="text-slate-300 text-lg">/ 12</span></div>
          <div className="mt-2 text-xs font-bold text-blue-600">8 Available</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="text-sm font-medium text-slate-400 mb-1">Blood Bank (O-)</div>
          <div className="text-3xl font-bold text-red-600">Low</div>
          <div className="mt-2 text-xs font-bold text-red-400">Request Refill Sent</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="text-sm font-medium text-slate-400 mb-1">On-call Specialists</div>
          <div className="text-3xl font-bold text-slate-900">03</div>
          <div className="mt-2 text-xs font-bold text-green-600">Response time &lt; 5m</div>
        </div>
      </div>

      <h2 className="text-lg font-bold text-slate-800 mb-4">Incoming Emergency Referrals</h2>
      <div className="space-y-4">
        {MOCK_INCOMING.map((ref) => (
          <div key={ref.id} className="bg-white p-5 rounded-2xl border-2 border-red-50 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-red-200 transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <div className="font-black text-slate-900">{ref.patientId}</div>
                <div className="text-sm text-red-600 font-bold">{ref.reason}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">{ref.timestamp}</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Status</div>
                <div className="text-sm font-black text-amber-600">{ref.status}</div>
              </div>
              <div className="flex gap-2">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition">
                  Confirm Reception
                </button>
                <button className="p-2 border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardHospital;
