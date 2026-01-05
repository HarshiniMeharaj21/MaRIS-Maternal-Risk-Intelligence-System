
import React from 'react';

const DashboardMother: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="bg-blue-600 rounded-3xl p-8 text-white mb-8 relative overflow-hidden shadow-2xl shadow-blue-200">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-black mb-2">Hello, Sunita!</h1>
          <p className="text-blue-100 font-medium opacity-90">You are 32 weeks pregnant today. Stay healthy!</p>
          
          <div className="mt-8 flex items-center gap-4">
            <div className="flex-grow">
              <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-widest text-blue-200">
                <span>Journey Progress</span>
                <span>80% Complete</span>
              </div>
              <div className="h-3 bg-blue-800 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl">
            🛡️
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400">Your Risk Status</div>
            <div className="text-xl font-black text-green-600">Stable / Low</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl">
            📅
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400">Next Checkup</div>
            <div className="text-xl font-black text-slate-900">Mar 28, 2024</div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-800 mb-6">Health Tips for You</h2>
      <div className="space-y-4">
        {[
          { icon: '🥛', text: 'Drink at least 3 liters of water daily to stay hydrated.', type: 'Hydration' },
          { icon: '🥦', text: 'Include green leafy vegetables and iron-rich foods in your lunch.', type: 'Nutrition' },
          { icon: '🚶‍♀️', text: 'A gentle 15-minute walk today will help your circulation.', type: 'Activity' }
        ].map((tip, i) => (
          <div key={i} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start gap-4">
            <div className="text-2xl mt-1">{tip.icon}</div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-1">{tip.type}</div>
              <p className="text-slate-700 font-medium leading-relaxed">{tip.text}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-10 py-4 bg-rose-500 text-white font-black rounded-2xl shadow-xl shadow-rose-200 hover:bg-rose-600 transition flex items-center justify-center gap-3">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
        Emergency Help Needed?
      </button>
    </div>
  );
};

export default DashboardMother;
