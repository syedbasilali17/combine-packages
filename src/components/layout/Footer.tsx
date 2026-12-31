import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  ArrowRight, 
  Globe, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Award,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO, PACKAGING_PRODUCTS, INDUSTRIES_SERVED } from '../../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Corporate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-slate-800">
          
          {/* Column 1: Brand & Executive Summary */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-700 text-white flex items-center justify-center font-black text-lg tracking-wider shadow-sm">
                CP
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white uppercase font-sans">
                  Combine Packages
                </span>
                <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                  (Pvt) Limited • Est. 2004
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.description}
            </p>

            {/* Plant & Capacity Highlights */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Annual Manufacturing Capacity:</span>
                <span className="font-bold text-white">{COMPANY_INFO.annualCapacity}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Export Coverage:</span>
                <span className="font-bold text-white">{COMPANY_INFO.exportCountries}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Workforce & Engineering:</span>
                <span className="font-bold text-white">{COMPANY_INFO.totalWorkforce}</span>
              </div>
            </div>

            {/* Certifications strip */}
            <div className="pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Certified Quality Standards
              </span>
              <div className="flex flex-wrap gap-2">
                {COMPANY_INFO.certifications.slice(0, 4).map((cert, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded bg-slate-900 text-blue-300 border border-slate-800"
                  >
                    <ShieldCheck className="w-3 h-3 text-blue-400 shrink-0" />
                    <span>{cert}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Packaging Solutions
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/products/rotogravure-printed-films" className="hover:text-white transition-colors">
                  Rotogravure Printed Films
                </Link>
              </li>
              <li>
                <Link to="/products/high-barrier-foil-laminates" className="hover:text-white transition-colors">
                  High-Barrier Foil Laminates
                </Link>
              </li>
              <li>
                <Link to="/products/standup-spouted-pouches" className="hover:text-white transition-colors">
                  Stand-Up & Spouted Pouches
                </Link>
              </li>
              <li>
                <Link to="/products/sachets-and-stick-packs" className="hover:text-white transition-colors">
                  Sachets & Multi-Lane Sticks
                </Link>
              </li>
              <li>
                <Link to="/products/sustainable-mono-material-packaging" className="hover:text-white transition-colors">
                  Recyclable Mono-PE Structures
                </Link>
              </li>
              <li>
                <Link to="/products/heavy-duty-industrial-ffs-films" className="hover:text-white transition-colors">
                  Heavy-Duty Industrial FFS
                </Link>
              </li>
              <li>
                <Link to="/products/thermoforming-vacuum-films" className="hover:text-white transition-colors">
                  Thermoforming Vacuum Webs
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-blue-400 font-semibold hover:underline flex items-center gap-1 pt-1">
                  <span>Full Products Catalog</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Industries Served
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {INDUSTRIES_SERVED.map((ind) => (
                <li key={ind.id}>
                  <Link to={`/industries#${ind.id}`} className="hover:text-white transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/sustainability" className="text-blue-400 font-semibold hover:underline flex items-center gap-1">
                  <span>Circular Packaging Roadmap</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Manufacturing Plant & Inquiries */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Plant & Contact
            </h3>
            
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Manufacturing Plant:</span>
                  <span>{COMPANY_INFO.plantAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Karachi Executive Office:</span>
                  <span>{COMPANY_INFO.karachiOffice}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-white font-medium">
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.salesEmail}`} className="hover:text-white font-medium">
                  {COMPANY_INFO.salesEmail}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/request-a-quote"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-600 text-white transition-colors shadow-xs"
              >
                <span>Request B2B Quotation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Corporate Legal & Social Links Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Combine Packages (Pvt) Limited. All rights reserved. Registered Manufacturing Enterprise.
          </div>

          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-300 transition-colors">
              Company Governance
            </Link>
            <Link to="/quality" className="hover:text-slate-300 transition-colors">
              Quality Policy & BRCGS
            </Link>
            <Link to="/sustainability" className="hover:text-slate-300 transition-colors">
              Environmental ISO 14001
            </Link>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">
              Plant Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
