import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Sparkles, 
  Sun, 
  Leaf, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  ChevronRight,
  Filter,
  Layers,
  MapPin,
  ShoppingCart,
  Zap,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

interface SeasonalCalendarPageProps {
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const SeasonalCalendarPage: React.FC<SeasonalCalendarPageProps> = ({
  onViewProduct,
  onAddToCart,
  onBuyNow
}) => {
  const { products } = useApp();

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthIndex = new Date().getMonth();
  const currentMonthShort = months[currentMonthIndex] || 'Nov';
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthShort);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [addedCropIdx, setAddedCropIdx] = useState<number | null>(null);

  // Seasonal calendar database
  const seasonalCrops = [
    {
      name: 'Roma Tomatoes (Protected Greenhouse)',
      category: 'Vegetables',
      peakMonths: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
      harvestReadiness: 'Current Continuous Harvest',
      producingRegion: 'Jos Plateau & Kano',
      status: 'In Peak Season',
      expectedYield: '120 MT',
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦32 / crate'
    },
    {
      name: 'Yellow Flint Maize',
      category: 'Grains & Cereals',
      peakMonths: ['Sep', 'Oct', 'Nov', 'Dec'],
      harvestReadiness: 'Main Season Harvest Active',
      producingRegion: 'Kaduna & Niger Plains',
      status: 'In Peak Season',
      expectedYield: '450 MT',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦38 / bag'
    },
    {
      name: 'Nicola & Russet Irish Potatoes',
      category: 'Tubers & Roots',
      peakMonths: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      harvestReadiness: 'Late Wet Season Harvest',
      producingRegion: 'Jos Highlands',
      status: 'In Peak Season',
      expectedYield: '280 MT',
      image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦45 / bag'
    },
    {
      name: 'Valencia Sweet Juice Oranges',
      category: 'Fruits',
      peakMonths: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
      harvestReadiness: 'Harvesting Ongoing',
      producingRegion: 'Oyo Valley & Benue',
      status: 'In Peak Season',
      expectedYield: '180 MT',
      image: 'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦18 / carton'
    },
    {
      name: 'Hass Butter Avocados',
      category: 'Fruits',
      peakMonths: ['May', 'Jun', 'Jul', 'Aug', 'Sep'],
      harvestReadiness: 'Next Harvest Planting Jan',
      producingRegion: 'Southwest Groves',
      status: 'Pre-Order / Upcoming',
      expectedYield: '90 MT',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦35 / carton'
    },
    {
      name: 'Fermented Trinitario Cocoa',
      category: 'Cash Crops',
      peakMonths: ['Oct', 'Nov', 'Dec', 'Jan'],
      harvestReadiness: 'Solar Drying Phase',
      producingRegion: 'Ondo & Cross River',
      status: 'In Peak Season',
      expectedYield: '200 MT',
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦180 / bag'
    },
    {
      name: 'Red Bulbed Cured Onions',
      category: 'Vegetables',
      peakMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      harvestReadiness: 'Pre-Harvest Curing Next Month',
      producingRegion: 'Zaria & Sokoto',
      status: 'Upcoming Harvest (Pre-Order)',
      expectedYield: '340 MT',
      image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦48 / bag'
    },
    {
      name: 'Watermelons (Sugar Baby / Sweet Crimson)',
      category: 'Fruits',
      peakMonths: ['Nov', 'Dec', 'Jan', 'Feb'],
      harvestReadiness: 'Vine Ripening',
      producingRegion: 'Kaduna & Bauchi River Basin',
      status: 'In Peak Season',
      expectedYield: '150 MT',
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
      avgPrice: '₦3.50 / piece'
    }
  ];

