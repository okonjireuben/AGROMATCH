import React from 'react';
import { ArrowLeft, BadgeCheck, Mail, MapPin, Phone, Sprout, MessageSquare, Heart } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';

interface FarmerProfilePageProps {
  farmerId: string;
  onBack: () => void;
  onViewProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onOpenMessages: (farmerId: string) => void;
}

export const FarmerProfilePage: React.FC<FarmerProfilePageProps> = ({
  farmerId,
  onBack,
  onViewProduct,
  onBuyNow,
  onOpenMessages
}) => {
  const { allUsers, products, isFarmerSaved, toggleSaveFarmer } = useApp();
  const farmer = allUsers.find(user => user.id === farmerId && user.role === 'farmer');

  if (!farmer) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">Farm profile not found</h1>
        <button type="button" onClick={onBack} className="mt-5 text-sm font-bold text-forest-700">
          Return to farmers
        </button>
      </div>
    );
  }

  const farmerProducts = products.filter(product => product.farmerId === farmer.id && product.status === 'active');
  const farmPhoto = farmer.farmDetails?.photos[0];
  const isFollowed = isFarmerSaved(farmer.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-bold text-forest-700 hover:text-forest-900"
      >
        <ArrowLeft className="w-4 h-4" /> Back to farmers
      </button>

      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {farmPhoto && (
          <div className="h-56 sm:h-72 bg-slate-100">
            <img src={farmPhoto} alt={`${farmer.farmDetails?.farmName} farm`} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={farmer.avatar}
              alt={farmer.name}
              className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-md"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">{farmer.name}</h1>
                {farmer.verified && <BadgeCheck className="w-5 h-5 text-forest-600" aria-label="Verified farmer" />}
              </div>
              <p className="mt-1 text-sm font-semibold text-forest-800">{farmer.farmDetails?.farmName || farmer.companyName}</p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-amber-600" /> {farmer.location}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenMessages(farmer.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-forest-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-forest-800 active:scale-95 transition-all"
              >
                <MessageSquare className="w-4 h-4" /> Message Farmer
              </button>
              <button
                type="button"
                onClick={() => toggleSaveFarmer(farmer.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold active:scale-95 transition-all ${
                  isFollowed
                    ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFollowed ? 'fill-red-500 text-red-500' : ''}`} />
                {isFollowed ? 'Following' : 'Follow Farm'}
              </button>
              <a href={`tel:${farmer.phone}`} className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-200 transition-colors">
                <Phone className="w-4 h-4" /> Call
              </a>
              <a href={`mailto:${farmer.email}`} className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-200 transition-colors">
                <Mail className="w-4 h-4" /> Email
              </a>
            </div>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_280px]">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">About the farm</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{farmer.bio || 'This farmer has not added a farm description yet.'}</p>
              {farmer.farmDetails?.primaryCrops.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {farmer.farmDetails.primaryCrops.map(crop => (
                    <span key={crop} className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800">{crop}</span>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <Sprout className="w-4 h-4 text-forest-700" /> Farm details
              </h2>
              <dl className="mt-3 space-y-2 text-xs">
                <div><dt className="text-slate-500">Farm size</dt><dd className="font-semibold text-slate-800">{farmer.farmDetails?.acreage || 'Not provided'}</dd></div>
                <div><dt className="text-slate-500">Phone</dt><dd className="font-semibold text-slate-800">{farmer.phone}</dd></div>
                <div><dt className="text-slate-500">Email</dt><dd className="break-all font-semibold text-slate-800">{farmer.email}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-forest-700">Farm-gate listings</span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 font-display">Available products</h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">{farmerProducts.length} listings</span>
        </div>
        {farmerProducts.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {farmerProducts.map(product => (
              <ProductCard key={product.id} product={product} onViewDetails={onViewProduct} onBuyNow={onBuyNow} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            This farmer has no active product listings at the moment.
          </div>
        )}
      </section>
    </div>
  );
};
