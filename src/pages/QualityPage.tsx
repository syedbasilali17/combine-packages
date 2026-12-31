import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Download, 
  FileText, 
  ArrowRight, 
  Search, 
  Cpu, 
  FlaskConical,
  Microscope,
  FileCheck2,
  Building2
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { QUALITY_TESTS, COMPANY_INFO } from '../data/mockData';

export const QualityPage: React.FC = () => {
  const [certRequested, setCertRequested] = useState<string | null>(null);

  const certificates = [
    { title: 'BRCGS Global Standard for Packaging Materials', issue: 'Issue 6', grade: 'Grade AA (Certified)', body: 'Lloyd’s Register Quality Assurance', scope: 'High-Hygiene Food, Beverage & Pharmaceutical Packaging' },
    { title: 'ISO 9001:2015 Quality Management System', issue: 'Rev 2015', grade: 'Fully Certified', body: 'Bureau Veritas', scope: 'Design, Extrusion, Printing, Lamination & Slitting' },
    { title: 'FSSC 22000 Food Safety System Certification', issue: 'Version 5.1', grade: 'Certified', body: 'SGS International', scope: 'Direct Food Contact Multi-Layer Laminates & Pouches' },
    { title: 'ISO 14001:2015 Environmental Management', issue: 'Rev 2015', grade: 'Certified', body: 'TÜV Rheinland', scope: 'Resource Efficiency & Solvent Recovery Operations' },
    { title: 'Halal Food Packaging Standard Compliance', issue: 'PS 3733', grade: 'Certified', body: 'Punjab Halal Development Agency', scope: '100% Animal-Fat Free & Halal Food Grade Raw Materials' }
  ];

  const inProcessSteps = [
    {
      step: '01',
      title: 'Incoming Raw Material Quarantine & GC Scan',
      desc: 'Virgin polymer granules, inks, foils, and solventless adhesives undergo FTIR spectroscopy and moisture assay before entry into production.'
    },
    {
      step: '02',
      title: '100% Real-Time BST Camera Defect Detection',
      desc: 'Rotogravure presses feature high-resolution electronic web inspection cameras detecting minute pinholes, streak marks, and register drifts down to 0.05mm.'
    },
    {
      step: '03',
      title: 'Post-Lamination Curing & Bond Strength Test',
      desc: 'Multi-layer composite laminates are conditioned in temperature-controlled curing rooms and tested on the Instron UTM for inter-layer peel adhesion.'
    },
    {
      step: '04',
      title: 'Headspace Gas Chromatography Solvent Audit',
      desc: 'Every master roll is sampled in our analytical laboratory to verify residual solvent levels remain far below 5 mg/m² international food safety limits.'
    },
    {
      step: '05',
      title: 'Hermetic Burst & Pouch Hydrostatic Testing',
      desc: 'Finished pre-formed pouches and stick packs are subjected to positive air pressure inflation and dye immersion vacuum leak chambers.'
    },
    {
      step: '06',
      title: 'Final Reel Slit Width & COF Quality Release',
      desc: 'Laser-measured slit widths, burr-free roll edges, and ASTM D1894 slip friction testing are documented in the Certificate of Analysis (CoA).'
    }
  ];

  const handleDownloadCert = (certTitle: string) => {
    setCertRequested(certTitle);
    setTimeout(() => {
      const element = document.createElement('a');
      const file = new Blob([
        `COMBINE PACKAGES (PVT) LIMITED - CERTIFICATION VALIDATION RECORD
Certificate: ${certTitle}
Facility: Sundar Industrial Estate Manufacturing Campus, Lahore, Pakistan
Verification Status: ACTIVE & ACCREDITED (2026 Audit)
Standard Authority: BRCGS / ISO International Standards Organization

For official audit pack and compliance dossiers, contact our QA division at:
quality@combinepackages.com | +92 42 3589 7700`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `CombinePackages_Certificate_${certTitle.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 400);

    setTimeout(() => setCertRequested(null), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative py-20 lg:py-28 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=2000&q=80"
            alt="Quality Control Laboratory"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-xs font-bold text-blue-200">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Quality Assurance & Lab Protocols</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Quality Without Compromise
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Our central Quality Assurance & Testing Laboratory operates around the clock, validating barrier hermeticity, residual solvents, mechanical tensile strength, and optical precision across every production run.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHeader
            kicker="Accredited Standards"
            title="Global Compliance & Hygiene Certifications"
            subtitle="Combine Packages is audited and certified by leading international testing bodies to supply mission-critical food and pharmaceutical packaging."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-blue-100 text-blue-900">
                      {cert.grade}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-blue-800" />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {cert.title}
                  </h3>

                  <div className="text-xs text-slate-500 space-y-1">
                    <div>Auditing Body: <strong className="text-slate-800">{cert.body}</strong></div>
                    <div>Scope: <span className="text-slate-700">{cert.scope}</span></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <button
                    onClick={() => handleDownloadCert(cert.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 hover:text-blue-700 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{certRequested === cert.title ? 'Downloaded record' : 'Download Audit Record'}</span>
                  </button>
                  <span className="text-[10px] font-mono text-slate-400">{cert.issue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Testing Apparatus & Methods */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHeader
            kicker="Analytical Testing"
            title="In-House Laboratory Test Equipment"
            subtitle="Precision calibrated instruments operating under ASTM, ISO, and DIN EN international testing methodologies."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {QUALITY_TESTS.map((test) => (
              <div
                key={test.id}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-blue-900 text-white">
                      {test.standard}
                    </span>
                    <FlaskConical className="w-4 h-4 text-blue-800" />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {test.name}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {test.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-200 text-xs">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Apparatus</span>
                    <span className="text-blue-900 font-semibold">{test.equipment}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600">
                  <strong className="text-slate-900">Significance: </strong>
                  {test.significance}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-Process Quality Roadmap (01 to 06) */}
      <section className="py-20 lg:py-28 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHeader
            kicker="Manufacturing QA System"
            title="Our 6-Stage In-Process Quality Checkpoints"
            subtitle="Traceability from raw resin granule to customer warehouse gate."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProcessSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                    {step.step}
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CoA Request Bottom Action */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-4">
          <h3 className="text-2xl font-black text-slate-900">
            Need a Certificate of Analysis (CoA) or Food Contact Dossier?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Our Quality Assurance and Regulatory Affairs teams provide complete migration testing data, FDA/EU food contact declarations, and batch certificates for your QA audit.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-xs sm:text-sm bg-blue-900 text-white hover:bg-blue-800 transition-colors shadow-sm"
            >
              <span>Contact Quality Assurance Department</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
