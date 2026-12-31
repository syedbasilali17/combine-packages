import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  Send, 
  Factory, 
  ShieldCheck, 
  Globe, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { COMPANY_INFO } from '../data/mockData';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    department: 'Sales & New Packaging Inquiries',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        department: 'Sales & New Packaging Inquiries',
        subject: '',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative py-18 lg:py-24 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=2000&q=80"
            alt="Combine Packages Corporate Complex"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-xs font-bold text-blue-200">
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>Direct Commercial & Plant Channels</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Contact Combine Packages
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Connect directly with our technical sales engineers, plant operations, or export division. We are ready to assist with custom formulations, volume quotations, and plant visits.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Send a Corporate Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill out the details below and your inquiry will be routed to the respective department head.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-900">Message Delivered Successfully</h4>
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                    Thank you for contacting Combine Packages (Pvt) Limited. Your inquiry reference has been generated and dispatched to the designated team. We will respond within 1 business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Tariq Mehmood"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Company / Organization <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company Name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Business Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="procurement@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Phone / Mobile <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">
                      Routing Department
                    </label>
                    <select
                      value={form.department}
                      onChange={(e) => setForm({ ...form, department: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                    >
                      <option>Sales & New Packaging Inquiries (RFQ)</option>
                      <option>Technical & Laboratory Formulation</option>
                      <option>Export Division & International Shipments</option>
                      <option>Quality Assurance & CoA Audits</option>
                      <option>Vendor Registration & Raw Material Supply</option>
                      <option>Plant Visitation & Corporate Relations</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="e.g. Inquiring about 10-color BOPP rewind reels"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">
                      Detailed Message / Requirements <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Provide details on target substrate, packaging speeds, annual volume estimates, or technical queries..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-blue-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-extrabold text-sm bg-blue-900 hover:bg-blue-800 text-white transition-colors shadow-sm"
                  >
                    Submit Corporate Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Corporate Location Cards Column */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Sundar Plant Card */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-blue-800 text-[10px] font-extrabold uppercase text-blue-200">
                  Primary Manufacturing Campus
                </div>
                <h4 className="text-lg font-bold text-white">
                  Sundar Industrial Estate Plant
                </h4>
                
                <div className="space-y-2.5 text-xs text-slate-300 pt-1">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.plantAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{COMPANY_INFO.plantPhone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Operations: {COMPANY_INFO.plantOperations}</span>
                  </div>
                </div>
              </div>

              {/* Head Office & Sales Desk */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-900 block">
                  Corporate Head Office
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  Lahore Corporate Desk
                </h4>
                
                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-blue-700 shrink-0" />
                    <span className="font-semibold text-slate-900">{COMPANY_INFO.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>{COMPANY_INFO.salesEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{COMPANY_INFO.workingHours}</span>
                  </div>
                </div>
              </div>

              {/* Karachi Office */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  Southern Regional Office
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  Karachi Executive Branch
                </h4>
                
                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.karachiOffice}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>karachi@combinepackages.com</span>
                  </div>
                </div>
              </div>

              {/* Direct RFQ Link */}
              <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-blue-950">Looking for a formal Quotation?</div>
                  <div className="text-[11px] text-blue-800">Use our multi-step RFQ configurator.</div>
                </div>
                <a
                  href="/request-a-quote"
                  className="px-4 py-2 rounded-lg bg-blue-900 text-white font-extrabold text-xs hover:bg-blue-800 transition-colors"
                >
                  Configure
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
