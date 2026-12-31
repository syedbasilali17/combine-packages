import React, { useState } from 'react';
import { PackagingProduct } from '../../types';
import { X, Download, ShieldCheck, Layers, CheckCircle2, ArrowRight, Printer, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SpecSheetModalProps {
  product: PackagingProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote?: (product: PackagingProduct) => void;
}

export const SpecSheetModal: React.FC<SpecSheetModalProps> = ({
  product,
  isOpen,
  onClose,
  onOpenQuote
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen || !product) return null;

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      // Simulate direct download
      const element = document.createElement('a');
      const file = new Blob([
        `COMBINE PACKAGES (PVT) LIMITED - TECHNICAL SPECIFICATION DATA SHEET
Document Ref: TDS-${product.id.toUpperCase()}-2026
Product Name: ${product.name}
Category: ${product.categoryLabel}
Material Structure: ${product.structure}
Barrier Level: ${product.barrierLevel}
Thickness Range: ${product.thicknessRange}
Print Specs: ${product.printOptions}

TECHNICAL TRANSMISSION METRICS:
- Water Vapor Transmission Rate (WVTR): ${product.technicalSpecs.wvtr}
- Oxygen Transmission Rate (OTR): ${product.technicalSpecs.otr}
- Seal Strength: ${product.technicalSpecs.sealStrength}
- Operating Temperature Range: ${product.technicalSpecs.temperatureRange}

LAYER BREAKDOWN:
${product.layers.map(l => `Layer ${l.layerNumber}: ${l.material} -> ${l.purpose}`).join('\n')}

COMPLIANCE & STANDARDS:
${product.technicalSpecs.certificationCompliance.join(', ')}

Issued by: Combine Packages Quality Assurance & R&D Laboratories, Sundar Industrial Estate, Lahore.
Contact: technical@combinepackages.com | +92 42 3589 7700`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `CombinePackages_TDS_${product.id}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 400);

    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-sm">
              CP
            </div>
            <div>
              <div className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                Technical Data Sheet (TDS)
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                {product.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-blue-900 transition-colors shadow-xs"
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Spec Sheet</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Top Summary Box */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-blue-50/50 border border-blue-100">
            <div>
              <span className="text-xs font-semibold text-slate-500 block uppercase">Substrate Structure</span>
              <span className="text-sm font-bold text-slate-900 font-mono">{product.structure}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 block uppercase">Barrier Rating</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-900 text-white mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {product.barrierLevel}
              </span>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 block uppercase">Gauge / Thickness</span>
              <span className="text-sm font-bold text-slate-900">{product.thicknessRange}</span>
            </div>
          </div>

          {/* Layer Cross-Section Visualizer */}
          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-blue-800" />
              <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
                Lamination Substrate Cross-Section
              </h4>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              Micro-engineered composite layers bonded via high-precision solventless and extrusion lamination:
            </p>

            <div className="space-y-2">
              {product.layers.map((layer) => (
                <div
                  key={layer.layerNumber}
                  className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50/40 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center font-bold text-xs text-white shrink-0 shadow-xs"
                    style={{ backgroundColor: layer.color }}
                  >
                    L{layer.layerNumber}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                      {layer.material}
                    </div>
                    <div className="text-xs text-slate-600">
                      Function: {layer.purpose}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specs Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-100 px-4 py-2.5 font-bold text-xs text-slate-700 uppercase tracking-wider">
              Lab Transmission & Mechanical Metrics
            </div>
            <table className="w-full text-left text-xs border-collapse">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-semibold text-slate-600 bg-slate-50 w-1/3">Water Vapor Transmission (WVTR)</td>
                  <td className="py-2.5 px-4 font-mono font-bold text-slate-900">{product.technicalSpecs.wvtr}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-semibold text-slate-600 bg-slate-50">Oxygen Transmission Rate (OTR)</td>
                  <td className="py-2.5 px-4 font-mono font-bold text-slate-900">{product.technicalSpecs.otr}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-semibold text-slate-600 bg-slate-50">Seal Strength (Heat Sealing)</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{product.technicalSpecs.sealStrength}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-semibold text-slate-600 bg-slate-50">Operational Temperature Window</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{product.technicalSpecs.temperatureRange}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-semibold text-slate-600 bg-slate-50">Print & Decorative Finishes</td>
                  <td className="py-2.5 px-4 text-slate-800">{product.technicalSpecs.finishOptions.join(', ')}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-600 bg-slate-50">Regulatory Standards</td>
                  <td className="py-2.5 px-4 text-slate-800">{product.technicalSpecs.certificationCompliance.join(' • ')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Key Applications */}
          <div>
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide mb-2">
              Primary Industrial Applications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.applications.map((app, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-xs text-slate-500 hidden sm:block">
            Need custom substrate validation? Our QA lab can formulate bespoke structures.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <Link
              to={`/products/${product.id}`}
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-200 transition-colors"
            >
              View Full Product Page
            </Link>
            <button
              onClick={() => {
                onClose();
                if (onOpenQuote) {
                  onOpenQuote(product);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-blue-900 text-white hover:bg-blue-800 transition-colors shadow-sm"
            >
              <span>Configure RFQ for this Product</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
