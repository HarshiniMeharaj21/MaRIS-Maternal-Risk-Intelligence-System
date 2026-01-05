
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative medical-gradient py-20 px-6 lg:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mt-24 -mr-24 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-24 -ml-24 w-96 h-96 bg-blue-400 opacity-10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-400/20 text-blue-100 text-sm font-semibold mb-8 border border-blue-400/30">
            <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
            Real-time Health Intelligence
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Predict Risk Early.<br />
            Act Before Emergency.<br />
            <span className="text-blue-300">Save Mothers' Lives.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-blue-100 mb-10 leading-relaxed opacity-90">
            MaRIS+ is an AI-assisted public health platform orchestrating referrals and tracking outcomes in low-resource settings to eliminate preventable maternal mortality.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-white text-blue-900 font-bold rounded-xl shadow-xl hover:bg-blue-50 transition transform hover:-translate-y-1">
              Access Health Worker App
            </Link>
            <Link to="/about" className="w-full sm:w-auto px-8 py-4 bg-blue-700/50 text-white font-bold rounded-xl border border-blue-400/30 backdrop-blur-sm hover:bg-blue-700/70 transition">
              View Risk Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Partners/Stats */}
      <section className="bg-white border-b border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">45%</div>
              <div className="text-sm text-slate-500 font-medium">Referral Delay Reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">12k+</div>
              <div className="text-sm text-slate-500 font-medium">Mothers Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">92%</div>
              <div className="text-sm text-slate-500 font-medium">Early Risk Detection</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">24/7</div>
              <div className="text-sm text-slate-500 font-medium">Real-time Orchestration</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">The Challenge</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6 leading-snug">
              Why Maternal Mortality Persists in 2024
            </h2>
            <div className="space-y-6">
              {[
                { title: 'Information Gaps', desc: 'Fragmented data prevents timely identification of high-risk cases.' },
                { title: 'Referral Delays', desc: 'Critical hours lost navigating between facilities without clear coordination.' },
                { title: 'Indirect Causes', desc: 'Conditions like anemia and hypertension often go unmonitored until an emergency.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/health/800/600" alt="Health worker" className="w-full h-auto grayscale hover:grayscale-0 transition duration-700" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs">
              <p className="italic text-slate-700 font-medium">"MaRIS+ gave us the visibility we needed to save patients before they reached a critical state."</p>
              <div className="mt-4 font-bold text-blue-600">— Dr. Amrita, District Admin</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core System Capabilities</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Designed for the unique challenges of rural healthcare environments.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Continuous Risk Prediction', desc: 'Dynamic AI modeling that updates risk scores after every vitals check.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
            { title: 'Automated Referrals', desc: 'Instant facility matching and coordination during obstetric emergencies.', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4' },
            { title: 'Offline-First Sync', desc: 'Seamlessly work in zero-internet zones; syncs automatically upon connection.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
            { title: 'Multilingual Voice Support', desc: 'Enabling ASHAs/ANMs to enter data using local vernacular dialects.', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' },
            { title: 'Mobile-Optimized UX', desc: 'Optimized for low-end Android devices common in public health field work.', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
            { title: 'Audit Trail & Compliance', desc: 'Secure, encrypted logs for every clinical decision and referral step.', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' }
          ].map((feature, i) => (
            <div key={i} className="p-8 border border-slate-100 rounded-2xl hover:border-blue-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-20 blur-3xl -mr-32 -mt-32"></div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">Ready to transform maternal healthcare?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/login" className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition">
              Partner With Us
            </Link>
            <Link to="/architecture" className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition">
              Technical Overview
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
