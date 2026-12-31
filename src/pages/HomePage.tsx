import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Factory, 
  Leaf, 
  Award, 
  CheckCircle2, 
  Building2, 
  Phone, 
  Mail, 
  FileText, 
  Play, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { StatsCounter } from '../components/common/StatsCounter';
import { ProductCard } from '../components/common/ProductCard';
import { IndustryCard } from '../components/common/IndustryCard';
import { SpecSheetModal } from '../components/common/SpecSheetModal';
import { 
  COMPANY_INFO, 
  PACKAGING_PRODUCTS, 
  INDUSTRIES_SERVED, 
  PLANT_CAPABILITIES, 
  QUALITY_TESTS, 
  TESTIMONIALS,
  SUSTAINABILITY_PILLARS 
} from '../data/mockData';
import { PackagingProduct } from '../types';

export const HomePage: React.FC = () => {
  const [selectedProductForSpec, setSelectedProductForSpec] = useState<PackagingProduct | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: 'Food & Beverage',
    requirement: '',
    message: ''
  });

  const categories = [
    { id: 'all', label: 'All Solutions' },
    { id: 'printed-films', label: 'Printed Films' },
    { id: 'barrier-laminates', label: 'High-Barrier Foil' },
    { id: 'pouches', label: 'Stand-Up Pouches' },
    { id: 'sustainable', label: 'Sustainable Mono-PE' },
    { id: 'industrial', label: 'Heavy-Duty Industrial' }
  ];

  const filteredProducts = activeCategoryFilter === 'all'
    ? PACKAGING_PRODUCTS.slice(0, 6)
    : PACKAGING_PRODUCTS.filter(p => p.category === activeCategoryFilter);

  const stats = [
    { value: 20, suffix: '+', label: 'Years Experience', sublabel: 'Established 2004' },
    { value: 45000, prefix: '', suffix: ' MT', label: 'Annual Output', sublabel: 'High-speed capacity' },
    { value: 10, suffix: '+', label: 'Industries Served', sublabel: 'Food, Pharma, FMCG' },
    { value: 150, suffix: '+', label: 'Enterprise Clients', sublabel: 'Across 14 countries' }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        industry: 'Food & Beverage',
        requirement: '',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] lg:min-h-[720px] bg-slate-950 text-white flex items-center overflow-hidden">
        {/* Background Industrial Photography with High Contrast Dark Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=85"
            alt="Flexible Packaging Rotogravure Manufacturing Plant"
            className="w-full h-full object-cover object-center opacity-35 scale-105 transform animate-in fade-in duration-1000"
          />
          {/* Multi-tier gradient overlay for readability and corporate contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-3xl space-y-6">
            
            {/* Corporate Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-blue-700/50 backdrop-blur-md text-xs font-bold text-blue-200">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              <span className="uppercase tracking-wider">Industrial Flexible Packaging Manufacturer</span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="hidden sm:inline text-blue-100">Sundar Industrial Estate</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12] font-sans">
              Innovative Packaging Solutions for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">Changing World</span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed font-normal max-w-2xl">
              We manufacture high-performance flexible packaging, multi-layer high-barrier laminates, 10-color rotogravure printed rolls, and customized pouches engineered to protect shelf life and elevate global brands.
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-extrabold text-sm sm:text-base bg-blue-700 hover:bg-blue-600 text-white shadow-lg shadow-blue-950/50 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/request-a-quote"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm sm:text-base bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 backdrop-blur-xs transition-all duration-200 hover:border-slate-500"
              >
                <span>Request a Quote</span>
              </Link>
            </div>

            {/* Quick Trust Credentials */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300 font-semibold">BRCGS Packaging & ISO 9001:2015</span>
              </div>
              <div className="flex items-center gap-2">
                <Factory className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300 font-semibold">45,000+ MT Annual Capacity</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300 font-semibold">100% Recyclable Mono-PE Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION SECTION */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-blue-200 bg-blue-50 text-blue-900">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-700"></span>
                <span>Corporate Overview</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Packaging That Performs. <br className="hidden sm:inline" />
                <span className="text-blue-900">Brands That Stand Out.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Combine Packages is an established B2B flexible packaging manufacturing corporation supplying multi-layer barrier substrates and printed reels to multinational and regional industry leaders.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                Operating advanced European rotogravure printing, solventless lamination, blown film co-extrusion, and automated pouch conversion machinery at Sundar Industrial Estate, we engineer solutions that optimize shelf-life, machine packing speeds, and consumer safety.
              </p>

              {/* 4 Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-xs mb-2">
                    01
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Advanced Converting</h4>
                  <p className="text-xs text-slate-600 mt-1">10-Color rotogravure ELS presses & high-speed solventless laminators.</p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-xs mb-2">
                    02
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Hygiene & Cleanroom</h4>
                  <p className="text-xs text-slate-600 mt-1">BRCGS Packaging & FSSC 22000 compliant positive pressure bays.</p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-xs mb-2">
                    03
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Testing Lab Precision</h4>
                  <p className="text-xs text-slate-600 mt-1">MOCON WVTR/OTR and Gas Chromatography residual solvent verification.</p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-xs mb-2">
                    04
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Circular Sustainability</h4>
                  <p className="text-xs text-slate-600 mt-1">Recycle-ready mono-material All-PE and All-PP structures.</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-900 hover:text-blue-700 transition-colors"
                >
                  <span>Learn About Our Plant & Legacy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80"
                  alt="Combine Packages Manufacturing Infrastructure"
                  className="w-full h-[460px] object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Production Milestone Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800 text-white shadow-xl flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-400 block">
                      Production Infrastructure
                    </span>
                    <span className="text-base font-bold text-white">
                      150,000 Sq. Ft. Manufacturing Campus
                    </span>
                    <span className="text-xs text-slate-300 block">
                      Sundar Industrial Estate, Lahore
                    </span>
                  </div>
                  <Link
                    to="/quality"
                    className="p-2.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-white transition-colors shrink-0"
                    title="View Quality Lab"
                  >
                    <ShieldCheck className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. KEY STATISTICS SECTION */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-8 text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Manufacturing Scale & Reliability
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
              Engineered for Enterprise Volume & Rigorous Supply Chain Standards
            </h3>
          </div>
          <StatsCounter stats={stats} variant="corporate" />
        </div>
      </section>

      {/* 4. PRODUCTS SECTION (B2B Showcase) */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Product Capabilities"
            title="Our Packaging Solutions"
            subtitle="Engineered multi-layer flexible substrates, barrier films, printed rewind rolls, and pre-formed pouches tailored for demanding FMCG and industrial filling lines."
          />

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeCategoryFilter === cat.id
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenSpecSheet={(p) => setSelectedProductForSpec(p)}
              />
            ))}
          </div>

          {/* Bottom Action */}
          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-extrabold bg-slate-900 text-white hover:bg-blue-900 transition-colors shadow-sm"
            >
              <span>View Full 8-Category Product Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Target Sectors"
            title="Solutions Across Industries"
            subtitle="Specialized barrier laminations and polymer chemistries custom-tailored to protect product freshness, chemical stability, and regulatory compliance across diverse market sectors."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {INDUSTRIES_SERVED.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">
                Operating in a specialized or regulated industry?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Our application engineers formulate custom high-barrier composites with specific WVTR/OTR profiles for unique chemical and shelf-life demands.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-blue-900 text-white hover:bg-blue-800 transition-colors shrink-0 shadow-xs"
            >
              <span>Consult Application Engineers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 6. MANUFACTURING EXCELLENCE */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Plant Infrastructure"
            title="Built on Technology. Driven by Precision."
            subtitle="A vertically integrated production campus featuring world-class European extrusion, rotogravure printing, solventless lamination, and automated pouch conversion."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PLANT_CAPABILITIES.map((cap) => (
              <div 
                key={cap.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 w-full overflow-hidden bg-slate-900 relative">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      className="w-full h-full object-cover object-center opacity-85 hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-xs text-white text-[11px] font-mono font-bold px-2.5 py-1 rounded">
                      {cap.metrics.split('|')[0]}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-900">
                      {cap.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cap.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                        Equipment Highlights
                      </span>
                      {cap.equipment.slice(0, 2).map((eq, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span className="truncate">{eq}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <div className="text-[11px] font-mono text-slate-500 bg-slate-50 p-2 rounded border border-slate-100">
                    Standard: {cap.standards[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. QUALITY SECTION */}
      <section className="py-20 lg:py-28 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Testing Laboratory"
            title="Quality Without Compromise"
            subtitle="From raw polymer inspection to final pouch burst testing, our in-house Quality Assurance Laboratory enforces rigorous international testing protocols."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {QUALITY_TESTS.map((test) => (
              <div
                key={test.id}
                className="p-6 rounded-xl bg-slate-800/80 border border-slate-700/80 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-blue-900 text-blue-200">
                      {test.standard}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {test.name}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {test.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-700 text-xs">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Lab Apparatus</span>
                    <span className="text-blue-300 font-semibold">{test.equipment}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700/60 text-xs text-slate-400">
                  <span className="font-semibold text-slate-300">Impact: </span>
                  {test.significance}
                </div>
              </div>
            ))}
          </div>

          {/* Quality Certifications Row */}
          <div className="mt-12 p-6 rounded-2xl bg-slate-800/60 border border-slate-700 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-blue-400 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  Accredited Testing & Food Contact Compliance
                </h4>
                <p className="text-xs text-slate-400">
                  BRCGS Issue 6 (Grade AA) • ISO 9001:2015 • FSSC 22000 • Halal Food Packaging
                </p>
              </div>
            </div>
            <Link
              to="/quality"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-600 text-white transition-colors"
            >
              <span>Explore Lab Protocols</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* 8. SUSTAINABILITY SECTION */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Circular Economy"
            title="Packaging for a More Sustainable Future"
            subtitle="Pioneering recycle-ready mono-material All-PE and All-PP barrier laminates, solvent recovery, and lightweight downgauging to minimize environmental footprint."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between"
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

                <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-emerald-800">
                  Circular Economy Compliant
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/sustainability"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
            >
              <span>Explore Our Sustainable Packaging Roadmap & Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 9. WHY CHOOSE COMBINE PACKAGES? */}
      <section className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Enterprise Advantage"
            title="Why Combine Packages?"
            subtitle="The strategic flexible packaging partner trusted by leading FMCG brands and industrial producers across the region."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-700/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-xs">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Advanced Converting Machinery</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                European Electronic Line Shaft (ELS) 10-color printing, automated solventless laminators, and high-speed multi-lane pouch conversion.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-700/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-xs">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Consistent Food & Pharma Quality</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                BRCGS Grade AA facility with Gas Chromatography solvent testing ensuring zero migration and flawless barrier hermeticity.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-700/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-xs">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Tailored Barrier Engineering</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Custom substrate engineering combining BOPP, PET, ALU, BOPA Nylon, EVOH, and Metallocene PE for bespoke shelf-life requirements.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-700/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-xs">
                <Factory className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Reliable Supply & Scale</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                45,000+ metric ton annual capacity with continuous 24/7 plant operations and redundant production lines guaranteeing on-time dispatch.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-700/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-xs">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">In-House Pre-Press & Cylinders</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct laser electronic cylinder engraving and GMG color management reducing artwork-to-production lead times by 65%.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-700/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-xs">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Sustainable Solutions Ready</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Ready-to-run 100% recyclable mono-material PE/PP structures helping corporate brands meet urgent ESG and EPR packaging directives.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS / CLIENT TRUST */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Client Endorsements"
            title="Trusted by Businesses Across Industries"
            subtitle="See how our packaging engineering and reliable high-volume manufacturing empower FMCG, pharmaceutical, and industrial brand leaders."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-lg">★</span>
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200 mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      {testimonial.author}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {testimonial.title}
                    </p>
                    <p className="text-xs font-semibold text-blue-900">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Industry Logos Strip */}
          <div className="mt-14 pt-10 border-t border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center block mb-6">
              Supplying Packaging to Leading Enterprises in Pakistan & International Markets
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
              {['FMCG Foods', 'Beverages & Dairy', 'Pharmaceuticals', 'Crop Agrochemicals', 'Home Care Brands', 'Industrial Polymers'].map((sec, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs font-bold text-slate-600">
                  {sec}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 11. CORPORATE CTA BANNER */}
      <section className="py-16 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-300">
              Partner With Us
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Let’s Build Better Packaging Together.
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Looking for reliable, high-performance packaging solutions for your business? Talk to our technical sales team today for samples, technical consultations, or volume price quotations.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0 flex-wrap">
            <Link
              to="/request-a-quote"
              className="px-6 py-3.5 rounded-xl font-extrabold text-sm bg-white text-blue-900 hover:bg-blue-50 transition-colors shadow-md"
            >
              Request a Quote
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl font-extrabold text-sm bg-blue-950/60 hover:bg-blue-950 text-white border border-blue-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* 12. CONTACT INQUIRY SECTION */}
      <section className="py-20 lg:py-28 bg-white" id="inquiry">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionHeader
            kicker="Direct Procurement Desk"
            title="Let’s Talk About Your Packaging Needs"
            subtitle="Submit your product specifications, target timeline, or custom barrier requirements to receive a fast technical assessment from our sales engineers."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
              {contactSubmitted ? (
                <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-extrabold text-emerald-900">Inquiry Received Successfully</h3>
                  <p className="text-xs sm:text-sm text-emerald-800">
                    Thank you for reaching out to Combine Packages. Our B2B technical sales team will review your specifications and get in touch within 1 business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Tariq Mehmood"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.company}
                        onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                        placeholder="e.g. National Foods Corp"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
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
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="procurement@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+92 300 1234567"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Target Industry
                      </label>
                      <select
                        value={contactForm.industry}
                        onChange={(e) => setContactForm({ ...contactForm, industry: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
                      >
                        <option>Food & Beverages</option>
                        <option>Snacks & Confectionery</option>
                        <option>Pharmaceuticals & Healthcare</option>
                        <option>Personal Care & Cosmetics</option>
                        <option>Home Care & Detergents</option>
                        <option>Agriculture & Agrochemicals</option>
                        <option>Industrial & Bulk Packaging</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Packaging Format
                      </label>
                      <input
                        type="text"
                        value={contactForm.requirement}
                        onChange={(e) => setContactForm({ ...contactForm, requirement: e.target.value })}
                        placeholder="e.g. Printed Reel or Stand-Up Pouch"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">
                      Technical Requirement / Project Details
                    </label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Specify material structure, dimensions, barrier requirements (WVTR/OTR), annual volumes, or filling machinery..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-blue-700"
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

            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
                <h3 className="text-base font-extrabold uppercase tracking-wider text-blue-300">
                  Headquarters & Plant Details
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Manufacturing Complex:</span>
                      <span className="text-slate-300">{COMPANY_INFO.plantAddress}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Plant Direct PBX:</span>
                      <span className="text-slate-300">{COMPANY_INFO.plantPhone}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">RFQ Email:</span>
                      <span className="text-slate-300">{COMPANY_INFO.salesEmail}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                  Business Hours: {COMPANY_INFO.workingHours}
                </div>
              </div>

              {/* Karachi Office Box */}
              <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-900 block">
                  Karachi Regional Office
                </span>
                <p className="font-bold text-slate-900 text-sm">
                  Executive Corporate Office
                </p>
                <p className="text-slate-600">
                  {COMPANY_INFO.karachiOffice}
                </p>
              </div>

              {/* RFQ Direct Portal Link */}
              <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/70 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-blue-950 block">Need Instant Spec Formulation?</span>
                  <span className="text-[11px] text-blue-800">Use our multi-step B2B quote configurator.</span>
                </div>
                <Link
                  to="/request-a-quote"
                  className="px-3.5 py-2 rounded-lg text-xs font-extrabold bg-blue-900 text-white hover:bg-blue-800 transition-colors"
                >
                  Configure
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Technical Spec Sheet Modal */}
      <SpecSheetModal
        product={selectedProductForSpec}
        isOpen={!!selectedProductForSpec}
        onClose={() => setSelectedProductForSpec(null)}
      />
    </div>
  );
};
