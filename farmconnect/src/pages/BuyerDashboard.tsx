import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Clock, 
  MapPin, 
  Truck, 
  CheckCircle2, 
  Heart, 
  FileText, 
  Star, 
  MessageSquare, 
  Plus, 
  Trash2, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Search,
  AlertCircle
} from 'lucide-react';
import { Order, Product, UserProfile } from '../types';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { ReceiptModal } from '../components/ReceiptModal';

interface BuyerDashboardProps {
  onNavigate: (page: string) => void;
  onViewProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onOpenMessages?: (partnerId?: string) => void;
}

export const BuyerDashboard: React.FC<BuyerDashboardProps> = ({
  onNavigate,
  onViewProduct,
  onBuyNow,
  onOpenMessages
}) => {
  const { 
    currentUser, 
    orders, 
    products, 
    allUsers, 
    savedFarmerIds, 
    savedProductIds, 
    toggleSaveFarmer, 
    toggleSaveProduct,
    addReview,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'orders' | 'favorites' | 'farmers' | 'addresses'>('orders');
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);

  // Filter orders for this buyer
  const buyerOrders = orders.filter(o => o.buyerId === currentUser.id);

  // Saved products
  const savedProducts = products.filter(p => savedProductIds.includes(p.id));

  // Saved farmers
  const savedFarmers = allUsers.filter(u => u.role === 'farmer' && savedFarmerIds.includes(u.id));

  // Saved delivery addresses state
  const [savedAddresses, setSavedAddresses] = useState([
    {
      id: 'addr-1',
      title: 'Main Kitchen Bay / Receiving Dock',
      street: '14 Adeleke Adedoyin St',
      city: 'Victoria Island',
      state: 'Lagos',
      zip: '101241',
      isDefault: true,
      notes: 'Loading dock accessible for 10-ton refrigerated trucks'
    },
    {
      id: 'addr-2',
      title: 'Secondary Branch / Cold Storage',
      street: 'Plot 482 Cadastral Zone B05',
      city: 'Utako',
      state: 'Abuja FCT',
      zip: '900108',
      isDefault: false,
      notes: 'Forklift on site 8am-5pm'
    }
  ]);

  const [newAddrTitle, setNewAddrTitle] = useState('');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('');
  const [newAddrState, setNewAddrState] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);

  // Review modal state
  const [reviewOrder, setReviewOrder] = useState<Order | null>(null);
  const [ratingVal, setRatingVal] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrTitle || !newAddrStreet) return;
    setSavedAddresses(prev => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        title: newAddrTitle,
        street: newAddrStreet,
        city: newAddrCity || 'Lagos',
        state: newAddrState || 'Lagos State',
        zip: '100001',
        isDefault: false,
        notes: ''
      }
    ]);
    setNewAddrTitle('');
    setNewAddrStreet('');
    setNewAddrCity('');
    setNewAddrState('');
    setShowAddAddress(false);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewOrder) return;

    reviewOrder.items.forEach(item => {
      addReview({
        productId: item.product.id,
        productTitle: item.product.title,
        farmerId: reviewOrder.farmerId,
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        buyerCompany: currentUser.companyName,
        rating: ratingVal,
        comment: reviewText,
        verifiedPurchase: true
      });
    });

    setReviewOrder(null);
    setReviewText('');
    showToast({
      title: 'Review Verified & Posted',
      message: 'Thank you for rating your agricultural produce order.',
      variant: 'success'
    });
  };

  const totalSpent = buyerOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Buyer Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-forest-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name} 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-md" 
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black font-display">{currentUser.name}</h1>
              <span className="text-[11px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-400/40">
                {currentUser.role.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              {currentUser.companyName || 'Commercial Buyer'} • {currentUser.location}
            </p>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Escrow Protected Trade Account
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="px-4 py-2.5 bg-forest-600 hover:bg-forest-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Browse Produce Catalog</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('requests')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl backdrop-blur-sm border border-white/20 transition-colors"
          >
            Produce Wanted Request
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-400 font-medium">Active Shipments</span>
          <p className="text-2xl font-black text-slate-900 font-display">
            {buyerOrders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
          </p>
          <p className="text-[11px] text-blue-700 font-semibold">Cold Chain Tracking</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Orders Placed</span>
          <p className="text-2xl font-black text-slate-900 font-display">{buyerOrders.length}</p>
          <p className="text-[11px] text-slate-500">{buyerOrders.filter(o => o.status === 'Delivered').length} Completed</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-400 font-medium">Saved Produce</span>
          <p className="text-2xl font-black text-forest-900 font-display">{savedProducts.length}</p>
          <p className="text-[11px] text-forest-700 font-semibold">Favorites Wishlist</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Procurement Spent</span>
          <p className="text-2xl font-black text-forest-900 font-display">
            ₦{totalSpent.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold">Direct Farm Pricing</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-3 sm:gap-6">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'orders' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>My Orders & Tracking ({buyerOrders.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('favorites')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'favorites' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Saved Produce ({savedProducts.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('farmers')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'farmers' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Followed Farmers ({savedFarmers.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('addresses')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'addresses' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Delivery Addresses ({savedAddresses.length})</span>
        </button>
      </div>

      {/* TAB 1: ORDERS & TRACKING */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {buyerOrders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">You have not placed any orders yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Explore our catalog of certified organic produce, bulk grains, and poultry with guaranteed escrow protection.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('marketplace')}
                className="px-5 py-2.5 bg-forest-700 text-white font-bold text-xs rounded-xl shadow"
              >
                Start Procuring
              </button>
            </div>
          ) : (
            buyerOrders.map((ord) => (
              <div 
                key={ord.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-base font-black text-slate-900 font-display">
                      Order #{ord.orderNumber}
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                      ord.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                      ord.status === 'Processing' ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {ord.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedReceiptOrder(ord)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Download Receipt</span>
                    </button>
                    {ord.status === 'Delivered' && (
                      <button
                        type="button"
                        onClick={() => setReviewOrder(ord)}
                        className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
                      >
                        <Star className="w-3.5 h-3.5" />
                        <span>Rate & Review</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress bar timeline */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-forest-700" /> Dispatch Progress
                  </p>
                  
                  {/* Status Steps */}
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    {[
                      { label: 'Pending', step: 1 },
                      { label: 'Accepted', step: 2 },
                      { label: 'In Transit', step: 3 },
                      { label: 'Delivered', step: 4 },
                    ].map((st, i) => {
                      const isComplete = 
                        (ord.status === 'Pending' && st.step <= 1) ||
                        (ord.status === 'Accepted' && st.step <= 2) ||
                        (ord.status === 'Processing' && st.step <= 2) ||
                        (ord.status === 'In Transit' && st.step <= 3) ||
                        (ord.status === 'Delivered' && st.step <= 4);

                      return (
                        <div key={i} className="flex flex-col items-center">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-1 transition-colors ${
                            isComplete ? 'bg-forest-700 text-white shadow-xs' : 'bg-slate-200 text-slate-500'
                          }`}>
                            {isComplete ? '✓' : st.step}
                          </div>
                          <span className={`text-[11px] font-semibold ${isComplete ? 'text-forest-900 font-bold' : 'text-slate-400'}`}>
                            {st.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {ord.trackingNumber && (
                    <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
                      <span>Tracking Code: <strong className="text-slate-900">{ord.trackingNumber}</strong> ({ord.carrier})</span>
                      <span className="text-emerald-700 font-semibold">Cold Chain Temperature Verified</span>
                    </div>
                  )}
                </div>

                {/* Items & Farmer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-400 font-bold uppercase">Produce Items</p>
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl">
                        <img src={item.product.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-900 truncate">{item.product.title}</p>
                          <p className="text-slate-500">{item.quantity} {item.product.unit}s @ ₦{item.unitPrice}/{item.product.unit}</p>
                        </div>
                        <span className="font-bold text-slate-900">₦{item.subtotal.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <p className="text-[11px] text-slate-400 font-bold uppercase">Producer & Delivery Details</p>
                    <p className="font-bold text-slate-900">Farmer: {ord.farmerName} ({ord.farmName})</p>
                    {ord.deliveryAddress && (
                      <p className="text-slate-600">
                        Deliver to: {ord.deliveryAddress.street}, {ord.deliveryAddress.city}
                      </p>
                    )}
                    <div className="pt-2 border-t border-slate-200/60 flex justify-between font-black text-slate-900 text-sm">
                      <span>Grand Total:</span>
                      <span className="text-forest-900">₦{ord.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: SAVED PRODUCTS */}
      {activeTab === 'favorites' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 font-display">Your Saved Agricultural Produce</h3>
            <span className="text-xs text-slate-500">{savedProducts.length} items saved</span>
          </div>

          {savedProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-400 text-xs">
              No produce saved to favorites yet. Click the heart icon on any product in the marketplace!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onViewDetails={onViewProduct} onBuyNow={onBuyNow} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FOLLOWED FARMERS */}
      {activeTab === 'farmers' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 font-display">Preferred & Followed Farmers</h3>
            <span className="text-xs text-slate-500">{savedFarmers.length} farmers</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedFarmers.map((f) => (
              <div 
                key={f.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4"
              >
                <img src={f.avatar} alt="" className="w-14 h-14 rounded-2xl object-cover" />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 text-base">{f.name}</h4>
                    <button
                      type="button"
                      onClick={() => toggleSaveFarmer(f.id)}
                      className="text-xs font-semibold text-slate-400 hover:text-red-500"
                    >
                      Unfollow
                    </button>
                  </div>
                  <p className="text-xs text-forest-700 font-semibold">{f.farmDetails?.farmName}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {f.location}
                  </p>
                  <div className="pt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenMessages?.(f.id)}
                      className="px-3 py-1.5 bg-forest-100 hover:bg-forest-200 active:scale-95 text-forest-900 font-bold text-xs rounded-xl transition-all"
                    >
                      Message
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('marketplace')}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                    >
                      View Produce
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: DELIVERY ADDRESSES */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Receiving & Delivery Facilities</h3>
              <p className="text-xs text-slate-500">Manage kitchen, supermarket, and storage warehouse drop-off points</p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddAddress(!showAddAddress)}
              className="px-4 py-2 bg-forest-700 text-white font-bold text-xs rounded-xl shadow flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Facility Address</span>
            </button>
          </div>

          {showAddAddress && (
            <form onSubmit={handleAddAddress} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 animate-slide-up">
              <h4 className="font-bold text-slate-900 text-sm">New Delivery Location</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Facility Name / Label</label>
                  <input
                    type="text"
                    value={newAddrTitle}
                    onChange={(e) => setNewAddrTitle(e.target.value)}
                    placeholder="e.g. Central Restaurant Commissary"
                    className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Street Address</label>
                  <input
                    type="text"
                    value={newAddrStreet}
                    onChange={(e) => setNewAddrStreet(e.target.value)}
                    placeholder="e.g. 24 Commercial Avenue"
                    className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={newAddrCity}
                    onChange={(e) => setNewAddrCity(e.target.value)}
                    placeholder="e.g. Ikeja"
                    className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">State / Province</label>
                  <input
                    type="text"
                    value={newAddrState}
                    onChange={(e) => setNewAddrState(e.target.value)}
                    placeholder="e.g. Lagos State"
                    className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="px-4 py-2 bg-forest-700 text-white font-bold text-xs rounded-xl">Save Address</button>
                <button type="button" onClick={() => setShowAddAddress(false)} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedAddresses.map((addr) => (
              <div key={addr.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{addr.title}</h4>
                  {addr.isDefault && (
                    <span className="text-[10px] font-bold bg-forest-100 text-forest-800 px-2 py-0.5 rounded-full">
                      Default Receiving
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">{addr.street}</p>
                <p className="text-xs text-slate-500">{addr.city}, {addr.state} {addr.zip}</p>
                {addr.notes && (
                  <p className="text-[11px] text-slate-400 italic pt-1 border-t border-slate-100">{addr.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RECEIPT MODAL */}
      <ReceiptModal 
        order={selectedReceiptOrder} 
        onClose={() => setSelectedReceiptOrder(null)} 
      />

      {/* REVIEW RATING MODAL */}
      {reviewOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-base font-display">Rate Your Agricultural Produce</h3>
            <p className="text-xs text-slate-500">
              Reviewing Order #{reviewOrder.orderNumber} from farmer {reviewOrder.farmerName}
            </p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Star Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setRatingVal(s)}
                      className="p-1"
                    >
                      <Star className={`w-6 h-6 ${s <= ratingVal ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Culinary or Retail Feedback</label>
                <textarea
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="How was the freshness, uniformity, packaging, and delivery time?"
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 py-2.5 bg-forest-700 text-white font-bold text-xs rounded-xl">
                  Post Verified Review
                </button>
                <button type="button" onClick={() => setReviewOrder(null)} className="px-4 py-2.5 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
