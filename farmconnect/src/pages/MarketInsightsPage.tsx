import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  MapPin, 
  Sparkles, 
  AlertCircle, 
  Calendar,
  Layers,
  ArrowRight,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MarketInsight } from '../types';

export const MarketInsightsPage: React.FC = () => {
  const { marketInsights } = useApp();
  const [selectedInsight, setSelectedInsight] = useState<MarketInsight>(marketInsights[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">
          <TrendingUp className="w-3.5 h-3.5 text-forest-600" />
          <span>Agricultural Commodity Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
          FarmConnect Market Insights & Price Radar
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Weekly farm-gate price benchmarks, regional market variations, demand indicators, and agronomic price trends compiled across major trading hubs.
        </p>

        <div className="inline-flex items-center gap-1 text-[11px] text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mt-2 font-medium">
          <Info className="w-3.5 h-3.5" />
          <span>Data Note: Real commodity survey benchmarks synthesized with weighted hub transaction logs.</span>
        </div>
      </div>

      {/* Commodity Ticker Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketInsights.map((ins) => {
          const isSelected = ins.id === selectedInsight.id;
          const isUp = ins.trend === 'up';

          return (
            <div
              key={ins.id}
              onClick={() => setSelectedInsight(ins)}
              className={`p-5 rounded-3xl border cursor-pointer transition-all ${
                isSelected 
                  ? 'bg-forest-900 text-white border-forest-800 shadow-xl scale-[1.02]' 
                  : 'bg-white border-slate-200 hover:border-forest-400 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  isSelected ? 'bg-forest-800 text-emerald-300' : 'bg-slate-100 text-slate-600'
                }`}>
                  {ins.category}
                </span>

                <span className={`inline-flex items-center gap-0.5 text-xs font-bold ${
                  isUp 
                    ? isSelected ? 'text-emerald-300' : 'text-emerald-600'
                    : isSelected ? 'text-amber-300' : 'text-amber-600'
                }`}>
                  {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{ins.priceChangePercent > 0 ? `+${ins.priceChangePercent}%` : `${ins.priceChangePercent}%`}</span>
                </span>
              </div>

              <h4 className="font-bold text-base font-display">{ins.crop}</h4>

              <div className="mt-3 flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-black font-display">₦{ins.currentAvgPrice}</span>
                  <span className={`text-xs ml-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    / {ins.unit}
                  </span>
                </div>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isSelected ? 'bg-forest-800 text-amber-300' : 'bg-forest-50 text-forest-800'
                }`}>
                  {ins.demandLevel} Demand
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Commodity Deep Dive */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
              In-Depth Price Analysis
            </span>
            <h2 className="text-2xl font-black text-slate-900 font-display">
              {selectedInsight.crop} Market Fundamentals
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Current National Wholesale Average: <strong>₦{selectedInsight.currentAvgPrice} per {selectedInsight.unit}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-forest-800 bg-forest-50 border border-forest-200 px-3 py-1.5 rounded-xl">
              Demand Level: {selectedInsight.demandLevel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Price Trend Chart */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm font-display flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-forest-700" />
              <span>6-Month Price Progression (₦ / {selectedInsight.unit})</span>
            </h3>

            {/* Visual Bar representation */}
            <div className="h-60 pt-6 flex items-end justify-between gap-3 px-2 bg-slate-50 rounded-2xl border border-slate-200/80">
              {selectedInsight.priceHistory.map((item, idx) => {
                const maxVal = Math.max(...selectedInsight.priceHistory.map(p => p.price));
                const heightPercent = Math.round((item.price / maxVal) * 85);
                const isLatest = idx === selectedInsight.priceHistory.length - 1;

                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group relative">
                    <div className="absolute -top-7 bg-slate-900 text-white text-[10px] font-bold py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
                      ₦{item.price}
                    </div>
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className={`w-full rounded-t-xl transition-all duration-500 ${
                        isLatest 
                          ? 'bg-gradient-to-t from-forest-700 to-emerald-500' 
                          : 'bg-forest-200 hover:bg-forest-300'
                      }`}
                    />
                    <span className="text-xs font-bold text-slate-500">{item.month}</span>
                  </div>
                );
              })}
            </div>

            {/* Market Commentary */}
            <div className="p-4 bg-forest-50/70 rounded-2xl border border-forest-100 space-y-1.5">
              <span className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-forest-600" />
                <span>Agronomic Market Commentary</span>
              </span>
              <p className="text-xs text-forest-800 leading-relaxed">
                {selectedInsight.marketCommentary}
              </p>
            </div>
          </div>

          {/* Regional Price Breakdown Table */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-sm font-display flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>Regional Price Variations</span>
            </h3>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 divide-y divide-slate-200">
              {selectedInsight.regionalPrices.map((reg, i) => (
                <div key={i} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-800">{reg.region}</p>
                    <p className="text-[10px] text-slate-400">
                      {i === 0 ? 'Direct Farm Gate' : 'Wholesale Terminal'}
                    </p>
                  </div>
                  <span className="font-black text-forest-900 text-sm font-display">
                    ₦{reg.price.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs text-slate-600">
              <p className="font-bold text-slate-800">Peak Harvest Months:</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {selectedInsight.inSeasonMonths.map(m => (
                  <span key={m} className="px-2 py-0.5 bg-forest-100 text-forest-800 font-bold text-[10px] rounded">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
