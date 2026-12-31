import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  Recycle, 
  Feather, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  TrendingDown, 
  Calculator,
  RefreshCw,
  Award
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { SUSTAINABILITY_PILLARS } from '../data/mockData';

export const SustainabilityPage: React.FC = () => {
  // Downgauging calculator state
  const [annualTonnage, setAnnualTonnage] = useState<number>(50);
  const [currentThickness, setCurrentThickness] = useState<number>(80);
  const [targetDowngaugePercent, setTargetDowngaugePercent] = useState<number>(20);

  // Calculated metrics
  const savedTonnage = (annualTonnage * (targetDowngaugePercent / 100)).toFixed(1);
  const co2Reduction = (parseFloat(savedTonnage) * 2.1).toFixed(1); // avg 2.1 kg CO2 per kg PE
  const estimatedCostSaving = (parseFloat(savedTonnage) * 1650).toLocaleString(); // estimated USD equivalent

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative py-20 lg:py-28 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=2000&q=80"
            alt="Sustainable Flexible Packaging"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-700 text-xs font-bold text-emerald-200">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              <span>Circular Economy Commitment</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Packaging for a More Sustainable Future
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We are actively reshaping flexible packaging by developing 100% recyclable mono-material structures, maximizing post-consumer recycled (PCR) content, and minimizing virgin polymer consumption through advanced downgauging.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHeader
            kicker="Our Roadmap"
            title="The Four Pillars of Combine Sustainability"
            subtitle="Engineered solutions designed to meet European CEFLEX guidelines, national EPR mandates, and corporate net-zero commitments."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between shadow-xs hover:border-emerald-600/40 hover:bg-white transition-all"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 mb-4">
                    <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{pillar.stat}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-bold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>ISO 14001:2015 Aligned</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Downgauging & Resin Reduction Calculator */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-10">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-bold border border-blue-200 mb-2">
                <Calculator className="w-3.5 h-3.5 text-blue-800" />
                <span>Enterprise ESG Impact Estimator</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                Sustainable Downgauging & Polymer Savings Calculator
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Simulate how transitioning your current multi-layer film to Combine Packages’ high-tenacity nano-extrusion laminates can reduce your virgin plastic tonnage and carbon footprint.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Inputs */}
              <div className="lg:col-span-7 space-y-6">
                
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                    <span>Current Annual Packaging Volume (Metric Tons)</span>
                    <span className="text-blue-900 font-mono text-sm">{annualTonnage} MT</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={annualTonnage}
                    onChange={(e) => setAnnualTonnage(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-900"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>10 MT</span>
                    <span>250 MT</span>
                    <span>500 MT</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                    <span>Target Downgauging Optimization (%)</span>
                    <span className="text-emerald-700 font-mono text-sm">{targetDowngaugePercent}% Reduction</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="35"
                    step="5"
                    value={targetDowngaugePercent}
                    onChange={(e) => setTargetDowngaugePercent(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>5% (Minor Opt)</span>
                    <span>20% (Recommended)</span>
                    <span>35% (Max Nano-layer)</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                  <span className="font-bold text-slate-900 block">How We Achieve This:</span>
                  <p>By blending metallocene ultra-tough polymers and precision 5-layer co-extrusion, we preserve identical puncture resistance and barrier hermeticity at lower micron thicknesses.</p>
                </div>

              </div>

              {/* Output Results Box */}
              <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 rounded-2xl space-y-6 shadow-lg">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 block">
                  Estimated Annual Savings
                </span>

                <div className="space-y-4">
                  <div className="border-b border-slate-800 pb-3">
                    <span className="text-xs text-slate-400 block">Virgin Plastic Diverted:</span>
                    <div className="text-3xl font-black text-white flex items-baseline gap-1">
                      <span>{savedTonnage}</span>
                      <span className="text-emerald-400 text-lg">Metric Tons / Year</span>
                    </div>
                  </div>

                  <div className="border-b border-slate-800 pb-3">
                    <span className="text-xs text-slate-400 block">Estimated Scope 3 CO₂ Offset:</span>
                    <div className="text-2xl font-black text-emerald-400 flex items-baseline gap-1">
                      <span>{co2Reduction}</span>
                      <span className="text-slate-300 text-sm">MT CO₂ Equivalent</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/request-a-quote"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <span>Request Downgauging Trial Run</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Recyclable Mono-Material Spotlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                <Recycle className="w-3.5 h-3.5 text-emerald-700" />
                <span>Next-Gen Polymer Science</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                All-PE and All-PP Mono-Material Barrier Structures
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Traditional multi-material flexible packaging (such as PET/Aluminum/PE) cannot be recycled in mechanical recycling streams because the layers cannot be easily separated.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Combine Packages solves this with oriented Machine Direction Oriented (MDO) PE laminated to high-toughness sealant PE films with vacuum-deposited transparent AlOx/SiOx barrier coatings. This provides full barrier protection while remaining 100% recyclable under polymer recycling code 4.
              </p>

              <div className="pt-2">
                <Link
                  to="/products/sustainable-mono-material-packaging"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-slate-900 text-white hover:bg-blue-900 transition-colors shadow-sm"
                >
                  <span>View Recyclable Mono-PE Technical Specs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80"
                  alt="Recyclable Mono-PE pouch packaging"
                  className="w-full h-80 object-cover object-center"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
