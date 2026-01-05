
import React, { useState } from 'react';
import { Patient, RiskLevel } from '../types';

const MOCK_PATIENTS: Patient[] = [
  { id: '1', name: 'Sunita Devi', age: 24, weeksPregnant: 32, riskScore: 88, riskLevel: RiskLevel.HIGH, lastCheckup: '2024-03-20', status: 'REFERRED', village: 'Kansara' },
  { id: '2', name: 'Meera Bai', age: 28, weeksPregnant: 14, riskScore: 22, riskLevel: RiskLevel.LOW, lastCheckup: '2024-03-22', status: 'ACTIVE', village: 'Ramgarh' },
  { id: '3', name: 'Radha Sharma', age: 21, weeksPregnant: 24, riskScore: 54, riskLevel: RiskLevel.MEDIUM, lastCheckup: '2024-03-18', status: 'ACTIVE', village: 'Kansara' },
  { id: '4', name: 'Geeta Kumari', age: 31, weeksPregnant: 38, riskScore: 92, riskLevel: RiskLevel.HIGH, lastCheckup: '2024-03-23', status: 'REFERRED', village: 'Surajpur' },
];

const DashboardHW: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'list' | 'register'>('list');
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Health Worker Console</h1>
          <p className="text-slate-500">Kansara Sector | Primary Health Center A</p>
        </div>
        <div className="flex items-center gap-4">
          <div className={`flex items-center px-4 py-2 rounded-lg ${offlineMode ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
            <span className={`w-2 h-2 rounded-full mr-2 ${offlineMode ? 'bg-amber-500' : 'bg-green-500 animate-pulse'}`}></span>
            {offlineMode ? 'Offline Mode Active' : 'Sync Active'}
            <button onClick={() => setOfflineMode(!offlineMode)} className="ml-3 text-xs underline font-bold">Toggle</button>
          </div>
          <button 
            onClick={() => setActiveTab('register')}
            className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition"
          >
            + New Pregnancy
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Active Pregnancies', val: '42', color: 'text-blue-600' },
          { label: 'High Risk Alerts', val: '12', color: 'text-red-600' },
          { label: 'Referrals Pending', val: '3', color: 'text-amber-600' },
          { label: 'Checkups Due', val: '8', color: 'text-slate-600' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-sm font-medium text-slate-400 mb-1">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.val}</div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 mb-6">
        <button 
          onClick={() => setActiveTab('list')}
          className={`px-6 py-3 font-bold transition ${activeTab === 'list' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Patient Registry
        </button>
        <button 
          onClick={() => setActiveTab('register')}
          className={`px-6 py-3 font-bold transition ${activeTab === 'register' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Upcoming Deliveries
        </button>
      </div>

      {/* Patient List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Gestation</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">AI Risk Score</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_PATIENTS.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition cursor-pointer">
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-900">{p.name}</div>
                    <div className="text-xs text-slate-400">{p.age} yrs • {p.village}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm text-slate-600">{p.weeksPregnant} Weeks</div>
                    <div className="w-24 h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${(p.weeksPregnant / 40) * 100}%` }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center">
                      <div className={`text-lg font-black mr-2 ${p.riskLevel === RiskLevel.HIGH ? 'text-red-600' : p.riskLevel === RiskLevel.MEDIUM ? 'text-amber-500' : 'text-green-600'}`}>
                        {p.riskScore}%
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${p.riskLevel === RiskLevel.HIGH ? 'bg-red-100 text-red-700' : p.riskLevel === RiskLevel.MEDIUM ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {p.riskLevel}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.status === 'REFERRED' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-2">
                      <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </button>
                      <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alert Section */}
      <div className="mt-8 bg-red-50 border border-red-100 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center flex-shrink-0 animate-bounce">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <h3 className="text-red-900 font-bold text-lg mb-1">Referral Alert: Sunita Devi</h3>
            <p className="text-red-700 text-sm mb-4">Patient has been flagged for Severe Pre-eclampsia. Referral to District Hospital (Level 3) recommended immediately. Transportation request sent to local EMS.</p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition shadow-lg shadow-red-200">Orchestrate Referral</button>
              <button className="px-4 py-2 bg-white text-red-600 border border-red-200 rounded-lg font-bold hover:bg-red-50 transition">Call Patient</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHW;
