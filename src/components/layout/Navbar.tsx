import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  ShieldCheck, 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight, 
  Layers, 
  Factory, 
  Sparkles, 
  Leaf, 
  FileText,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO, PACKAGING_PRODUCTS, INDUSTRIES_SERVED } from '../../data/mockData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);
  const [industriesDropdown, setIndustriesDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdown(false);
    setIndustriesDropdown(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Corporate Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-400">Sundar Plant:</span>
              <span className="text-white font-semibold">{COMPANY_INFO.plantOperations}</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>BRCGS Grade AA & ISO 9001:2015 Certified Facility</span>
            </div>
          </div>

          <div className="flex items-center gap-5 sm:gap-6 text-xs">
            <a 
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-semibold text-white">{COMPANY_INFO.phone}</span>
            </a>
            <a 
              href={`mailto:${COMPANY_INFO.salesEmail}`} 
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>{COMPANY_INFO.salesEmail}</span>
            </a>
            <div className="hidden lg:block border-l border-slate-700 pl-4 text-slate-400">
              Annual Output: <span className="text-white font-bold">{COMPANY_INFO.annualCapacity}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Executive Navigation Bar */}
      <nav 
        className={`w-full bg-white/95 backdrop-blur-md transition-all duration-300 border-b ${
          isScrolled 
            ? 'border-slate-200 shadow-md py-3' 
            : 'border-slate-100 py-4 sm:py-5 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus-visible:outline-blue-700">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-blue-900 text-white flex items-center justify-center font-black text-lg tracking-wider shadow-sm group-hover:bg-blue-800 transition-colors">
              <span className="relative">
                CP
                <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-900 transition-colors uppercase leading-tight font-sans">
                Combine Packages
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold tracking-widest text-slate-500 uppercase">
                Flexible Packaging Manufacturing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                isActive('/') 
                  ? 'text-blue-900 bg-blue-50/80' 
                  : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                isActive('/about') 
                  ? 'text-blue-900 bg-blue-50/80' 
                  : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
              }`}
            >
              About Us
            </Link>

            {/* Products Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setProductsDropdown(true)}
              onMouseLeave={() => setProductsDropdown(false)}
            >
              <Link
                to="/products"
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                  isActive('/products') 
                    ? 'text-blue-900 bg-blue-50/80' 
                    : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                }`}
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${productsDropdown ? 'rotate-180 text-blue-900' : 'text-slate-400'}`} />
              </Link>

              {/* Products Mega Menu */}
              {productsDropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[680px] bg-white rounded-xl shadow-2xl border border-slate-200 p-6 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="col-span-2 pb-3 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                        Manufacturing Solutions Catalog
                      </h4>
                      <p className="text-xs text-slate-500">
                        Multi-layer barrier films, rotogravure reels & pre-formed pouches
                      </p>
                    </div>
                    <Link
                      to="/products"
                      className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>View All Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {PACKAGING_PRODUCTS.slice(0, 6).map((product) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-blue-50/60 transition-colors group/item"
                    >
                      <div className="w-8 h-8 rounded-md bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 group-hover/item:bg-blue-900 group-hover/item:text-white transition-colors">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 group-hover/item:text-blue-900 truncate">
                          {product.name}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono truncate">
                          {product.structure}
                        </div>
                      </div>
                    </Link>
                  ))}

                  <div className="col-span-2 pt-3 border-t border-slate-100 bg-slate-50 -mx-6 -mb-6 p-4 rounded-b-xl flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">
                      Need custom barrier thickness or laminate structure?
                    </span>
                    <Link
                      to="/request-a-quote"
                      className="font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>Custom Lab Formulation</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIndustriesDropdown(true)}
              onMouseLeave={() => setIndustriesDropdown(false)}
            >
              <Link
                to="/industries"
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                  isActive('/industries') 
                    ? 'text-blue-900 bg-blue-50/80' 
                    : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                }`}
              >
                <span>Industries</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${industriesDropdown ? 'rotate-180 text-blue-900' : 'text-slate-400'}`} />
              </Link>

              {industriesDropdown && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[11px] font-extrabold uppercase text-slate-400 border-b border-slate-100">
                    Sectors We Serve
                  </div>
                  {INDUSTRIES_SERVED.map((ind) => (
                    <Link
                      key={ind.id}
                      to={`/industries#${ind.id}`}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition-colors"
                    >
                      <span>{ind.name}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </Link>
                  ))}
                  <div className="pt-2 border-t border-slate-100 px-3">
                    <Link
                      to="/industries"
                      className="text-xs font-bold text-blue-900 hover:underline flex items-center justify-between"
                    >
                      <span>All Industry Formulations</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/sustainability"
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                isActive('/sustainability') 
                  ? 'text-blue-900 bg-blue-50/80' 
                  : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
              }`}
            >
              Sustainability
            </Link>

            <Link
              to="/quality"
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                isActive('/quality') 
                  ? 'text-blue-900 bg-blue-50/80' 
                  : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
              }`}
            >
              Quality
            </Link>

            <Link
              to="/contact"
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                isActive('/contact') 
                  ? 'text-blue-900 bg-blue-50/80' 
                  : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Primary Action Button (Right Zone) */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-extrabold bg-blue-900 text-white hover:bg-blue-800 transition-all duration-200 shadow-sm hover:shadow-md active:scale-98"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/request-a-quote"
              className="px-3.5 py-2 text-xs font-extrabold rounded-lg bg-blue-900 text-white"
            >
              RFQ
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-blue-700"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-6 space-y-4 shadow-xl animate-in slide-in-from-top-4 duration-200">
            <div className="space-y-1">
              <Link
                to="/"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                About Us
              </Link>
              <Link
                to="/products"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                Products & Solutions
              </Link>
              <Link
                to="/industries"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                Industries Served
              </Link>
              <Link
                to="/sustainability"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                Sustainability & Circular Economy
              </Link>
              <Link
                to="/quality"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                Quality & Testing Lab
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-900 hover:bg-slate-50"
              >
                Contact Us
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <Link
                to="/request-a-quote"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-900 text-white font-extrabold text-sm shadow-md"
              >
                <span>Request a Formal B2B Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="text-xs text-slate-500 space-y-1.5 pt-2">
                <div className="flex items-center gap-2 font-medium text-slate-700">
                  <Phone className="w-3.5 h-3.5 text-blue-800" />
                  <span>{COMPANY_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-blue-800" />
                  <span>{COMPANY_INFO.salesEmail}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
