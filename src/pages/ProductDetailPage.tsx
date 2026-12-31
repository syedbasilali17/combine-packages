import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Layers, 
  FileText, 
  Download, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Printer, 
  Thermometer, 
  Sparkles, 
  Share2,
  Building2,
  Phone,
  Mail,
  AlertCircle
} from 'lucide-react';
import { PACKAGING_PRODUCTS, COMPANY_INFO } from '../data/mockData';
import { SpecSheetModal } from '../components/common/SpecSheetModal';
import { ProductCard } from '../components/common/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [showSpecModal, setShowSpecModal] = useState(false);
  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  const [quickRfq, setQuickRfq] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    estimatedVolume: '1000 - 5000 kg',
    message: ''
  });

  const product = PACKAGING_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-900">Product Formulation Not Found</h2>
        <p className="text-slate-600 mt-2 text-sm">
          The requested packaging solution could not be located in our catalog.
        </p>
        <Link
          to="/products"
          className="mt-4 px-6 py-2.5 rounded-lg bg-blue-900 text-white text-xs font-bold hover:bg-blue-800"
        >
          Return to Products Catalog
        </Link>
      </div>
    );
  }

  const relatedProducts = PACKAGING_PRODUCTS
    .filter((p) => p.id !== product.id && (p.category === product.category || p.barrierLevel === product.barrierLevel))
    .slice(0, 3);

  const handleQuickRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRfqSubmitted(true);
    setTimeout(() => {
      setRfqSubmitted(false);
      setQuickRfq({
        name: '',
        company: '',
        email: '',
        phone: '',
        estimatedVolume: '1000 - 5000 kg',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Breadcrumb & Navigation Top Bar */}
      <div className="bg-slate-50 border-b border-slate-200 py-3.5 px-4 sm:px-8 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-500 truncate">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-slate-900">Products</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate">{product.name}</span>
          </div>

          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-900 font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Catalog</span>
          </Link>
        </div>
      </div>

      {/* Main Hero Header for Product */}
      <section className="py-12 lg:py-16 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Header Specs */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-extrabold px-3 py-1 rounded bg-blue-800 text-blue-100 uppercase tracking-wider">
                  {product.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded bg-slate-800 text-blue-300 border border-slate-700">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  {product.barrierLevel}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {product.name}
              </h1>

              <p className="text-base text-slate-300 leading-relaxed">
                {product.subtitle}
              </p>

              {/* Quick Specs Pill Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Laminate Substrate</span>
                  <span className="font-mono font-bold text-blue-300 truncate block mt-0.5">{product.structure}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Caliper / Gauge</span>
                  <span className="font-bold text-white block mt-0.5">{product.thicknessRange}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 col-span-2 sm:col-span-1">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Print Capability</span>
                  <span className="font-bold text-white truncate block mt-0.5">Up to 10 Colors</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href="#rfq-section"
                  className="px-6 py-3 rounded-xl font-extrabold text-xs sm:text-sm bg-blue-700 hover:bg-blue-600 text-white transition-colors shadow-sm"
                >
                  Request Technical Quotation
                </a>
                <button
                  onClick={() => setShowSpecModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                >
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>Download Spec Sheet (TDS)</span>
                </button>
              </div>
            </div>

            {/* Right Product Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 bg-slate-900/90 backdrop-blur-md p-3 rounded-lg border border-slate-700">
                  <strong className="text-white">Formulation: </strong>
                  {product.structure}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Detailed Specs Column */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Engineering Overview */}
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-3">
                  Product Overview & Machinability
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.fullDescription}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                  Key Technical Features & Machinability
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Layer Substrate Cross-Section Explorer */}
              <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-900" />
                    <h3 className="text-base font-extrabold text-slate-900">
                      Multi-Layer Substrate Composition
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    {product.layers.length} Composite Layers
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  Click on any layer below to inspect its chemical purpose and barrier functionality:
                </p>

                <div className="space-y-2.5">
                  {product.layers.map((layer) => {
                    const isSelected = activeLayer === layer.layerNumber;
                    return (
                      <div
                        key={layer.layerNumber}
                        onClick={() => setActiveLayer(isSelected ? null : layer.layerNumber)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 border-blue-600 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-lg text-white font-black text-xs flex items-center justify-center shadow-xs"
                              style={{ backgroundColor: layer.color }}
                            >
                              L{layer.layerNumber}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 text-xs sm:text-sm">
                                {layer.material}
                              </div>
                              <div className="text-xs text-slate-500">
                                Layer Function: {layer.purpose}
                              </div>
                            </div>
                          </div>

                          <span className="text-xs font-bold text-blue-900">
                            {isSelected ? 'Selected' : 'Inspect'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Comprehensive Lab Test Metrics Table */}
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                  Physical, Barrier & Thermal Transmission Data
                </h3>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <tbody>
                      <tr className="border-b border-slate-200">
                        <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50 w-1/3">Water Vapor Transmission (WVTR)</td>
                        <td className="py-3 px-4 font-mono font-bold text-slate-900">{product.technicalSpecs.wvtr}</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50">Oxygen Permeability Rate (OTR)</td>
                        <td className="py-3 px-4 font-mono font-bold text-slate-900">{product.technicalSpecs.otr}</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50">Hot Tack & Seal Strength</td>
                        <td className="py-3 px-4 font-bold text-slate-900">{product.technicalSpecs.sealStrength}</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50">Operating Temp Tolerance</td>
                        <td className="py-3 px-4 font-bold text-slate-900">{product.technicalSpecs.temperatureRange}</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50">Finishing Options</td>
                        <td className="py-3 px-4 text-slate-800">{product.technicalSpecs.finishOptions.join(', ')}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50">Regulatory Standards</td>
                        <td className="py-3 px-4 text-slate-800">{product.technicalSpecs.certificationCompliance.join(' • ')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recommended Applications */}
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                  Approved Industrial Applications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.applications.map((app, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right RFQ Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Direct RFQ Box */}
              <div id="rfq-section" className="p-6 rounded-2xl bg-slate-900 text-white shadow-lg space-y-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-400 block">
                    Fast Track Procurement
                  </span>
                  <h4 className="text-lg font-bold text-white">
                    Request Quote for this Product
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Target: <strong className="text-white font-mono">{product.name}</strong>
                  </p>
                </div>

                {rfqSubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-900/80 border border-emerald-700 text-emerald-100 text-xs space-y-2 text-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <p className="font-bold">RFQ Received Successfully</p>
                    <p className="text-[11px]">Our sales engineering desk will send quotation details within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleQuickRfqSubmit} className="space-y-3 text-xs">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={quickRfq.name}
                        onChange={(e) => setQuickRfq({ ...quickRfq, name: e.target.value })}
                        placeholder="e.g. Tariq Mehmood"
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-blue-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Company / Enterprise</label>
                      <input
                        type="text"
                        required
                        value={quickRfq.company}
                        onChange={(e) => setQuickRfq({ ...quickRfq, company: e.target.value })}
                        placeholder="Company Name"
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-blue-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Business Email</label>
                      <input
                        type="email"
                        required
                        value={quickRfq.email}
                        onChange={(e) => setQuickRfq({ ...quickRfq, email: e.target.value })}
                        placeholder="email@company.com"
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-blue-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        value={quickRfq.phone}
                        onChange={(e) => setQuickRfq({ ...quickRfq, phone: e.target.value })}
                        placeholder="+92 300 0000000"
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-blue-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Estimated Annual Volume</label>
                      <select
                        value={quickRfq.estimatedVolume}
                        onChange={(e) => setQuickRfq({ ...quickRfq, estimatedVolume: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-blue-500 text-xs"
                      >
                        <option>Under 1,000 kg (Trial Batch)</option>
                        <option>1,000 - 5,000 kg</option>
                        <option>5,000 - 20,000 kg</option>
                        <option>20,000+ kg (Enterprise Annual Contract)</option>
                        <option>100k - 500k Pre-formed Pouches</option>
                        <option>1 Million+ Pre-formed Pouches</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Custom Notes / Specs</label>
                      <textarea
                        rows={2}
                        value={quickRfq.message}
                        onChange={(e) => setQuickRfq({ ...quickRfq, message: e.target.value })}
                        placeholder="Target pouch dimensions or line speed..."
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-blue-500 text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-extrabold transition-colors shadow-xs"
                    >
                      Submit RFQ Inquiry
                    </button>
                  </form>
                )}

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Direct Sales Desk:</span>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-blue-300 font-bold hover:underline">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Sample Kit Request Promo */}
              <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 text-sm">
                  Request Physical Substrate Swatches
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  We supply sample reels and pre-formed pouch kits for mechanical testing on your factory Form-Fill-Seal machinery.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-bold text-blue-900 hover:underline"
                >
                  <span>Request Factory Sample Kit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Related Products Carousel / Grid */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <h3 className="text-xl font-extrabold text-slate-900 mb-6">
              Alternative & Related Packaging Formulations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technical Spec Sheet Modal */}
      <SpecSheetModal
        product={product}
        isOpen={showSpecModal}
        onClose={() => setShowSpecModal(false)}
      />
    </div>
  );
};
