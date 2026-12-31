import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  FileText, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  UploadCloud, 
  Building2, 
  Mail, 
  Phone, 
  Download,
  Printer,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { PACKAGING_PRODUCTS, INDUSTRIES_SERVED, COMPANY_INFO } from '../data/mockData';

export const QuoteRequestPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product');
  const prefilledIndustry = searchParams.get('industry');

  const [step, setStep] = useState<number>(1);
  const [rfqTicketNumber, setRfqTicketNumber] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Form State
  const [formData, setFormData] = useState({
    format: 'Printed Rewind Reels for FFS',
    industry: prefilledIndustry || 'Food & Beverages',
    substratePreference: 'High-Barrier Foil (PET / ALU / PE)',
    barrierRequirement: 'Ultra High Barrier (Moisture & Oxygen)',
    printColors: '8 Colors + Spot Matt Varnish',
    widthMm: '420',
    heightOrRepeatMm: '260',
    thicknessMicrons: '75',
    annualVolume: '5,000 - 20,000 kg',
    expectedDelivery: 'Within 30 Days',
    specialFeatures: ['Zipper / Resealable', 'Laser Tear Score'],
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'Pakistan',
    city: 'Lahore',
    notes: '',
    fileName: ''
  });

  useEffect(() => {
    if (prefilledProduct) {
      const match = PACKAGING_PRODUCTS.find(p => p.id === prefilledProduct);
      if (match) {
        setFormData(prev => ({
          ...prev,
          format: match.categoryLabel,
          substratePreference: match.structure,
          barrierRequirement: match.barrierLevel,
          notes: `Inquiring specifically regarding product formulation: ${match.name}`
        }));
      }
    }
  }, [prefilledProduct]);

  const packagingFormats = [
    'Printed Rewind Reels for Automated FFS',
    'Stand-Up Doypack Pouches (with Zipper)',
    'Spouted Pouches for Liquids',
    '3-Side & 4-Side Seal Sachets',
    'Multi-Lane Stick Packs',
    'Heavy-Duty Industrial FFS Tubular Film',
    'Thermoforming Deep-Draw Vacuum Web',
    'Sustainable Recyclable Mono-PE Pouch'
  ];

  const substrateOptions = [
    'High-Barrier Foil (PET / ALU / PE)',
    'Metallized Barrier (BOPP / Met-BOPP / PE)',
    'Nylon Puncture Resistant (PET / BOPA / PE)',
    'Transparent High Barrier (PET / EVOH / PE)',
    '100% Recyclable Mono-Material (MDO-PE / PE)',
    'Glazed Paper / Foil / PE Composite',
    'Heavy Duty Co-Ex Polyethylene (3 & 5 Layer)'
  ];

  const toggleFeature = (feature: string) => {
    if (formData.specialFeatures.includes(feature)) {
      setFormData({
        ...formData,
        specialFeatures: formData.specialFeatures.filter(f => f !== feature)
      });
    } else {
      setFormData({
        ...formData,
        specialFeatures: [...formData.specialFeatures, feature]
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        fileName: e.target.files[0].name
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedTicket = `RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setRfqTicketNumber(generatedTicket);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadRfqSummary = () => {
    const text = `COMBINE PACKAGES (PVT) LIMITED - OFFICIAL RFQ SPECIFICATION TICKET
Ticket Reference: ${rfqTicketNumber}
Date Generated: ${new Date().toLocaleDateString()}
Status: IN REVIEW BY B2B TECHNICAL SALES

CLIENT DETAILS:
Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}
Location: ${formData.city}, ${formData.country}

PACKAGING SPECIFICATIONS:
- Format: ${formData.format}
- Target Industry: ${formData.industry}
- Material Substrate: ${formData.substratePreference}
- Barrier Level: ${formData.barrierRequirement}
- Dimensions: Width ${formData.widthMm}mm x Repeat/Height ${formData.heightOrRepeatMm}mm
- Target Caliper: ~${formData.thicknessMicrons} µm
- Printing: ${formData.printColors}
- Selected Features: ${formData.specialFeatures.join(', ') || 'Standard'}
- Estimated Annual Volume: ${formData.annualVolume}
- Target Timeline: ${formData.expectedDelivery}
- Additional Notes: ${formData.notes || 'None'}
- Attached Artwork/Dieline: ${formData.fileName || 'Pending upload'}

Manufacturing Facility: Combine Packages (Pvt) Ltd, Sundar Industrial Estate, Lahore.
Direct RFQ Desk: rfq@combinepackages.com | +92 42 3589 7700`;

    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `CombinePackages_${rfqTicketNumber}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Hero Header */}
      <section className="py-12 lg:py-16 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800 text-blue-200 text-xs font-bold">
              <FileText className="w-3.5 h-3.5" />
              <span>B2B Procurement Portal</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Request for Quotation (RFQ)
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Configure your packaging format, material structure, barrier properties, and volume estimates. Our technical sales engineers review all submissions and provide tailored pricing within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16 w-full">
        
        {isSubmitted ? (
          /* Confirmation State */
          <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xl space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Official Reference Generated
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 font-mono">
                {rfqTicketNumber}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto">
                Your technical packaging specification has been received by our commercial estimating desk.
              </p>
            </div>

            {/* Quick Specs Summary Box */}
            <div className="text-left bg-slate-50 p-6 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div><span className="text-slate-400 font-semibold">Format:</span> <strong className="text-slate-900">{formData.format}</strong></div>
                <div><span className="text-slate-400 font-semibold">Substrate:</span> <strong className="text-slate-900">{formData.substratePreference}</strong></div>
                <div><span className="text-slate-400 font-semibold">Dimensions:</span> <strong className="text-slate-900">{formData.widthMm} x {formData.heightOrRepeatMm} mm</strong></div>
                <div><span className="text-slate-400 font-semibold">Annual Volume:</span> <strong className="text-slate-900">{formData.annualVolume}</strong></div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={downloadRfqSummary}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-blue-900 text-white text-xs font-bold transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Download RFQ Summary (.txt)</span>
              </button>
              <Link
                to="/"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
              >
                Return to Home
              </Link>
            </div>

            <p className="text-[11px] text-slate-400">
              For immediate assistance regarding this RFQ, call our sales desk at {COMPANY_INFO.phone} referencing ticket <strong>{rfqTicketNumber}</strong>.
            </p>
          </div>
        ) : (
          /* Multi-Step RFQ Configurator */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Form Area */}
            <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm space-y-8">
              
              {/* Step Navigation Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${step >= 1 ? 'bg-blue-900 text-white' : 'bg-slate-200 text-slate-600'}`}>1</span>
                  <span className={`font-bold ${step === 1 ? 'text-blue-900' : 'text-slate-500'}`}>Format & Material</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${step >= 2 ? 'bg-blue-900 text-white' : 'bg-slate-200 text-slate-600'}`}>2</span>
                  <span className={`font-bold ${step === 2 ? 'text-blue-900' : 'text-slate-500'}`}>Print & Specs</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${step >= 3 ? 'bg-blue-900 text-white' : 'bg-slate-200 text-slate-600'}`}>3</span>
                  <span className={`font-bold ${step === 3 ? 'text-blue-900' : 'text-slate-500'}`}>Company Info</span>
                </div>
              </div>

              {/* STEP 1: Format & Material */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Step 1: Packaging Format & Substrate Structure
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select your target packaging style and preferred laminate composition.
                    </p>
                  </div>

                  {/* Format Grid */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Select Packaging Format <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {packagingFormats.map((fmt, i) => (
                        <div
                          key={i}
                          onClick={() => setFormData({ ...formData, format: fmt })}
                          className={`p-3.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                            formData.format === fmt
                              ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {fmt}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Industry Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Target Industry
                      </label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:outline-blue-700"
                      >
                        {INDUSTRIES_SERVED.map(ind => (
                          <option key={ind.id} value={ind.name}>{ind.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Barrier Performance Level
                      </label>
                      <select
                        value={formData.barrierRequirement}
                        onChange={(e) => setFormData({ ...formData, barrierRequirement: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:outline-blue-700"
                      >
                        <option>Ultra High Barrier (Foil / EVOH Core)</option>
                        <option>High Barrier (Met-PET / BOPA Nylon)</option>
                        <option>Medium Barrier (Met-BOPP)</option>
                        <option>Standard Moisture Barrier</option>
                      </select>
                    </div>
                  </div>

                  {/* Substrate Options */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Substrate Laminate Chemistry
                    </label>
                    <select
                      value={formData.substratePreference}
                      onChange={(e) => setFormData({ ...formData, substratePreference: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:outline-blue-700"
                    >
                      {substrateOptions.map((sub, i) => (
                        <option key={i} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold transition-colors shadow-xs"
                    >
                      <span>Proceed to Dimensions & Print</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Dimensions & Print */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Step 2: Dimensions, Printing & Converting Features
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Specify width tolerances, cylinder repeat lengths, and decorative finishes.
                    </p>
                  </div>

                  {/* Dimensions Input */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Width (mm) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.widthMm}
                        onChange={(e) => setFormData({ ...formData, widthMm: e.target.value })}
                        placeholder="e.g. 420"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Repeat / Height (mm) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.heightOrRepeatMm}
                        onChange={(e) => setFormData({ ...formData, heightOrRepeatMm: e.target.value })}
                        placeholder="e.g. 260"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Target Caliper (Microns)
                      </label>
                      <input
                        type="text"
                        value={formData.thicknessMicrons}
                        onChange={(e) => setFormData({ ...formData, thicknessMicrons: e.target.value })}
                        placeholder="e.g. 75 µm"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  {/* Print & Colors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Rotogravure Print Configuration
                      </label>
                      <select
                        value={formData.printColors}
                        onChange={(e) => setFormData({ ...formData, printColors: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:outline-blue-700"
                      >
                        <option>Up to 10 Colors Rotogravure with Spot Matt Varnish</option>
                        <option>8 Colors High-Definition Print</option>
                        <option>6 Colors Standard Print</option>
                        <option>4 Color Process (CMYK)</option>
                        <option>Unprinted / Clear Laminate Film</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Estimated Order Volume
                      </label>
                      <select
                        value={formData.annualVolume}
                        onChange={(e) => setFormData({ ...formData, annualVolume: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:outline-blue-700"
                      >
                        <option>Under 1,000 kg (Sample / Trial Batch)</option>
                        <option>1,000 - 5,000 kg</option>
                        <option>5,000 - 20,000 kg</option>
                        <option>20,000+ kg (Annual Supply Contract)</option>
                        <option>100k - 500k Pre-formed Pouches</option>
                        <option>1 Million+ Pre-formed Pouches</option>
                      </select>
                    </div>
                  </div>

                  {/* Value Add Features */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Optional Converting & Value-Add Features
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        'Zipper / Resealable',
                        'Laser Tear Score',
                        'Dispensing Spout (8-22mm)',
                        'Euro-Slot / Sombrero Punch',
                        'Degassing Valve (Coffee)',
                        'Anti-Static Coating',
                        'Anti-Fog Internal Layer',
                        'UV Solar Stabilizer',
                        'Registered Matt/Gloss'
                      ].map((feat, i) => {
                        const isChecked = formData.specialFeatures.includes(feat);
                        return (
                          <div
                            key={i}
                            onClick={() => toggleFeature(feat)}
                            className={`p-2.5 rounded-lg border text-xs cursor-pointer flex items-center gap-2 ${
                              isChecked
                                ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] ${isChecked ? 'bg-blue-900 text-white border-blue-900' : 'border-slate-300 bg-white'}`}>
                              {isChecked && '✓'}
                            </span>
                            <span className="truncate">{feat}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold transition-colors shadow-xs"
                    >
                      <span>Proceed to Company Information</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Company Info & Submission */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Step 3: Enterprise Contact & RFQ Submission
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Provide your procurement contact details for prompt quotation dispatch.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Authorized Representative <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Tariq Mehmood"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Company / Brand Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company Name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Corporate Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="procurement@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Country / Location
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        placeholder="e.g. Pakistan, UAE, UK"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Target Timeline
                      </label>
                      <select
                        value={formData.expectedDelivery}
                        onChange={(e) => setFormData({ ...formData, expectedDelivery: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:outline-blue-700"
                      >
                        <option>Immediate / Urgent Requirement (&lt; 2 Weeks)</option>
                        <option>Standard Dispatch (Within 30 Days)</option>
                        <option>Future Tender / Annual Contract (60+ Days)</option>
                      </select>
                    </div>
                  </div>

                  {/* Artwork / Spec Sheet Upload */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Upload Packaging Artwork or Specification Sheet (Optional)
                    </label>
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-blue-700 transition-colors">
                      <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-1" />
                      <span className="text-xs text-slate-600 block">
                        {formData.fileName ? (
                          <strong className="text-blue-900">{formData.fileName}</strong>
                        ) : (
                          'Drag & drop PDF dielines, Adobe Illustrator AI files, or packaging specifications'
                        )}
                      </span>
                      <input
                        type="file"
                        id="spec-upload"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <label
                        htmlFor="spec-upload"
                        className="mt-2 inline-block px-3 py-1 rounded bg-slate-100 text-[11px] font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
                      >
                        Select File
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Additional Technical Notes / Custom Filling Line Information
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Specify filling machinery type, nitrogen flush requirements, or specific coefficient of friction..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-blue-700"
                    />
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-sm"
                    >
                      <span>Submit Official RFQ Specification</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

            </div>

            {/* Right Live RFQ Preview Column */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                    Live RFQ Summary
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Step {step} of 3</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Selected Format</span>
                    <span className="font-bold text-slate-900">{formData.format}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Substrate Structure</span>
                    <span className="font-mono font-bold text-blue-900 truncate block">{formData.substratePreference}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Barrier Level</span>
                    <span className="font-semibold text-slate-800">{formData.barrierRequirement}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Width</span>
                      <span className="font-bold text-slate-900">{formData.widthMm} mm</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Repeat/Height</span>
                      <span className="font-bold text-slate-900">{formData.heightOrRepeatMm} mm</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Volume</span>
                    <span className="font-bold text-slate-900">{formData.annualVolume}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  Combine Packages guarantees strict non-disclosure (NDA) for all customer proprietary artwork and formulations.
                </div>
              </div>

              {/* Direct Help Card */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 text-xs">
                <div className="flex items-center gap-2 text-blue-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Technical Assistance Desk</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Need help specifying the exact polymer layer microns or WVTR/OTR ratings for your machine?
                </p>
                <div className="pt-1">
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="font-bold text-white hover:underline block"
                  >
                    Direct PBX: {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
