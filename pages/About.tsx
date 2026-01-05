
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="w-full">
      <section className="bg-blue-900 py-20 px-6 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Our Impact Mission</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Our mission is to eliminate preventable maternal mortality through early risk detection and seamless referral coordination in every community.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-black text-blue-600">01</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Continuous Collection</h3>
                <p className="text-slate-600">Unlike one-time screenings, MaRIS+ monitors vitals continuously throughout the pregnancy, catching subtle changes that indicate developing risk.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-black text-emerald-600">02</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Intelligent Prediction</h3>
                <p className="text-slate-600">Our proprietary AI model analyzes local environmental factors, medical history, and current vitals to flag risk levels (Low/Med/High).</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-black text-amber-600">03</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Orchestrated Response</h3>
                <p className="text-slate-600">When risk is identified, the system automatically suggests the nearest facility with available specialized care (e.g., C-section readiness).</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Maternal Mortality Factors</h3>
            <div className="space-y-4">
              {[
                { label: 'Hemorrhage (Postpartum)', percent: 27 },
                { label: 'Hypertension/Eclampsia', percent: 14 },
                { label: 'Sepsis/Infections', percent: 11 },
                { label: 'Indirect Causes (Anemia, Heart)', percent: 28 },
                { label: 'Other Direct Causes', percent: 20 },
              ].map((factor, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold text-slate-700 mb-1">
                    <span>{factor.label}</span>
                    <span>{factor.percent}%</span>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600" style={{ width: `${factor.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-xs text-blue-800 font-medium">
                MaRIS+ specifically targets the <strong>Indirect Causes</strong> and <strong>Hypertension</strong> through longitudinal tracking, potentially preventing up to 42% of emergencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-16">Global Health Roadmap</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { year: '2024', goal: 'District-wide adoption in 5 high-priority regions.' },
              { year: '2025', goal: 'Integration with national health management systems (HMIS).' },
              { year: '2026', goal: 'Expansion to international partner nations.' },
              { year: '2030', goal: 'Measurable reduction in regional maternal mortality rates.' },
            ].map((step, i) => (
              <div key={i} className="relative pt-12">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-blue-500"></div>
                <div className="text-4xl font-black text-blue-500 mb-4">{step.year}</div>
                <p className="text-slate-400 font-medium">{step.goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
