import React, { useState } from 'react';
import { 
  MapPin, 
  CheckCircle2, 
  ShoppingCart, 
  Eye, 
  Heart, 
  ShieldCheck, 
  Leaf, 
  Star,
  Layers,
  Zap,
  Check
} from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onViewDetails,
  onBuyNow,
  layout = 'grid'
}) => {
  const { addToCart, toggleSaveProduct, isProductSaved } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const isSaved = isProductSaved(product.id);

  // Grade color badges
  const getGradeBadge = (grade: string) => {
    if (grade.includes('Grade A')) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-forest-100 text-forest-800 border border-forest-300">
          <ShieldCheck className="w-3 h-3 text-forest-600" /> Grade A (Export)
        </span>
      );
    } else if (grade.includes('Grade B')) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-300">
          Grade B (Retail)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
        Grade C (Processing)
      </span>
    );
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.minOrderQty || 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.minOrderQty || 1);
    onBuyNow?.(product);
  };

  if (layout === 'list') {
    return (
      <div 
        onClick={() => onViewDetails(product)}
        className="group bg-white rounded-2xl border border-slate-200/80 hover:border-forest-400 p-4 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col md:flex-row gap-5 cursor-pointer relative overflow-hidden"
      >
        {/* Image */}
        <div className="relative w-full md:w-56 h-48 md:h-auto rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
          <img 
            src={product.images[0]} 
            alt={product.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          {product.isOrganic && (
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-600/95 text-white backdrop-blur-sm shadow-sm">
              <Leaf className="w-3 h-3" /> Organic
            </span>
          )}
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveProduct(product.id);
            }}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-600 hover:text-red-500 transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest-700 bg-forest-50 px-2 py-0.5 rounded">
                {product.category}
              </span>
              {getGradeBadge(product.grade)}
              <div className="flex items-center gap-1 text-xs text-amber-600 ml-auto font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400">({product.reviewCount})</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 group-hover:text-forest-700 transition-colors line-clamp-1">
              {product.title}
            </h3>

            <p className="text-sm text-slate-500 line-clamp-2 mt-1 mb-3">
              {product.description}
            </p>

            {/* Farmer info */}
            <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
              <img 
                src={product.farmerAvatar} 
                alt={product.farmerName} 
                className="w-5 h-5 rounded-full object-cover" 
              />
              <span className="font-medium text-slate-800">{product.farmerName}</span>
              {product.verifiedFarmer && (
                <span className="inline-flex items-center gap-0.5 text-forest-600 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              )}
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1 text-slate-500">
                <MapPin className="w-3 h-3 text-slate-400" /> {product.location}
              </span>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-forest-900 font-display">
                  ₦{product.price}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  / {product.unit}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                <span>Stock: <strong className="text-slate-700">{product.availableQty} {product.unit}s</strong></span>
                <span>•</span>
                <span>MOQ: <strong className="text-slate-700">{product.minOrderQty} {product.unit}s</strong></span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDetails(product);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:scale-95 rounded-xl transition-all"
              >
                <Eye className="w-3.5 h-3.5" /> Details
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl shadow-sm active:scale-95 transition-all ${
                  justAdded
                    ? 'bg-emerald-600 text-white'
                    : 'text-white bg-forest-700 hover:bg-forest-800 hover:shadow'
                }`}
              >
                {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                <span>{justAdded ? 'Added' : 'Add to Cart'}</span>
              </button>
              {onBuyNow && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-900 bg-harvest-500 hover:bg-harvest-400 active:scale-95 rounded-xl shadow-sm hover:shadow transition-all"
                >
                  <Zap className="w-3.5 h-3.5" /> Buy Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid layout (Default)
  return (
    <div 
      onClick={() => onViewDetails(product)}
      className="group bg-white rounded-2xl border border-slate-200/80 hover:border-forest-400 shadow-sm hover:shadow-lifted transition-all duration-300 flex flex-col cursor-pointer overflow-hidden relative"
    >
      {/* Product Image */}
      <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        
        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          <div className="flex flex-col gap-1 items-start">
            {product.isOrganic && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-700/90 text-white backdrop-blur-md shadow-sm">
                <Leaf className="w-3 h-3 text-emerald-200" /> Organic
              </span>
            )}
            {product.bulkDiscounts && product.bulkDiscounts.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/95 text-white backdrop-blur-md shadow-sm">
                <Layers className="w-2.5 h-2.5" /> Bulk Tier
              </span>
            )}
          </div>

          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveProduct(product.id);
            }}
            className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-600 hover:text-red-500 transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>

        {/* Category & Grade pill overlay on bottom edge */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px]">
          <span className="bg-slate-900/80 text-white font-medium px-2 py-0.5 rounded backdrop-blur-sm">
            {product.category}
          </span>
          <div className="flex items-center gap-1 bg-white/95 text-amber-700 font-semibold px-1.5 py-0.5 rounded shadow-sm">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="mb-1.5">
            {getGradeBadge(product.grade)}
          </div>

          <h3 className="font-bold text-slate-900 group-hover:text-forest-700 transition-colors text-base line-clamp-1 mb-1 font-display">
            {product.title}
          </h3>

          {/* Farmer & Location */}
          <div className="space-y-1 my-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <img 
                src={product.farmerAvatar} 
                alt={product.farmerName} 
                className="w-4 h-4 rounded-full object-cover" 
              />
              <span className="font-medium truncate">{product.farmerName}</span>
              {product.verifiedFarmer && (
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-600 flex-shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 truncate">
              <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
              <span className="truncate">{product.location}</span>
            </div>
          </div>
        </div>

        {/* Pricing & Stock Stats */}
        <div className="pt-3 border-t border-slate-100">
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="text-xl font-extrabold text-forest-900 font-display">
                ₦{product.price}
              </span>
              <span className="text-xs text-slate-500 font-medium ml-1">
                / {product.unit}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full font-medium">
              {product.availableQty} {product.unit}s left
            </span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 mt-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDetails(product);
                }}
                className="w-full py-2 px-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:scale-95 rounded-xl transition-all flex items-center justify-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" /> Details
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full py-2 px-2.5 text-xs font-semibold active:scale-95 rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm ${
                  justAdded
                    ? 'bg-emerald-600 text-white'
                    : 'text-white bg-forest-700 hover:bg-forest-800'
                }`}
              >
                {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                <span>{justAdded ? 'Added' : 'Add'}</span>
              </button>
            </div>
            {onBuyNow && (
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-2 px-3 text-xs font-bold text-slate-900 bg-harvest-500 hover:bg-harvest-400 active:scale-95 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Zap className="w-3.5 h-3.5" /> Buy With Escrow
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
