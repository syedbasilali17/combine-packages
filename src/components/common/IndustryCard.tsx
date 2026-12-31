import React from 'react';
import { Link } from 'react-router-dom';
import { IndustrySector } from '../../types';
import { ArrowRight, Utensils, Pill, Sparkles, Home, Wheat, Factory, ShieldCheck } from 'lucide-react';

interface IndustryCardProps {
  industry: IndustrySector;
}

export const IndustryCard: React.FC<IndustryCardProps> = ({ industry }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Pill':
        return <Pill className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Home':
        return <Home className="w-5 h-5" />;
      case 'Wheat':
        return <Wheat className="w-5 h-5" />;
      case 'Factory':
      default:
        return <Factory className="w-5 h-5" />;
    }
  };

  return (
    <div className="group relative bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-700/50 transition-all duration-300 flex flex-col justify-between">
      {/* Background Image Banner */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-900">
        <img
          src={industry.image}
          alt={industry.name}
          className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 group-hover:opacity-75 transition-all duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        {/* Industry Icon & Title Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-700/90 text-white flex items-center justify-center backdrop-blur-xs shrink-0 shadow-md">
            {getIcon(industry.iconName)}
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white leading-tight drop-shadow-xs">
              {industry.name}
            </h3>
            <p className="text-xs text-blue-200 font-medium truncate max-w-[240px]">
              {industry.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
            {industry.description}
          </p>

          {/* Key Solutions preview */}
          <div className="space-y-2 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Engineered Solutions
            </span>
            {industry.recommendedStructures.slice(0, 2).map((rec, i) => (
              <div key={i} className="text-xs bg-slate-50 border border-slate-100 rounded-lg p-2 flex flex-col gap-0.5">
                <span className="font-bold text-slate-900">{rec.application}</span>
                <span className="font-mono text-[11px] text-blue-800">{rec.structure}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Link */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-500">
            {industry.keyStats[0]?.label}: <strong className="text-slate-900">{industry.keyStats[0]?.value}</strong>
          </span>
          <Link
            to={`/industries#${industry.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-blue-700 transition-colors group-hover:translate-x-0.5 duration-200"
          >
            <span>Sector Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
