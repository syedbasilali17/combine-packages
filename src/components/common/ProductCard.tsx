import React from 'react';
import { Link } from 'react-router-dom';
import { PackagingProduct } from '../../types';
import { ShieldCheck, ArrowRight, FileText, Layers } from 'lucide-react';

interface ProductCardProps {
  product: PackagingProduct;
  onOpenSpecSheet?: (product: PackagingProduct) => void;
  onOpenQuote?: (product: PackagingProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenSpecSheet,
  onOpenQuote
}) => {
  const getBarrierBadgeColor = (level: PackagingProduct['barrierLevel']) => {
    switch (level) {
      case 'Ultra High Barrier':
        return 'bg-blue-900 text-white';
      case 'High Barrier':
        return 'bg-slate-900 text-white';
      case 'Medium':
        return 'bg-blue-100 text-blue-900';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-700/40 transition-all duration-300">
      {/* Image container */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-white/95 text-slate-900 shadow-xs backdrop-blur-xs">
            {product.categoryLabel}
          </span>
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1 ${getBarrierBadgeColor(product.barrierLevel)}`}>
            <ShieldCheck className="w-3 h-3" />
            {product.barrierLevel}
          </span>
        </div>

        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {onOpenSpecSheet && (
            <button
              onClick={() => onOpenSpecSheet(product)}
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded bg-slate-900/90 text-white hover:bg-blue-900 backdrop-blur-xs transition-colors"
              title="Quick Technical Data Sheet"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Specs</span>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          {/* Subtitle / Key Spec */}
          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-800 mb-1.5">
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{product.structure}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
            <Link to={`/products/${product.id}`}>
              {product.name}
            </Link>
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Quick Specifications bullets */}
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Thickness</span>
              <span className="font-semibold text-slate-800">{product.thicknessRange}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">WVTR Barrier</span>
              <span className="font-semibold text-slate-800 truncate block">{product.technicalSpecs.wvtr.split('(')[0]}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 hover:text-blue-700 transition-colors py-1.5"
          >
            <span>Technical Specs</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to={`/request-a-quote?product=${encodeURIComponent(product.id)}`}
            className="inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 hover:bg-blue-900 hover:text-white transition-colors"
          >
            Inquire RFQ
          </Link>
        </div>
      </div>
    </div>
  );
};
