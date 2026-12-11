import React, { useState } from 'react';
import { 
  Tractor, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Star, 
  Heart, 
  MessageSquare, 
  Search, 
  ChevronRight,
  Layers,
  Award,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';

interface FindFarmersPageProps {
  onOpenMessages?: (farmerId: string) => void;
  onVisitFarm: (farmerId: string) => void;
}

export const FindFarmersPage: React.FC<FindFarmersPageProps> = ({
  onOpenMessages,
  onVisitFarm
}) => {
  const { allUsers, savedFarmerIds, toggleSaveFarmer, products } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Farmers only
  const farmers = allUsers.filter(u => u.role === 'farmer');

  const filteredFarmers = farmers.filter(f => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesName = f.name.toLowerCase().includes(q);
      const matchesFarm = f.farmDetails?.farmName.toLowerCase().includes(q) || false;
      const matchesCrops = f.farmDetails?.primaryCrops.some(c => c.toLowerCase().includes(q)) || false;
      const matchesLoc = f.location.toLowerCase().includes(q);
      if (!matchesName && !matchesFarm && !matchesCrops && !matchesLoc) return false;
    }
    if (selectedRegion !== 'All' && !f.location.toLowerCase().includes(selectedRegion.toLowerCase())) return false;
    if (verifiedOnly && !f.verified) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
            Verified Agricultural Producers
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Find Farmers & Featured Farms Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Connect directly with verified independent farmers and agricultural cooperatives across the country.
          </p>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[260px]">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by farmer name, farm, or crop specialty (e.g. Tomatoes, Maize)..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
          >
            <option value="All">All Agricultural Zones</option>
            <option value="Highlands">Highlands & Jos</option>
            <option value="Kaduna">Kaduna & North West</option>
            <option value="Southwest">Southwest & Oyo</option>
            <option value="Delta">Delta Coast</option>
          </select>

          <label className="flex items-center gap-1.5 text-xs text-slate-700 font-bold cursor-pointer select-none">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="rounded text-forest-600 focus:ring-forest-500 w-4 h-4"
            />
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-forest-600" /> Verified Only
            </span>
          </label>
        </div>
      </div>

      {/* Farmers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredFarmers.map((f) => {
          const isSaved = savedFarmerIds.includes(f.id);
          const farmerProduceCount = products.filter(p => p.farmerId === f.id).length;

          return (
            <div
              key={f.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-card transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Farm Photos Carousel / Main Banner */}
                <div className="relative h-56 bg-slate-100 overflow-hidden">
                  <img 
                    src={f.farmDetails?.photos[0] || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'} 
                    alt={f.farmDetails?.farmName} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full shadow backdrop-blur-md ${
                      f.verified ? 'bg-forest-700/95 text-white' : 'bg-slate-800/90 text-slate-200'
                    }`}>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                      <span>{f.verified ? 'Verified Producer' : 'Verification Under Review'}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSaveFarmer(f.id)}
                      className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-600 hover:text-red-500 transition-colors shadow-sm"
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                  </div>

                  {/* Acreage pill bottom left */}
                  <div className="absolute bottom-3 left-4 text-white">
                    <h3 className="font-extrabold text-lg font-display drop-shadow-sm">
                      {f.farmDetails?.farmName}
                    </h3>
                    <p className="text-xs text-forest-200 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {f.location} • {f.farmDetails?.acreage}
                    </p>
                  </div>
                </div>

                {/* Farmer Body Info */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={f.avatar} 
                      alt={f.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-forest-500 shadow-sm" 
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-tight">{f.name}</h4>
                      <p className="text-xs text-slate-500">Member Since {f.memberSince}</p>
                      <div className="flex items-center gap-1 text-xs text-amber-600 font-bold mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{f.rating || 4.9}</span>
                        <span className="text-slate-400 font-normal">({farmerProduceCount} active crops listed)</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {f.bio}
                  </p>

                  {/* Primary crops */}
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-1">
                      Primary Cultivated Crops:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {f.farmDetails?.primaryCrops.map(crop => (
                        <span key={crop} className="text-xs font-semibold bg-forest-50 text-forest-800 border border-forest-200/60 px-2.5 py-0.5 rounded-lg">
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  {f.farmDetails?.certifications && (
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
                      <Award className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                      <span className="truncate">{f.farmDetails.certifications.join(' • ')}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenMessages?.(f.id)}
                  className="flex-1 py-2.5 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Direct Message</span>
                </button>
                <button
                  type="button"
                  onClick={() => onVisitFarm(f.id)}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-semibold text-xs rounded-xl transition-all"
                >
                  Visit Farm
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
