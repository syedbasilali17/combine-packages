import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  FileText, 
  Download, 
  CheckCircle2, 
  X,
  SlidersHorizontal
} from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { ProductCard } from '../components/common/ProductCard';
import { SpecSheetModal } from '../components/common/SpecSheetModal';
import { PACKAGING_PRODUCTS } from '../data/mockData';
import { PackagingProduct } from '../types';

export const ProductsPage: React.FC = () => {
  const [selectedProductForSpec, setSelectedProductForSpec] = useState<PackagingProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBarrier, setSelectedBarrier] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'printed-films', label: 'Printed Films & Rewinds' },
    { id: 'barrier-laminates', label: 'High-Barrier Foil' },
    { id: 'pouches', label: 'Pre-Formed Pouches' },
    { id: 'sachets', label: 'Sachets & Stick Packs' },
    { id: 'sustainable', label: 'Sustainable Mono-PE' },
    { id: 'industrial', label: 'Heavy-Duty Industrial' },
    { id: 'flexible-packaging', label: 'Thermoforming Vacuum' }
  ];

  const barrierLevels = [
    { id: 'all', label: 'All Barrier Ratings' },
    { id: 'Ultra High Barrier', label: 'Ultra High Barrier (Foil / EVOH)' },
    { id: 'High Barrier', label: 'High Barrier (Met-PET / BOPA)' },
    { id: 'Medium', label: 'Medium Barrier (Met-BOPP)' },
    { id: 'Standard', label: 'Standard Film' }
  ];

  const filteredProducts = useMemo(() => {
    return PACKAGING_PRODUCTS.filter((product) => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.structure.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.applications.some(app => app.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesBarrier = selectedBarrier === 'all' || product.barrierLevel === selectedBarrier;

      return matchesSearch && matchesCategory && matchesBarrier;
    });
  }, [searchQuery, selectedCategory, selectedBarrier]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBarrier('all');
  };

  const hasActiveFilters = searchQuery !== '' || selectedCategory !== 'all' || selectedBarrier !== 'all';

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative py-18 lg:py-24 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=80"
            alt="Flexible packaging manufacturing"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-xs font-bold text-blue-200">
              <span>B2B Industrial Catalog</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Flexible Packaging Products & Formulations
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Explore our comprehensive portfolio of high-barrier multi-layer laminates, rotogravure printed rewind reels, recyclable mono-material structures, and pre-formed pouches engineered for automated high-speed packing lines.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog & Filter Section */}
      <section className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          {/* Controls Bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              
              {/* Search input */}
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by product name, structure (e.g. BOPP, ALU, PET), or application..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-blue-700"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="md:col-span-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-blue-700"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Barrier Filter */}
              <div className="md:col-span-3">
                <select
                  value={selectedBarrier}
                  onChange={(e) => setSelectedBarrier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-blue-700"
                >
                  {barrierLevels.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Active Filters Pill Bar */}
            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-500">
                  Showing <strong className="text-slate-900">{filteredProducts.length}</strong> solutions
                </span>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-blue-900 font-bold hover:underline ml-2"
                  >
                    Reset all filters
                  </button>
                )}
              </div>

              <div className="text-slate-500 font-medium">
                Need custom barrier specs? <Link to="/request-a-quote" className="text-blue-900 font-bold hover:underline">Request Custom Lab Formulation</Link>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenSpecSheet={(p) => setSelectedProductForSpec(p)}
                />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Packaging Products Found</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                No standard packaging formulations match your current search query and barrier filters. Our R&D team can engineer custom formulations.
              </p>
              <button
                onClick={clearFilters}
                className="px-5 py-2.5 rounded-lg text-xs font-bold bg-blue-900 text-white hover:bg-blue-800"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Custom Substrate Formulation Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-blue-900 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800 text-xs font-bold text-blue-200">
                <span>R&D & Substrate Formulation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Don’t see the exact barrier layer structure you need?
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Combine Packages engineers custom multi-layer barrier laminations tailored to your specific oxygen, moisture, fat migration, and machine seal requirements.
              </p>
            </div>

            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm bg-white text-blue-900 hover:bg-blue-50 transition-colors shrink-0 shadow-md"
            >
              <span>Submit Custom RFQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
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
