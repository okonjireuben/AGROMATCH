import React, { useState } from 'react';
import { 
  Scale, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  TrendingDown, 
  Sparkles,
  Search,
  ShoppingCart,
  Zap,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

interface PriceComparisonPageProps {
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const PriceComparisonPage: React.FC<PriceComparisonPageProps> = ({
  onViewProduct,
  onAddToCart,
  onBuyNow
}) => {
  const { products } = useApp();
  const [addedId, setAddedId] = useState<string | null>(null);

  // Commodity selection
  const comparisonGroups = [
    { name: 'Tomatoes', search: 'tomatoes', benchmark: 35 },
    { name: 'Irish Potatoes', search: 'potatoes', benchmark: 48 },
    { name: 'Yellow Maize', search: 'maize', benchmark: 40 },
    { name: 'Catfish / Fish', search: 'catfish', benchmark: 5.2 },
    { name: 'Bell Peppers', search: 'peppers', benchmark: 29 },
    { name: 'Oranges / Citrus', search: 'oranges', benchmark: 21 },
  ];

  const [selectedCrop, setSelectedCrop] = useState(comparisonGroups[0]);

  // Find all products matching the selected commodity
  const matchingProducts = products.filter(p => 
    p.title.toLowerCase().includes(selectedCrop.search) || 
    p.description.toLowerCase().includes(selectedCrop.search)
  );

  // If few or one, also include other produce in same category for rich comparison
  const displayProducts = matchingProducts.length > 0 
    ? matchingProducts 
    : products.filter(p => p.category === 'Vegetables').slice(0, 3);

  // Lowest price among listings
  const minPrice = Math.min(...displayProducts.map(p => p.price));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">
          <Scale className="w-3.5 h-3.5 text-forest-600" />
          <span>Transparent Farm-Gate Price Benchmarks</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
          Smart Agricultural Price Comparison
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Compare identical produce batches across verified farmers, agricultural regions, and quality grades. Eliminate terminal market broker inflations.
        </p>

        {/* Commodity Selector Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
          {comparisonGroups.map((crop) => (
            <button
              key={crop.name}
              type="button"
              onClick={() => setSelectedCrop(crop)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCrop.name === crop.name 
                  ? 'bg-forest-700 text-white shadow-md' 
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {crop.name}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Benchmark Banner */}
      <div className="bg-forest-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1">
          <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
            {selectedCrop.name} Market Analysis
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-display">
            Direct Farm-Gate Price vs Urban Terminal Average
          </h3>
          <p className="text-xs text-forest-200 max-w-xl">
            Urban terminal wholesale broker average: <strong className="text-white">₦{selectedCrop.benchmark}</strong>. Buying directly through FarmConnect offers up to <strong>{Math.round(((selectedCrop.benchmark - minPrice) / selectedCrop.benchmark) * 100)}% savings</strong>.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-forest-950/60 p-4 rounded-2xl border border-forest-700">
          <div>
            <p className="text-[10px] text-slate-300 uppercase font-bold">Lowest Farm Gate</p>
            <p className="text-2xl font-black text-emerald-400 font-display">₦{minPrice}</p>
          </div>
          <div className="h-8 w-px bg-forest-700" />
          <div>
            <p className="text-[10px] text-slate-300 uppercase font-bold">Terminal Broker</p>
            <p className="text-2xl font-black text-slate-300 line-through font-display">₦{selectedCrop.benchmark}</p>
          </div>
        </div>
      </div>

      {/* Comparison Cards Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {displayProducts.map((p) => {
          const savings = Math.round(((selectedCrop.benchmark - p.price) / selectedCrop.benchmark) * 100);
          const isBestValue = p.price === minPrice;

          return (
            <div 
              key={p.id}
              className={`bg-white rounded-3xl border overflow-hidden shadow-sm flex flex-col justify-between transition-all ${
                isBestValue ? 'border-2 border-forest-600 ring-2 ring-forest-100 shadow-md' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                  {isBestValue && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[11px] font-black bg-emerald-600 text-white px-3 py-1 rounded-full shadow-md">
                      <Sparkles className="w-3.5 h-3.5" /> Best Farm Value
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 text-xs font-bold bg-slate-900/80 text-white px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    {p.grade.split(' ')[0]}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base font-display line-clamp-1">{p.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{p.description}</p>
                  </div>

                  {/* Price Comparison Block */}
                  <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-black text-forest-900 font-display">
                        ₦{p.price}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">per {p.unit}</span>
                    </div>

                    {savings > 0 && (
                      <div className="flex items-center gap-1 text-xs text-emerald-700 font-bold">
                        <TrendingDown className="w-3.5 h-3.5" />
                        <span>{savings}% below urban wholesale markup</span>
                      </div>
                    )}
                  </div>

                  {/* Farmer Credibility Specs */}
                  <div className="space-y-2 text-xs text-slate-600 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Farmer:</span>
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        {p.farmerName}
                        {p.verifiedFarmer && <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Farm Location:</span>
                      <span className="font-semibold text-slate-700">{p.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Min Order Qty:</span>
                      <span className="font-semibold text-slate-700">{p.minOrderQty} {p.unit}s</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Available Stock:</span>
                      <span className="font-semibold text-slate-700">{p.availableQty} {p.unit}s</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(p);
                      setAddedId(p.id);
                      setTimeout(() => setAddedId(null), 1500);
                    }}
                    className={`w-full py-2.5 active:scale-95 font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 ${
                      addedId === p.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-forest-700 hover:bg-forest-800 text-white'
                    }`}
                  >
                    {addedId === p.id ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                    <span>{addedId === p.id ? 'Added ✓' : `Add (₦${p.price})`}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(p)}
                    className="w-full py-2.5 bg-harvest-500 hover:bg-harvest-400 active:scale-95 text-slate-900 font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Buy Now</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onViewProduct(p)}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                >
                  Inspect Farm Batch
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
