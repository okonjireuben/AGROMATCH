import React, { useState } from 'react';
import {
  FileQuestion,
  Plus,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  DollarSign,
  MessageSquare,
  X,
  Search,
  Filter
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCategory } from '../types';

interface ProduceRequestsPageProps {
  onOpenMessageWithBuyer?: (buyerId: string) => void;
}

export const ProduceRequestsPage: React.FC<ProduceRequestsPageProps> = ({
  onOpenMessageWithBuyer
}) => {
  const { productRequests, createProductRequest, currentUser, showToast } = useApp();

  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Form states
  const [cropName, setCropName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Vegetables');
  const [quantityNeeded, setQuantityNeeded] = useState<number>(50);
  const [unit, setUnit] = useState('crates (25kg)');
  const [targetPricePerUnit, setTargetPricePerUnit] = useState<number>(20);
  const [deliveryLocation, setDeliveryLocation] = useState(currentUser.location || 'Victoria Island, Lagos');
  const [requiredDate, setRequiredDate] = useState('2026-11-25');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<'Standard' | 'Urgent' | 'High Volume'>('Standard');

  const filteredRequests = productRequests.filter(r => {
    if (filterCategory !== 'All' && r.category !== filterCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return r.cropName.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.deliveryLocation.toLowerCase().includes(q);
    }
    return true;
  });

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    createProductRequest({
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerCompany: currentUser.companyName,
      cropName,
      category,
      quantityNeeded,
      unit,
      targetPricePerUnit,
      deliveryLocation,
      requiredDate,
      description,
      urgency
    });

    showToast({
      title: 'Produce Request Published',
      message: `Broadcasted request for ${quantityNeeded} ${unit} of ${cropName} to verified farmers.`,
      variant: 'success'
    });

    setShowNewRequestModal(false);
    setCropName('');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
            Produce Wanted Board
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Buyer Crop Requests & Reverse Bidding
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Can't find a specific variety or volume? Post a direct procurement request for verified farmers to bid on.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewRequestModal(true)}
          className="px-5 py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Post Produce Request</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crop requests by name, location..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Category:</span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-xs font-bold p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Grains & Cereals">Grains & Cereals</option>
            <option value="Tubers & Roots">Tubers & Roots</option>
          </select>
        </div>
      </div>

      {/* Requests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRequests.map((req) => (
          <div
            key={req.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-card transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-forest-700 bg-forest-50 px-2 py-0.5 rounded">
                  {req.category}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${req.urgency === 'Urgent' ? 'bg-red-100 text-red-800' :
                    req.urgency === 'High Volume' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                  {req.urgency}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-base font-display">{req.cropName}</h3>
                <p className="text-xs text-forest-800 font-semibold">{req.buyerCompany || req.buyerName}</p>
              </div>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {req.description}
              </p>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-400">Needed Volume:</span>
                  <span className="font-bold text-slate-900">{req.quantityNeeded} {req.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Unit Price:</span>
                  <span className="font-bold text-emerald-700">₦{req.targetPricePerUnit}/{req.unit.split(' ')[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Delivery Location:</span>
                  <span className="font-semibold text-slate-700">{req.deliveryLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Required Date:</span>
                  <span className="font-semibold text-slate-700">{req.requiredDate}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">
                {req.responsesCount} Farmer Bids
              </span>
              <button
                type="button"
                onClick={() => {
                  onOpenMessageWithBuyer?.(req.buyerId);
                  showToast({
                    title: 'Opening Quotation Chat',
                    message: `Connected with ${req.buyerName} for ${req.cropName}`,
                    variant: 'info'
                  });
                }}
                className="px-3.5 py-1.5 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Submit Quotation</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE REQUEST MODAL */}
      {showNewRequestModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">Post Produce Wanted Request</h3>
              <button type="button" onClick={() => setShowNewRequestModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Crop / Agricultural Produce Needed</label>
                <input
                  type="text"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  placeholder="e.g. Hydroponic Butterhead Lettuce"
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains & Cereals">Grains & Cereals</option>
                    <option value="Tubers & Roots">Tubers & Roots</option>
                    <option value="Poultry & Eggs">Poultry & Eggs</option>
                    <option value="Fish & Seafood">Fish & Seafood</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Urgency</label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as any)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="Standard">Standard Procurement</option>
                    <option value="Urgent">Urgent (Within 48h)</option>
                    <option value="High Volume">High Volume Standing Contract</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    min={1}
                    value={quantityNeeded}
                    onChange={(e) => setQuantityNeeded(parseInt(e.target.value) || 1)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="crates"
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Target Price (₦)</label>
                  <input
                    type="number"
                    step="0.5"
                    min={1}
                    value={targetPricePerUnit}
                    onChange={(e) => setTargetPricePerUnit(parseFloat(e.target.value) || 1)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Required Delivery Date</label>
                <input
                  type="date"
                  value={requiredDate}
                  onChange={(e) => setRequiredDate(e.target.value)}
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Quality Specs & Instructions</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail grading, refrigeration needs, or preferred packaging..."
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow"
              >
                Publish Request to Verified Farmers
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
