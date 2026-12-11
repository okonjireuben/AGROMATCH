import React, { useState } from 'react';
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Plus,
  Edit3,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
  MapPin,
  ShieldCheck,
  Upload,
  Camera,
  MessageSquare,
  FileText,
  AlertCircle,
  BarChart2,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { Product, Order, OrderStatus, ProductCategory, ProductGrade } from '../types';
import { useApp } from '../context/AppContext';

interface FarmerDashboardProps {
  onViewProduct?: (product: Product) => void;
  onOpenMessages?: (partnerId?: string) => void;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  onViewProduct,
  onOpenMessages
}) => {
  const {
    currentUser,
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateCurrentUserProfile,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'profile'>('overview');

  // Filter products and orders belonging to this farmer
  const farmerProducts = products.filter(p => p.farmerId === currentUser.id);
  const farmerOrders = orders.filter(o => o.farmerId === currentUser.id);

  // Statistics
  const totalProducts = farmerProducts.length;
  const activeListings = farmerProducts.filter(p => p.status === 'active').length;
  const totalOrders = farmerOrders.length;
  const completedSales = farmerOrders.filter(o => o.status === 'Delivered').length;
  const totalRevenue = farmerOrders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  // Product Add / Edit Modal state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Product Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Vegetables');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(25);
  const [unit, setUnit] = useState<Product['unit']>('crate');
  const [availableQty, setAvailableQty] = useState<number>(50);
  const [minOrderQty, setMinOrderQty] = useState<number>(2);
  const [grade, setGrade] = useState<ProductGrade>('Grade A (Export/Premium)');
  const [imageUrl, setImageUrl] = useState('');
  const [harvestDate, setHarvestDate] = useState('2026-11-15');
  const [isOrganic, setIsOrganic] = useState(true);
  const [bulkTierQty, setBulkTierQty] = useState<number>(10);
  const [bulkTierPrice, setBulkTierPrice] = useState<number>(22);

  // Verification upload simulation
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Handle open Add Product
  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setTitle('');
    setCategory('Vegetables');
    setDescription('');
    setPrice(25);
    setUnit('crate');
    setAvailableQty(100);
    setMinOrderQty(2);
    setGrade('Grade A (Export/Premium)');
    setImageUrl('https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80');
    setHarvestDate(new Date().toISOString().split('T')[0]);
    setIsOrganic(true);
    setBulkTierQty(10);
    setBulkTierPrice(22);
    setShowProductModal(true);
  };

  // Handle open Edit Product
  const handleOpenEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setTitle(prod.title);
    setCategory(prod.category);
    setDescription(prod.description);
    setPrice(prod.price);
    setUnit(prod.unit);
    setAvailableQty(prod.availableQty);
    setMinOrderQty(prod.minOrderQty);
    setGrade(prod.grade);
    setImageUrl(prod.images[0] || '');
    setHarvestDate(prod.harvestDate);
    setIsOrganic(prod.isOrganic);
    if (prod.bulkDiscounts && prod.bulkDiscounts.length > 0) {
      setBulkTierQty(prod.bulkDiscounts[0].minQty);
      setBulkTierPrice(prod.bulkDiscounts[0].pricePerUnit);
    }
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload = {
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmerAvatar: currentUser.avatar,
      farmName: currentUser.companyName || currentUser.farmDetails?.farmName || 'My Farm',
      verifiedFarmer: currentUser.verified,
      title,
      category,
      description,
      price,
      unit,
      availableQty,
      minOrderQty,
      grade,
      location: currentUser.location,
      region: 'North Central',
      images: [imageUrl || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80'],
      harvestDate,
      isOrganic,
      inSeason: true,
      bulkDiscounts: [
        { minQty: bulkTierQty, pricePerUnit: bulkTierPrice }
      ],
      status: 'active' as const,
      deliveryOptions: ['farm_pickup' as const, 'local_delivery' as const, 'interstate_shipping' as const]
    };

    if (editingProductId) {
      updateProduct(editingProductId, productPayload);
    } else {
      addProduct(productPayload);
    }

    setShowProductModal(false);
  };

  // Farm Profile state
  const [farmName, setFarmName] = useState(currentUser.farmDetails?.farmName || currentUser.companyName || '');
  const [acreage, setAcreage] = useState(currentUser.farmDetails?.acreage || '45 Acres');
  const [farmerBio, setFarmerBio] = useState(currentUser.bio || '');

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({
      companyName: farmName,
      bio: farmerBio,
      farmDetails: {
        ...(currentUser.farmDetails || {
          farmName,
          acreage,
          primaryCrops: ['Roma Tomatoes', 'Irish Potatoes'],
          photos: [],
          certifications: ['NAFDAC Certified'],
          harvestSchedule: 'Weekly batches'
        }),
        farmName,
        acreage
      }
    });
    showToast({
      title: 'Farm Profile Updated',
      message: `${farmName} details have been saved.`,
      variant: 'success'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner / Welcome */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-forest-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center gap-4 relative z-10">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-forest-400 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black font-display">{currentUser.name}</h1>
              {currentUser.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-400/40">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Producer
                </span>
              )}
            </div>
            <p className="text-xs text-forest-200 font-medium">
              {currentUser.farmDetails?.farmName || currentUser.companyName || 'FarmConnect Producer'} • {currentUser.location}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Escrow Wallet Standing: Guaranteed On-Time Settlement
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            type="button"
            onClick={handleOpenAddProduct}
            className="px-4 py-2.5 bg-harvest-500 hover:bg-harvest-400 active:scale-95 text-slate-900 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Produce Listing</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenMessages?.()}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 active:scale-95 text-white font-semibold text-xs rounded-xl backdrop-blur-sm border border-white/20 transition-all flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Buyer Inquiries</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Products</span>
            <Package className="w-4 h-4 text-forest-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 font-display">{totalProducts}</p>
          <p className="text-[11px] text-forest-700 font-medium">{activeListings} Active in Store</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Active Listings</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 font-display">{activeListings}</p>
          <p className="text-[11px] text-slate-500">Live on Marketplace</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Orders</span>
            <ShoppingCart className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 font-display">{totalOrders}</p>
          <p className="text-[11px] text-amber-700 font-medium">{farmerOrders.filter(o => o.status === 'Pending').length} Pending Dispatch</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Completed Sales</span>
            <ShieldCheck className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 font-display">{completedSales}</p>
          <p className="text-[11px] text-blue-700 font-medium">100% Escrow Released</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-1 col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-forest-900 font-display">
            ₦{totalRevenue.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14.2% this month
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 gap-2 sm:gap-6">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${activeTab === 'overview' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Sales & Activity Overview</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('products')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${activeTab === 'products' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
        >
          <Package className="w-4 h-4" />
          <span>My Product Listings ({farmerProducts.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${activeTab === 'orders' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Incoming Orders ({farmerOrders.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${activeTab === 'profile' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
        >
          <Camera className="w-4 h-4" />
          <span>Farm Profile & Audit</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW & CHARTS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sales Chart (Visual Bar representation) */}
            <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base font-display">
                    Monthly Sales & Revenue Performance
                  </h3>
                  <p className="text-xs text-slate-500">Gross revenue generated from wholesale orders (₦)</p>
                </div>
                <span className="text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-1 rounded-lg">
                  2026 Season
                </span>
              </div>

              {/* Chart Bars */}
              <div className="h-56 pt-6 flex items-end justify-between gap-3 px-2 border-b border-slate-100">
                {[
                  { month: 'Jun', amount: 1800, height: '40%' },
                  { month: 'Jul', amount: 2400, height: '55%' },
                  { month: 'Aug', amount: 3100, height: '70%' },
                  { month: 'Sep', amount: 2800, height: '62%' },
                  { month: 'Oct', amount: 4200, height: '88%' },
                  { month: 'Nov', amount: 4800, height: '96%', active: true },
                ].map((item) => (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group relative">
                    {/* Tooltip */}
                    <div className="absolute -top-8 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow pointer-events-none">
                      ₦{item.amount.toLocaleString()}
                    </div>
                    <div
                      style={{ height: item.height }}
                      className={`w-full rounded-t-xl transition-all duration-500 ${item.active
                          ? 'bg-gradient-to-t from-forest-700 to-emerald-500 group-hover:brightness-110'
                          : 'bg-forest-100 group-hover:bg-forest-200'
                        }`}
                    />
                    <span className="text-[11px] font-bold text-slate-500">{item.month}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <span>Peak Harvesting: October - November</span>
                <span className="font-bold text-forest-900">Total YTD Volume: ₦19,100</span>
              </div>
            </div>

            {/* Produce Breakdown Distribution */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Top Demand Produce
              </h3>
              <p className="text-xs text-slate-500">Breakdown of orders by crop</p>

              <div className="space-y-3 pt-2">
                {[
                  { crop: 'Roma Tomatoes (Greenhouse)', share: 55, color: 'bg-emerald-600' },
                  { crop: 'Nicola Irish Potatoes', share: 25, color: 'bg-amber-500' },
                  { crop: 'Bell Peppers (Tri-Color)', share: 15, color: 'bg-blue-600' },
                  { crop: 'Other Seasonal', share: 5, color: 'bg-slate-400' },
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{item.crop}</span>
                      <span>{item.share}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.share}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-[11px] text-slate-500">
                  Tip: Buyers are actively requesting <strong>Roma Tomatoes</strong> in bulk for the upcoming festive hospitality season.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Your Listed Produce</h3>
              <p className="text-xs text-slate-500">Manage crop prices, inventory, bulk tiers, and harvest schedules</p>
            </div>
            <button
              type="button"
              onClick={handleOpenAddProduct}
              className="px-4 py-2.5 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Produce</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farmerProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-slate-100">
                    <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold bg-white/90 text-forest-900 px-2 py-0.5 rounded-full shadow-xs">
                      {p.grade.split(' ')[0]}
                    </span>
                    <span className={`absolute top-2.5 right-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs ${p.status === 'active' ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-white'
                      }`}>
                      {p.status === 'active' ? 'Live' : 'Hidden'}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{p.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{p.description}</p>

                    <div className="pt-2 flex items-baseline justify-between">
                      <span className="text-lg font-black text-forest-900">₦{p.price} / {p.unit}</span>
                      <span className="text-xs text-slate-500">Stock: <strong>{p.availableQty} {p.unit}s</strong></span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onViewProduct?.(p)}
                    className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" /> View
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEditProduct(p)}
                      className="p-2 text-forest-700 hover:text-forest-900 hover:bg-forest-50 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete ${p.title}?`)) {
                          deleteProduct(p.id);
                        }
                      }}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg text-xs font-semibold transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INCOMING ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Incoming Wholesale Orders</h3>
              <p className="text-xs text-slate-500">Accept, pack, and dispatch buyer produce orders</p>
            </div>
          </div>

          {farmerOrders.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
              No orders received yet for this producer.
            </div>
          ) : (
            <div className="space-y-4">
              {farmerOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-slate-900 text-sm">Order #{ord.orderNumber}</span>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                          ord.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                            ord.status === 'Processing' ? 'bg-purple-100 text-purple-800' :
                              ord.status === 'Accepted' ? 'bg-forest-100 text-forest-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                        {ord.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500">
                      Placed: {new Date(ord.createdAt).toLocaleDateString()} • Escrow Status: <strong className="text-emerald-600">{ord.paymentStatus}</strong>
                    </div>
                  </div>

                  {/* Buyer & Items */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-[11px] text-slate-400 font-bold uppercase">Buyer Details</p>
                      <p className="font-bold text-slate-900">{ord.buyerName}</p>
                      <p className="text-slate-600">{ord.buyerCompany}</p>
                      <p className="text-slate-500">{ord.buyerPhone}</p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-[11px] text-slate-400 font-bold uppercase mb-1">Ordered Produce</p>
                      <div className="space-y-1">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between font-medium text-slate-700">
                            <span>{item.quantity} {item.product.unit}s x {item.product.title}</span>
                            <span className="font-bold text-slate-900">₦{item.subtotal.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex justify-between font-black text-forest-900 text-sm mt-2">
                        <span>Total Payable to You:</span>
                        <span>₦{ord.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Status Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {ord.status === 'Pending' && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(ord.id, 'Accepted', 'Farmer confirmed batch readiness')}
                            className="px-3.5 py-1.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow-xs"
                          >
                            Accept Order
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(ord.id, 'Cancelled', 'Farmer out of stock')}
                            className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 font-semibold text-xs rounded-xl"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {ord.status === 'Accepted' && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(ord.id, 'Processing', 'Produce harvested and packed into crates')}
                          className="px-3.5 py-1.5 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-xl shadow-xs"
                        >
                          Mark As Packed / Processing
                        </button>
                      )}

                      {ord.status === 'Processing' && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(ord.id, 'Ready for Pickup', 'Batch packed and ready at farm gate')}
                            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
                          >
                            Ready for Pickup
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(ord.id, 'In Transit', 'Dispatched with cold chain carrier')}
                            className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all"
                          >
                            <Truck className="w-3.5 h-3.5" />
                            <span>Dispatch / In Transit</span>
                          </button>
                        </>
                      )}

                      {(ord.status === 'In Transit' || ord.status === 'Ready for Pickup') && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(ord.id, 'Delivered', 'Delivered to buyer facility')}
                          className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Confirm Delivery</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenMessages?.(ord.buyerId)}
                      className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Chat with Buyer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: FARM PROFILE & AUDIT */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Farm Identity & Credentials</h3>
              <p className="text-xs text-slate-500">Update your farm information and inspection records</p>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Farm / Cooperative Name</label>
                <input
                  type="text"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Total Acreage Under Cultivation</label>
                  <input
                    type="text"
                    value={acreage}
                    onChange={(e) => setAcreage(e.target.value)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Farm Location</label>
                  <input
                    type="text"
                    disabled
                    value={currentUser.location}
                    className="w-full text-xs font-medium p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Farm Bio & Story</label>
                <textarea
                  rows={4}
                  value={farmerBio}
                  onChange={(e) => setFarmerBio(e.target.value)}
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                Save Farm Details
              </button>
            </form>
          </div>

          {/* Verification Status & Document Upload */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="font-bold text-slate-900 text-sm font-display flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-forest-700" />
              <span>Trust & Verification Badge</span>
            </h4>

            <div className={`p-4 rounded-2xl border text-xs space-y-2 ${currentUser.verified
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}>
              <div className="flex items-center gap-2 font-bold">
                {currentUser.verified ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertCircle className="w-4 h-4 text-amber-600" />}
                <span>Status: {currentUser.verified ? 'Verified Producer' : 'Verification Under Review'}</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {currentUser.verified
                  ? 'Your farm has passed satellite location verification and quality audit. Your listings display the verified producer trust badge.'
                  : 'Submit your agricultural registration certificate or cooperative membership ID to fast-track verification.'}
              </p>
            </div>

            {/* Document Upload Simulation */}
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-2">
              <Upload className="w-6 h-6 text-slate-400 mx-auto" />
              <p className="text-xs font-bold text-slate-700">Upload CAC or Cooperative Deed</p>
              <p className="text-[10px] text-slate-400">PDF, JPG, or PNG up to 10MB</p>
              <button
                type="button"
                onClick={() => {
                  setUploadSuccess(true);
                  setTimeout(() => setUploadSuccess(false), 4000);
                }}
                className="mt-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-lg transition-colors"
              >
                Choose Document File
              </button>
              {uploadSuccess && (
                <p className="text-[11px] text-emerald-600 font-bold animate-fade-in">
                  ✓ Document uploaded. Forwarded to Quality Audit Council.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="relative bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden animate-slide-up border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <h3 className="text-base font-bold text-slate-900 font-display">
                {editingProductId ? 'Edit Produce Listing' : 'List New Farm Harvest'}
              </h3>
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="p-1 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Produce Name</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Fresh Greenhouse Roma Tomatoes"
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains & Cereals">Grains & Cereals</option>
                    <option value="Tubers & Roots">Tubers & Roots</option>
                    <option value="Poultry & Eggs">Poultry & Eggs</option>
                    <option value="Fish & Seafood">Fish & Seafood</option>
                    <option value="Dairy Products">Dairy Products</option>
                    <option value="Cash Crops">Cash Crops</option>
                    <option value="Livestock">Livestock</option>
                    <option value="Processed Agricultural Products">Processed Agricultural Products</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quality Grade</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value as ProductGrade)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  >
                    <option value="Grade A (Export/Premium)">Grade A (Export/Premium)</option>
                    <option value="Grade B (Commercial/Retail)">Grade B (Commercial/Retail)</option>
                    <option value="Grade C (Food Processing)">Grade C (Food Processing)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price (₦)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(parseFloat(e.target.value) || 1)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as any)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  >
                    <option value="crate">crate</option>
                    <option value="kg">kg</option>
                    <option value="bag (50kg)">bag (50kg)</option>
                    <option value="ton">ton</option>
                    <option value="carton">carton</option>
                    <option value="dozen">dozen</option>
                    <option value="liter">liter</option>
                    <option value="head">head</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Available Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={availableQty}
                    onChange={(e) => setAvailableQty(parseInt(e.target.value) || 1)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Min Order Qty (MOQ)</label>
                  <input
                    type="number"
                    min="1"
                    value={minOrderQty}
                    onChange={(e) => setMinOrderQty(parseInt(e.target.value) || 1)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Harvest Readiness Date</label>
                  <input
                    type="date"
                    value={harvestDate}
                    onChange={(e) => setHarvestDate(e.target.value)}
                    className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
              </div>

              {/* Bulk Tier Setting */}
              <div className="p-3 bg-forest-50/60 rounded-xl border border-forest-100 space-y-2">
                <span className="text-xs font-bold text-forest-900 block">Wholesale Bulk Discount Tier</span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-600">Min Bulk Qty</label>
                    <input
                      type="number"
                      value={bulkTierQty}
                      onChange={(e) => setBulkTierQty(parseInt(e.target.value) || 10)}
                      className="w-full text-xs font-bold p-2 bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600">Discounted Unit Price (₦)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={bulkTierPrice}
                      onChange={(e) => setBulkTierPrice(parseFloat(e.target.value) || price)}
                      className="w-full text-xs font-bold p-2 bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Produce Image URL</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description & Storage Instructions</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe variety, brix level, harvesting process, packaging, and shelf life..."
                  className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="organic-check"
                  checked={isOrganic}
                  onChange={(e) => setIsOrganic(e.target.checked)}
                  className="rounded text-forest-600 w-4 h-4"
                />
                <label htmlFor="organic-check" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Produce is Certified Organic / Pesticide-Free
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                {editingProductId ? 'Update Listing' : 'Publish Produce Listing'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
