import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Utensils, 
  Pill, 
  Sparkles, 
  Home, 
  Wheat, 
  Factory, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  FileCheck,
  ChevronRight
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { INDUSTRIES_SERVED, COMPANY_INFO } from '../data/mockData';

export const IndustriesPage: React.FC = () => {
  const [activeIndustryId, setActiveIndustryId] = useState<string>(INDUSTRIES_SERVED[0].id);

  const activeIndustry = INDUSTRIES_SERVED.find(i => i.id === activeIndustryId) || INDUSTRIES_SERVED[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      case 'Pill': return <Pill className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'Wheat': return <Wheat className="w-5 h-5" />;
      case 'Factory': 
      default: return <Factory className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative py-20 lg:py-28 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80"
            alt="Industries Packaging Solutions"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-xs font-bold text-blue-200">
              <span>Sectors We Serve</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Tailored Packaging Solutions Across Global Industries
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every market sector presents distinct barrier, thermal, and regulatory challenges. Combine Packages engineers customized polymer films and laminate composites designed for specific product chemistries.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Sector Matrix Section */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          {/* Sector Navigation Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {INDUSTRIES_SERVED.map((ind) => {
              const isSelected = ind.id === activeIndustryId;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveIndustryId(ind.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-blue-900 text-white shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {getIcon(ind.iconName)}
                  <span>{ind.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Industry Deep-Dive Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id={activeIndustry.id}>
            
            {/* Industry Header Banner */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
              <img
                src={activeIndustry.image}
                alt={activeIndustry.name}
                className="w-full h-full object-cover object-center opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-700 text-white text-xs font-bold">
                    {getIcon(activeIndustry.iconName)}
                    <span>Industry Profile</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-white">
                    {activeIndustry.name}
                  </h2>
                  <p className="text-sm sm:text-base text-blue-200 font-medium">
                    {activeIndustry.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    to={`/request-a-quote?industry=${encodeURIComponent(activeIndustry.name)}`}
                    className="px-5 py-2.5 rounded-xl font-bold text-xs bg-white text-blue-900 hover:bg-blue-50 transition-colors shadow-xs"
                  >
                    Request Sector RFQ
                  </Link>
                </div>
              </div>
            </div>

            {/* Industry Content Body */}
            <div className="p-6 sm:p-10 space-y-10">
              
              {/* Description & Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Packaging Dynamics & Sector Overview
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeIndustry.description}
                  </p>
                </div>

                <div className="lg:col-span-4 grid grid-cols-1 gap-3">
                  {activeIndustry.keyStats.map((stat, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-xs text-slate-500 font-semibold block">{stat.label}</span>
                      <span className="text-lg font-black text-blue-900">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges & Combine Solutions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
                
                {/* Sector Challenges */}
                <div className="p-6 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-3">
                  <h4 className="text-sm font-extrabold text-amber-950 uppercase tracking-wider flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-700" />
                    <span>Key Industry Packaging Challenges</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeIndustry.challenges.map((ch, i) => (
                      <li key={i} className="text-xs text-amber-900 flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Combine Engineered Solutions */}
                <div className="p-6 rounded-xl bg-blue-50/50 border border-blue-200/80 space-y-3">
                  <h4 className="text-sm font-extrabold text-blue-950 uppercase tracking-wider flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-800" />
                    <span>Combine Engineered Solutions</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeIndustry.solutions.map((sol, i) => (
                      <li key={i} className="text-xs text-blue-900 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Recommended Laminate Structures Table */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  Recommended Barrier & Material Substrates
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activeIndustry.recommendedStructures.map((rec, i) => (
                    <div key={i} className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                      <span className="text-xs font-bold text-slate-900 block">{rec.application}</span>
                      <span className="font-mono text-xs font-bold text-blue-800 bg-white p-2 rounded border border-slate-200 block truncate">
                        {rec.structure}
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {rec.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Enterprise Consultation CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-slate-900 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-2xl font-black text-white">
                Need a Custom Polymer Formulation for Your Production Line?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Our application packaging specialists collaborate directly with brand procurement and plant engineers to optimize film machinability and shelf life.
              </p>
            </div>
            <Link
              to="/request-a-quote"
              className="px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm bg-blue-700 hover:bg-blue-600 text-white transition-colors shadow-xs shrink-0"
            >
              Submit Sector RFQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