  // Filter crops
  const filteredCrops = seasonalCrops.filter(c => {
    const matchesMonth = c.peakMonths.includes(selectedMonth);
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesMonth && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">
          <CalendarIcon className="w-3.5 h-3.5 text-forest-600" />
          <span>Agricultural Seasonality Matrix</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
          Seasonal Produce Guide & Harvest Availability Calendar
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Track real-time harvest schedules across agricultural zones. Buy crops at the height of nutritional freshness or secure pre-orders before harvest dispatch.
        </p>
      </div>

      {/* 12-Month Selector Bar */}
      <div className="bg-white p-3 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between overflow-x-auto gap-1 pb-1 sm:pb-0">
          {months.map((m) => {
            const isSelected = selectedMonth === m;
            const isNow = m === currentMonthShort;

            return (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMonth(m)}
                className={`flex-1 min-w-[70px] py-3 px-2 rounded-2xl text-xs font-bold transition-all text-center relative ${
                  isSelected 
                    ? 'bg-forest-700 text-white shadow-md' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {isNow && (
                  <span className={`absolute -top-1.5 left-1/2 -translate-x-1/2 text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                    isSelected ? 'bg-amber-400 text-slate-900' : 'bg-forest-100 text-forest-800'
                  }`}>
                    Now
                  </span>
                )}
                <span>{m}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {['All', 'Vegetables', 'Fruits', 'Grains & Cereals', 'Tubers & Roots', 'Cash Crops'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === cat 
                ? 'bg-forest-100 text-forest-900 font-bold border border-forest-300' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Seasonal Crops Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 font-display">
            Harvesting in {selectedMonth}: <span className="text-forest-700">{filteredCrops.length} Produce Batches</span>
          </h3>
          <span className="text-xs text-slate-400">Continuous cold-chain inspection active</span>
        </div>

        {filteredCrops.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
            <Sun className="w-12 h-12 text-amber-400 mx-auto" />
            <h4 className="text-base font-bold text-slate-800">Off-Season Period</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No crops found in peak season for {selectedCategory} during {selectedMonth}. Try selecting a neighboring month.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCrops.map((crop, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-slate-100 overflow-hidden">
                    <img src={crop.image} alt={crop.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold bg-white/95 text-forest-900 px-2.5 py-0.5 rounded-full shadow-xs">
                      {crop.status}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 text-[11px] font-extrabold bg-slate-950/80 text-amber-300 px-2 py-0.5 rounded backdrop-blur-sm">
                      {crop.avgPrice}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-forest-700 bg-forest-50 px-2 py-0.5 rounded">
                        {crop.category}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm font-display mt-1.5 leading-snug">
                        {crop.name}
                      </h4>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{crop.producingRegion}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{crop.harvestReadiness}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Layers className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span>Expected Batch: {crop.expectedYield}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const keyword = crop.name.toLowerCase().split('(')[0].trim().split(' ').pop() || '';
                        const matched = products.find(p =>
                          p.title.toLowerCase().includes(keyword) || p.category === crop.category
                        ) || products[0];
                        onAddToCart(matched);
                        setAddedCropIdx(idx);
                        setTimeout(() => setAddedCropIdx(null), 1500);
                      }}
                      className={`py-2 px-2.5 font-bold text-xs rounded-xl shadow-xs active:scale-95 transition-all flex items-center justify-center gap-1 ${
                        addedCropIdx === idx
                          ? 'bg-emerald-600 text-white'
                          : 'bg-forest-700 hover:bg-forest-800 text-white'
                      }`}
                    >
                      {addedCropIdx === idx ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                      <span>{addedCropIdx === idx ? 'Added' : 'Add'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const keyword = crop.name.toLowerCase().split('(')[0].trim().split(' ').pop() || '';
                        const matched = products.find(p =>
                          p.title.toLowerCase().includes(keyword) || p.category === crop.category
                        ) || products[0];
                        onBuyNow(matched);
                      }}
                      className="py-2 px-2.5 bg-harvest-500 hover:bg-harvest-400 active:scale-95 text-slate-900 font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const keyword = crop.name.toLowerCase().split('(')[0].trim().split(' ').pop() || '';
                      const matched = products.find(p =>
                        p.title.toLowerCase().includes(keyword) || p.category === crop.category
                      ) || products[0];
                      onViewProduct(matched);
                    }}
                    className="w-full py-2 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Inspect Harvest Batch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
