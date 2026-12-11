import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Tractor, 
  UtensilsCrossed, 
  Store, 
  Building2, 
  Layers, 
  Truck, 
  Clock, 
  Award, 
  ChevronRight, 
  Star,
  Users,
  Calendar,
  BarChart3,
  HeartHandshake
} from 'lucide-react';
import { Product, ProductCategory, UserRole } from '../types';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onViewProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onSearchMarketplace: (query: string, region: string) => void;
  onOpenAuth: (mode?: 'login' | 'register', role?: UserRole) => void;
  onVisitFarm: (farmerId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onViewProduct,
  onBuyNow,
  onSelectCategory,
  onSearchMarketplace,
  onOpenAuth,
  onVisitFarm
}) => {
  const { products, allUsers } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Regions');
  const [howItWorksTab, setHowItWorksTab] = useState<'buyer' | 'farmer'>('buyer');

  const featuredProducts = products.slice(0, 4);
  const recentProducts = products.slice(4, 8);
  const verifiedFarmers = allUsers.filter(u => u.role === 'farmer');

  const categories: { name: ProductCategory; count: number; image: string; tag: string }[] = [
    { name: 'Vegetables', count: 48, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80', tag: 'High Demand' },
    { name: 'Fruits', count: 35, image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80', tag: 'Fresh Harvest' },
    { name: 'Grains & Cereals', count: 62, image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80', tag: 'Bulk Available' },
    { name: 'Tubers & Roots', count: 29, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80', tag: 'Direct Farm Gate' },
    { name: 'Poultry & Eggs', count: 41, image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80', tag: 'Farm Fresh' },
    { name: 'Fish & Seafood', count: 24, image: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=600&q=80', tag: 'Cold Chain' },
    { name: 'Dairy Products', count: 18, image: 'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=600&q=80', tag: 'Artisanal' },
    { name: 'Cash Crops', count: 31, image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80', tag: 'Export Grade' },
    { name: 'Livestock', count: 22, image: 'https://images.unsplash.com/photo-1545468800-856f6620f8b2?auto=format&fit=crop&w=600&q=80', tag: 'Healthy Herd' },
    { name: 'Processed Agricultural Products', count: 19, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', tag: 'Value Added' }
  ];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const regionMap: Record<string, string> = {
      'All Regions': 'All',
      'Jos Plateau': 'North Central',
      'Kaduna': 'North West',
      'Oyo Valley': 'South West',
      'Delta Coast': 'South South'
    };
    onSearchMarketplace(searchQuery, regionMap[selectedLocation] || 'All');
  };

  return (
    <div className="space-y-20 pb-20">
      {/* HERO SECTION */}
      <section className="relative min-h-[640px] flex items-center justify-center bg-forest-950 overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=80" 
            alt="Agricultural Farm" 
            className="w-full h-full object-cover opacity-25 scale-105 transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-forest-950/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,139,87,0.15)_0,transparent_100%)]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-800/80 border border-forest-500/40 text-forest-200 text-xs font-semibold backdrop-blur-md shadow-lg animate-float">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>FarmConnect Marketplace — Zero Middlemen. 100% Escrow Protected.</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white font-display tracking-tight leading-[1.15]">
            Fresh From The Farm. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-forest-300 to-amber-300">
              Directly To Your Business.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg font-normal leading-relaxed">
            Discover fresh agricultural produce, connect with trusted farmers and access better markets through one powerful platform.
          </p>

          {/* Search Bar Container */}
          <form 
            onSubmit={handleHeroSearch}
            className="max-w-3xl mx-auto bg-white p-2.5 sm:p-3 rounded-3xl shadow-2xl border border-white/20 flex flex-col md:flex-row items-center gap-2 backdrop-blur-lg"
          >
            {/* Produce Keyword */}
            <div className="flex items-center gap-3 px-4 py-2 w-full md:w-1/2 border-b md:border-b-0 md:border-r border-slate-200">
              <Search className="w-5 h-5 text-forest-600 flex-shrink-0" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tomatoes, maize, Irish potatoes, catfish..."
                className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
              />
            </div>

            {/* Region / Location */}
            <div className="flex items-center gap-3 px-4 py-2 w-full md:w-1/3">
              <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full text-xs sm:text-sm text-slate-700 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="All Regions">All Agricultural Zones</option>
                <option value="Jos Plateau">Jos Plateau (Vegetables & Roots)</option>
                <option value="Kaduna">Kaduna & Kano (Grains & Onions)</option>
                <option value="Oyo Valley">Oyo & Southwest (Citrus & Fruits)</option>
                <option value="Delta Coast">Delta & Coast (Fisheries & Prawns)</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3.5 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Search Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Dual Registration CTAs & Marketplace Button */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('marketplace')}
              className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm backdrop-blur-md border border-white/20 transition-all flex items-center gap-2 shadow-sm"
            >
              Browse Marketplace
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register', 'farmer')}
              className="px-6 py-3 rounded-2xl bg-forest-600 hover:bg-forest-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2"
            >
              <Tractor className="w-4 h-4 text-emerald-200" />
              <span>Join as a Farmer</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register', 'restaurant')}
              className="px-6 py-3 rounded-2xl bg-harvest-500 hover:bg-harvest-400 text-slate-900 font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2"
            >
              <UtensilsCrossed className="w-4 h-4 text-slate-900" />
              <span>Join as a Buyer</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-forest-800/60 max-w-4xl mx-auto text-left">
            <div className="p-3">
              <p className="text-2xl sm:text-3xl font-black text-white font-display">1,400+</p>
              <p className="text-xs text-forest-300 font-medium">Verified Farmers</p>
            </div>
            <div className="p-3">
              <p className="text-2xl sm:text-3xl font-black text-amber-400 font-display">25,000 MT</p>
              <p className="text-xs text-forest-300 font-medium">Produce Traded</p>
            </div>
            <div className="p-3">
              <p className="text-2xl sm:text-3xl font-black text-white font-display">480+</p>
              <p className="text-xs text-forest-300 font-medium">Commercial Buyers</p>
            </div>
            <div className="p-3">
              <p className="text-2xl sm:text-3xl font-black text-emerald-400 font-display">0%</p>
              <p className="text-xs text-forest-300 font-medium">Middleman Markup</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
              Produce Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Explore Fresh Harvests By Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1 group"
          >
            <span>View all 10 categories</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => {
                onSelectCategory(cat.name);
                onNavigate('marketplace');
              }}
              className="group relative h-44 rounded-2xl overflow-hidden border border-slate-200 hover:border-forest-500 shadow-sm hover:shadow-card cursor-pointer transition-all"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
              
              <div className="absolute top-2.5 right-2.5">
                <span className="text-[10px] font-bold bg-white/90 text-forest-900 px-2 py-0.5 rounded-full shadow-xs">
                  {cat.tag}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="font-bold text-sm font-display leading-tight group-hover:text-amber-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-300 mt-0.5">{cat.count}+ Listings</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: FEATURED AGRICULTURAL PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
              Top Quality Harvests
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Featured Agricultural Products
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1 group"
          >
            <span>See entire catalog</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onViewDetails={onViewProduct}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </section>

      {/* SECTION 3: HOW FARMCONNECT WORKS */}
      <section className="bg-slate-100/70 py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
              Simple, Safe & Transparent
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-display">
              How FarmConnect Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Eliminating layers of middlemen so farmers earn fair market value and commercial buyers secure certified farm freshness.
            </p>

            {/* Toggle */}
            <div className="inline-flex p-1 bg-white rounded-2xl border border-slate-200 shadow-sm mt-3">
              <button
                type="button"
                onClick={() => setHowItWorksTab('buyer')}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  howItWorksTab === 'buyer' ? 'bg-forest-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                For Buyers & Restaurants
              </button>
              <button
                type="button"
                onClick={() => setHowItWorksTab('farmer')}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  howItWorksTab === 'farmer' ? 'bg-forest-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                For Farmers & Producers
              </button>
            </div>
          </div>

          {/* Steps */}
          {howItWorksTab === 'buyer' ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Discover Produce', desc: 'Browse hundreds of farm harvests categorized by grade, location, and harvest dates.', icon: <Search className="w-5 h-5 text-forest-700" /> },
                { step: '02', title: 'Negotiate or Order', desc: 'Buy at direct farm-gate list price or submit custom bulk offers through direct chat.', icon: <Layers className="w-5 h-5 text-amber-600" /> },
                { step: '03', title: 'Lock Escrow Payment', desc: 'Your payment is safely held in escrow. The farmer only receives payment after you inspect.', icon: <ShieldCheck className="w-5 h-5 text-emerald-600" /> },
                { step: '04', title: 'Cold-Chain Delivery', desc: 'Track your dispatch in real-time or pick up directly from verified farm gates.', icon: <Truck className="w-5 h-5 text-blue-600" /> },
              ].map((s) => (
                <div key={s.step} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 relative overflow-hidden">
                  <div className="text-3xl font-black text-slate-100 font-display absolute right-4 top-4">
                    {s.step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Create Farm Profile', desc: 'Register your farm, upload inspection documents, and earn your verified producer badge.', icon: <Tractor className="w-5 h-5 text-forest-700" /> },
                { step: '02', title: 'List Produce & Batches', desc: 'Set your prices, units, available quantities, and upcoming harvest readiness dates.', icon: <Calendar className="w-5 h-5 text-amber-600" /> },
                { step: '03', title: 'Receive Bulk Orders', desc: 'Accept direct orders from restaurants, supermarkets, and grain processing mills.', icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" /> },
                { step: '04', title: 'Guaranteed Payouts', desc: 'Receive prompt digital escrow releases directly into your bank account with zero delays.', icon: <Award className="w-5 h-5 text-blue-600" /> },
              ].map((s) => (
                <div key={s.step} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 relative overflow-hidden">
                  <div className="text-3xl font-black text-slate-100 font-display absolute right-4 top-4">
                    {s.step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE FARMCONNECT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
            The FarmConnect Advantage
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-display">
            Why Choose FarmConnect?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            A modern agricultural infrastructure designed to solve real farming and procurement challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Direct Farm-Gate Pricing',
              desc: 'Cut out 3 to 5 layers of commission agents. Buyers save 20-35% on procurement while farmers receive higher take-home profit.',
              icon: <TrendingUp className="w-6 h-6 text-emerald-600" />
            },
            {
              title: 'Standardized Quality Grading',
              desc: 'Every batch is classified into Grade A Export, Grade B Retail, or Grade C Food Processing, with documented moisture & brix metrics.',
              icon: <Award className="w-6 h-6 text-amber-500" />
            },
            {
              title: 'Secured Escrow Payments',
              desc: 'Funds are securely locked when orders are placed and only remitted to the farmer once produce is delivered and inspected.',
              icon: <ShieldCheck className="w-6 h-6 text-forest-600" />
            },
            {
              title: 'Cold-Chain Transport Network',
              desc: 'Integrated refrigerated trucks and temperature-tracked transit hubs prevent perishable vegetable and seafood spoilage.',
              icon: <Truck className="w-6 h-6 text-blue-600" />
            },
            {
              title: 'Harvest Availability Forecasting',
              desc: 'Know what is planting and harvesting months ahead. Lock seasonal produce contracts before peak harvest shortages occur.',
              icon: <Calendar className="w-6 h-6 text-purple-600" />
            },
            {
              title: 'Vetted & Verified Farmers',
              desc: 'Physical farm verifications, land title checks, and agricultural cooperative memberships guarantee authentic supply.',
              icon: <CheckCircle2 className="w-6 h-6 text-forest-700" />
            }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-card transition-all space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-forest-50 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-lg font-display">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: FEATURED FARMERS AND THEIR FARMS */}
      <section className="bg-forest-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                Verified Agricultural Producers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                Featured Farmers and Their Farms
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('farmers')}
              className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1 group"
            >
              <span>Explore full farmer directory</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedFarmers.slice(0, 3).map((farmer) => (
              <div 
                key={farmer.id}
                className="bg-forest-950/80 border border-forest-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between"
              >
                {/* Farm Photo */}
                <div className="relative h-48 bg-forest-900 overflow-hidden">
                  <img 
                    src={farmer.farmDetails?.photos[0] || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'} 
                    alt={farmer.farmDetails?.farmName} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-white text-forest-900 px-2.5 py-1 rounded-full shadow">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" /> Verified Producer
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-semibold text-white">
                    {farmer.farmDetails?.acreage}
                  </div>
                </div>

                {/* Farmer Details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <img 
                        src={farmer.avatar} 
                        alt={farmer.name} 
                        className="w-10 h-10 rounded-full object-cover border-2 border-forest-400" 
                      />
                      <div>
                        <h4 className="font-bold text-white text-base leading-tight">{farmer.name}</h4>
                        <p className="text-xs text-forest-300 font-medium">{farmer.farmDetails?.farmName}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mt-2">
                      {farmer.bio}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {farmer.farmDetails?.primaryCrops.map(crop => (
                        <span key={crop} className="text-[10px] font-semibold bg-forest-800/80 text-forest-200 px-2 py-0.5 rounded">
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-forest-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-forest-400" /> {farmer.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => onVisitFarm(farmer.id)}
                      className="px-3 py-1.5 text-xs font-bold text-white bg-forest-700 hover:bg-forest-600 rounded-xl transition-colors"
                    >
                      Visit Farm
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: RECENTLY ADDED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
              Fresh Off The Field
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Recently Added Harvests
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1 group"
          >
            <span>Browse all arrivals</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onViewDetails={onViewProduct}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </section>

      {/* SECTION 7: BENEFITS FOR RESTAURANTS AND RETAILERS */}
      <section className="bg-earth-50 py-16 px-4 sm:px-6 lg:px-8 border-y border-earth-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              Commercial Procurement
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display leading-tight">
              Benefits for Restaurants, Supermarkets and Food Processors
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We streamline wholesale agricultural procurement with guaranteed delivery schedules, tiered wholesale savings, and transparent grading standards.
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">Standardized Culinary Grading:</strong>
                  Uniform crate sizing and brix/moisture checks eliminate unexpected kitchen rejections.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">Recurring Scheduled Deliveries:</strong>
                  Set automatic weekly standing orders for staples like tomatoes, onions, eggs, and fresh fish.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">Official Invoicing & Tax Receipts:</strong>
                  Download audit-ready digital receipts with itemized tax and shipment cold chain logs.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">Volume Bulk Discounts:</strong>
                  Automatic price step-downs when purchasing by the crate, bag, or metric ton.
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('bulk')}
                className="px-6 py-3.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center gap-2"
              >
                <span>Explore Bulk Purchasing Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80" 
                alt="Chef preparing fresh produce" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 max-w-xs space-y-1">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-xs font-bold text-slate-900">
                "Direct farm sourcing cut our culinary ingredient costs by 28% without sacrificing quality."
              </p>
              <p className="text-[10px] text-slate-400 font-semibold">— Chef Marcus Sterling, The Grand Bistro</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CUSTOMER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
            Community Voices
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-display">
            Trusted by Farmers and Businesses Alike
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "Before FarmConnect, urban brokers took 40% of our tomato profit. Now I ship directly to fine-dining restaurants and get escrow payments released within 24 hours of delivery.",
              author: "Joshua Adeleke",
              role: "Organic Farmer, Jos Plateau",
              avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
            },
            {
              quote: "Having certified Grade A produce arrive refrigerated directly from the farm has transformed our kitchen consistency. The pricing transparency is completely unprecedented.",
              author: "Chef Marcus Sterling",
              role: "Executive Chef, The Grand Bistro",
              avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80"
            },
            {
              quote: "Our supermarket chain procures 500 bags of Irish potatoes weekly through FarmConnect. The traceability and direct farmer communication give us reliable supply security.",
              author: "Sarah Lin",
              role: "Procurement Manager, FreshMart",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
            }
          ].map((t, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{t.author}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: CALL TO ACTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Farmers */}
          <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 text-white space-y-5 relative overflow-hidden shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Tractor className="w-6 h-6 text-emerald-300" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
              Grow Your Farm Revenue. Sell Directly to Big Buyers.
            </h3>
            <p className="text-xs sm:text-sm text-forest-200 leading-relaxed">
              List your produce for free, reach thousands of commercial restaurants and supermarkets, and enjoy protected escrow settlements.
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth('register', 'farmer')}
              className="px-6 py-3 bg-white hover:bg-forest-50 text-forest-900 font-bold text-xs sm:text-sm rounded-xl shadow transition-all flex items-center gap-2"
            >
              <span>Join as a Farmer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Buyers */}
          <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-slate-900 via-slate-800 to-forest-950 text-white space-y-5 relative overflow-hidden shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-amber-300" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
              Cut Procurement Costs. Buy Fresh Directly at the Source.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Order fresh produce with guaranteed quality grading, scheduled recurring delivery, and zero middleman markups.
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth('register', 'restaurant')}
              className="px-6 py-3 bg-harvest-500 hover:bg-harvest-400 text-slate-900 font-bold text-xs sm:text-sm rounded-xl shadow transition-all flex items-center gap-2"
            >
              <span>Join as a Commercial Buyer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
