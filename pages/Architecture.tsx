
import React from 'react';

const Architecture: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-16">
        <span className="text-blue-600 font-black tracking-widest uppercase text-xs">Technical Deep Dive</span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 mb-6">Platform Architecture</h1>
        <p className="text-xl text-slate-500 leading-relaxed">
          MaRIS+ is built on a resilient, offline-first microservices architecture designed to operate in challenging network environments while maintaining high clinical accuracy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-3">🧠</span>
            AI Risk Prediction Engine
          </h3>
          <ul className="space-y-4 text-slate-600">
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Gemini Models:</strong> Real-time analysis of clinical notes and patient history via multimodal LLMs.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>XGBoost Classifiers:</strong> Structured risk scoring based on longitudinal vitals (BP, Hb, Weight).</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Feature Engineering:</strong> Incorporates social determinants (distance to road, village water access).</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mr-3">☁️</span>
            Referral Orchestrator
          </h3>
          <ul className="space-y-4 text-slate-600">
            <li className="flex gap-3">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Dynamic Routing:</strong> Matches emergencies to facilities with current equipment/staff availability.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>WebSockets:</strong> Real-time admission alerts sent to target hospital triage units.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Geo-Integration:</strong> Maps grounding to optimize transport routes for 102/108 ambulances.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-3xl p-10 md:p-16">
        <h3 className="text-2xl font-bold mb-10 text-center">Our Tech Stack</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-blue-400 font-black text-sm uppercase tracking-widest mb-4">Frontend</div>
            <div className="space-y-2 text-slate-300 font-medium">
              <div>React 18+</div>
              <div>Tailwind CSS</div>
              <div>PWA / Offline Sync</div>
              <div>Lucide Icons</div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-emerald-400 font-black text-sm uppercase tracking-widest mb-4">Backend</div>
            <div className="space-y-2 text-slate-300 font-medium">
              <div>Node.js / Express</div>
              <div>FastAPI (ML)</div>
              <div>GraphQL API</div>
              <div>Redis Cache</div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-amber-400 font-black text-sm uppercase tracking-widest mb-4">Data</div>
            <div className="space-y-2 text-slate-300 font-medium">
              <div>PostgreSQL</div>
              <div>TimescaleDB</div>
              <div>S3 (Img Archival)</div>
              <div>FHIR Compliant</div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-rose-400 font-black text-sm uppercase tracking-widest mb-4">Intelligence</div>
            <div className="space-y-2 text-slate-300 font-medium">
              <div>Gemini-3-Pro</div>
              <div>PyTorch</div>
              <div>TensorFlow Lite</div>
              <div>OpenStreetMap</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-16 p-8 bg-blue-50 border border-blue-100 rounded-3xl">
        <h4 className="font-bold text-blue-900 mb-2">Security & Sovereignty</h4>
        <p className="text-sm text-blue-800 leading-relaxed">
          MaRIS+ implements strict role-based access control (RBAC), end-to-end encryption for health data (HIPAA/GDPR equivalent), 
          and supports local on-premise deployment for sovereign government clouds.
        </p>
      </div>
    </div>
  );
};

export default Architecture;
