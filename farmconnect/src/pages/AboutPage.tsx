import React from 'react';
import { 
  Leaf, 
  ShieldCheck, 
  HeartHandshake, 
  TrendingUp, 
  Users, 
  Award, 
  Tractor, 
  UtensilsCrossed,
  ArrowRight,
  Globe2,
  Sparkles
} from 'lucide-react';
import { FarmConnectLogo } from '../components/FarmConnectLogo';

interface AboutPageProps {
  onNavigate: (page: string) => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenAuth }) => {
  return (
    <div className="space-y-16 py-8 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-950 text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-800 text-emerald-300 text-xs font-bold border border-forest-600">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Agricultural Revolution</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
              Connecting Farmers to Markets. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-amber-300">
                Growing Opportunities.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-forest-200 leading-relaxed">
              FarmConnect was founded to eliminate predatory middlemen, shorten agricultural supply chains, and ensure that those who grow food receive the full economic value of their hard work.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-black text-forest-900 font-display">25,000 MT</p>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Produce Traded</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-black text-emerald-600 font-display">+32%</p>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Farmer Income Increase</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-black text-amber-500 font-display">-40%</p>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Post-Harvest Loss Reduced</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-black text-slate-900 font-display">1,400+</p>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Verified Farms Online</p>
          </div>
        </div>
      </section>

      {/* Story & Mission Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
              Our Story & Origin
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-display">
              Built By Agronomists and Tech Innovators
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Across developing and emerging agricultural markets, farmers traditionally lose up to 45% of crop value to multiple layers of unregulated brokers, transport exploitation, and post-harvest spoilage. Simultaneously, commercial restaurants and supermarkets pay inflated prices for produce that takes days to reach city centers.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We built FarmConnect to provide a transparent, technology-driven marketplace. By integrating standardized agricultural grading, cold-chain transport logistics, and secure escrow contracts, FarmConnect delivers uncompromised farm freshness directly to commercial doorsteps.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-forest-50 p-6 rounded-3xl border border-forest-100 space-y-2">
              <HeartHandshake className="w-8 h-8 text-forest-700" />
              <h4 className="font-bold text-slate-900 text-sm">Our Mission</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Empower farmers with dignified market access and provide businesses with reliable, traceable agricultural produce.
              </p>
            </div>

            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 space-y-2">
              <Globe2 className="w-8 h-8 text-amber-700" />
              <h4 className="font-bold text-slate-900 text-sm">Our Vision</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Become the continental standard for fair agricultural trade, zero food waste, and food security.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-2">
              <ShieldCheck className="w-8 h-8 text-blue-700" />
              <h4 className="font-bold text-slate-900 text-sm">Our Values</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Uncompromising integrity, radical transparency in pricing, farmer-first equity, and culinary excellence.
              </p>
            </div>

            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 space-y-2">
              <Award className="w-8 h-8 text-emerald-700" />
              <h4 className="font-bold text-slate-900 text-sm">Quality Assurance</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Objective Grade A/B/C benchmarks, brix testing, and verified physical inspection guarantees on every batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Support Farmers vs Businesses */}
      <section className="bg-slate-100/70 py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
              <Tractor className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">How We Support Farmers</h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-forest-600 font-bold">✓</span>
                <span><strong>Direct Market Reach:</strong> Sell straight to restaurants, supermarkets, and grain aggregators.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-forest-600 font-bold">✓</span>
                <span><strong>Escrow Payment Security:</strong> Never deliver produce on unfulfilled credit promises again.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-forest-600 font-bold">✓</span>
                <span><strong>Pre-Harvest Offtake:</strong> Post upcoming harvests to secure contracts before planting.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-forest-600 font-bold">✓</span>
                <span><strong>Market Transparency:</strong> Access real-time national commodity benchmark pricing.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">How We Help Businesses</h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">✓</span>
                <span><strong>Unbeatable Farm-Gate Pricing:</strong> Save 20% to 35% by cutting intermediary markups.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">✓</span>
                <span><strong>Cold-Chain Transit:</strong> Refrigerated delivery prevents mid-transit rotting or quality loss.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">✓</span>
                <span><strong>Standardized Weight & Grading:</strong> Guaranteed uniform crate counts with inspection rights.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">✓</span>
                <span><strong>Audit Invoices:</strong> Download itemized tax receipts for formal corporate accounting.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Join */}
      <section className="max-w-5xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">
          Ready to Modernize Your Agricultural Trade?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Join thousands of agricultural producers and food businesses trading fresh, certified harvests with escrow security.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenAuth('register')}
            className="px-6 py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition-all"
          >
            Create Your Account
          </button>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm rounded-xl transition-all"
          >
            Explore Marketplace
          </button>
        </div>
      </section>
    </div>
  );
};

