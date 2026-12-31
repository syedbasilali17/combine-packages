import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  ShieldCheck, 
  Award, 
  Factory, 
  Leaf, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Eye, 
  Cpu, 
  HeartHandshake,
  Globe2
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { StatsCounter } from '../components/common/StatsCounter';
import { COMPANY_INFO, CORPORATE_MILESTONES, PLANT_CAPABILITIES } from '../data/mockData';

export const AboutPage: React.FC = () => {
  const stats = [
    { value: 2004, prefix: 'Est. ', label: 'Founded', sublabel: '20+ Years Track Record' },
    { value: 45000, suffix: ' MT', label: 'Annual Output', sublabel: 'High Capacity' },
    { value: 650, suffix: '+', label: 'Packaging Specialists', sublabel: 'Skilled Workforce' },
    { value: 14, suffix: '+', label: 'Export Markets', sublabel: 'Global Footprint' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative py-20 lg:py-28 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=2000&q=80"
            alt="Combine Packages Corporate Manufacturing Plant"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-xs font-bold text-blue-200">
              <span>About Combine Packages</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Pioneering Industrial Flexible Packaging Manufacturing
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              For over two decades, Combine Packages has been at the forefront of the packaging conversion industry, engineering high-barrier multi-layer laminates and high-definition printed rewind rolls for the world's most demanding brands.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Numbers Bar */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <StatsCounter stats={stats} variant="corporate" />
        </div>
      </section>

      {/* Corporate Overview & Plant Campus */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                kicker="Our Heritage & Scale"
                title="Engineering Packaging Excellence Since 2004"
                alignment="left"
              />

              <p className="text-base text-slate-600 leading-relaxed -mt-6">
                Established in 2004, Combine Packages (Pvt) Limited has grown from an ambitious flexible packaging plant into a vertically integrated manufacturing powerhouse located in Sundar Industrial Estate, Lahore.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                Our purpose-built 150,000 square foot manufacturing complex houses 10-color Electronic Line Shaft (ELS) rotogravure presses, solventless laminators, multi-layer blown film extruders, automated slitting systems, in-house electronic cylinder engraving, and positive-pressure cleanroom pouch conversion lines.
              </p>

              <div className="p-5 rounded-xl bg-blue-50/60 border border-blue-100 space-y-2">
                <h4 className="text-sm font-bold text-blue-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-800" />
                  <span>The Combine Quality Guarantee</span>
                </h4>
                <p className="text-xs text-blue-900 leading-relaxed">
                  Every meter of film produced undergoes rigorous QA laboratory inspection, from Gas Chromatography residual solvent verification to MOCON oxygen and moisture permeability testing, ensuring complete food safety and machine performance.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/quality"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-blue-900 text-white hover:bg-blue-800 transition-colors shadow-xs"
                >
                  <span>Explore Quality Assurance Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80"
                  alt="Industrial Extrusion and Converting Hall"
                  className="w-full h-80 object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-2xl font-black text-slate-900 block">150,000</span>
                  <span className="text-xs text-slate-600 font-medium">Sq. Ft. Built-up Manufacturing Campus</span>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-2xl font-black text-slate-900 block">24/7</span>
                  <span className="text-xs text-slate-600 font-medium">Continuous Production Operations</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Our Corporate Vision
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be the most respected and technologically progressive flexible packaging corporation in the region, recognized globally for innovation in barrier science, circular economy solutions, and unmatched customer reliability.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Our Mission
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To engineer and produce safe, sustainable, and high-performance flexible packaging that preserves product integrity, reduces food and resource waste, elevates brand shelf presence, and creates long-term value for all stakeholders.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHeader
            kicker="Our Core Values"
            title="The Principles That Drive Our Plant"
            subtitle="Every cylinder engraved, roll slit, and pouch converted reflects our uncompromising commitments."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-900 text-white flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Engineering Precision</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Sub-0.10mm print registration, laser-guided slitting tolerances, and rigorous chemical formulation consistency.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-900 text-white flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Uncompromising Integrity</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Complete transparency in material compositions, certified virgin polymers, and strict adherence to food safety standards.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-900 text-white flex items-center justify-center mb-4">
                <Leaf className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Environmental Responsibility</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Active investment in recycle-ready mono-material packaging, solvent recovery distillation, and energy efficiency.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-900 text-white flex items-center justify-center mb-4">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Client Partnership</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Collaborative technical support from trial runs on customer packing lines to rapid on-site troubleshooting.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Historical Milestones Timeline */}
      <section className="py-20 lg:py-28 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHeader
            kicker="Corporate Evolution"
            title="Two Decades of Continuous Growth & Innovation"
            subtitle="From our founding in 2004 to becoming an export-oriented industrial flexible packaging corporation."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE_MILESTONES.map((milestone, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-blue-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black text-blue-400 font-mono block mb-2">
                    {milestone.year}
                  </span>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {milestone.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700/60 text-[11px] text-slate-400 font-mono">
                  Combine Milestone #{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-16 bg-white border-t border-slate-200 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Schedule a Visit to Our Manufacturing Complex
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            We welcome procurement heads, brand managers, and technical packaging auditors to tour our facility at Sundar Industrial Estate, Lahore.
          </p>
          <div className="pt-2 flex items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl font-extrabold text-sm bg-blue-900 text-white hover:bg-blue-800 transition-colors shadow-sm"
            >
              Request Plant Tour & Meeting
            </Link>
            <Link
              to="/request-a-quote"
              className="px-6 py-3 rounded-xl font-extrabold text-sm bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
            >
              Request RFQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
