import React, { useState } from 'react';
import {
  Building2,
  UtensilsCrossed,
  Store,
  Layers,
  Calculator,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Send,
  Sparkles,
  FileText,
  ShoppingCart,
  Zap,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface BulkPurchasingPageProps {
  onProceedToCheckout?: () => void;
}

export const BulkPurchasingPage: React.FC<BulkPurchasingPageProps> = ({
  onProceedToCheckout
}) => {
  const { products, addToCart, showToast } = useApp();

  // Bulk calculator states
  const [selectedProduceId, setSelectedProduceId] = useState(products[0]?.id || '');
  const [orderQty, setOrderQty] = useState(100);
  const [bulkJustAdded, setBulkJustAdded] = useState(false);

  // RFQ Form states
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('Restaurant / Hospitality');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [targetProduce, setTargetProduce] = useState('Roma Tomatoes & Bell Peppers');
  const [estimatedMonthlyVolume, setEstimatedMonthlyVolume] = useState('5 - 10 Metric Tons');
  const [deliveryFrequency, setDeliveryFrequency] = useState('Weekly Standing Delivery');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  const [rfqSuccessMessage, setRfqSuccessMessage] = useState('');

  // Selected produce calculation
  const currentProduce = products.find(p => p.id === selectedProduceId) || products[0];

  const handleSelectProduce = (id: string) => {
    setSelectedProduceId(id);
    const nextProd = products.find(p => p.id === id);
    if (nextProd) {
      setOrderQty(Math.max(nextProd.minOrderQty, Math.min(nextProd.availableQty, 100)));
    }
  };

  const bestTier = currentProduce.bulkDiscounts
    ?.slice()
    .sort((a, b) => b.minQty - a.minQty)
    .find(t => orderQty >= t.minQty);

  const activeUnitPrice = bestTier ? bestTier.pricePerUnit : currentProduce.price;
  const standardCost = currentProduce.price * orderQty;
  const bulkCost = activeUnitPrice * orderQty;
  const totalSavings = standardCost - bulkCost;

  const handleAddBulkToCart = () => {
    addToCart(currentProduce, orderQty);
    setBulkJustAdded(true);
    setTimeout(() => setBulkJustAdded(false), 1800);
  };

  const handleBuyBulkNow = () => {
    addToCart(currentProduce, orderQty);
    onProceedToCheckout?.();
  };

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRfqSubmitted(true);
    setTimeout(() => {
      setRfqSubmitted(false);
      setRfqSuccessMessage(`RFQ submitted for ${businessName || 'your business'}! Our procurement desk will respond within 4 business hours.`);
      showToast({
        title: 'Enterprise RFQ Submitted',
        message: 'Our commercial procurement desk will respond within 4 business hours.',
        variant: 'success'
      });
      setBusinessName('');
      setContactPerson('');
      setEmail('');
      setPhone('');
      setAdditionalRequirements('');
    }, 900);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-forest-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-800 border border-forest-600 text-xs font-bold text-emerald-300">
            <Building2 className="w-3.5 h-3.5" />
            <span>Commercial & Enterprise Procurement Desk</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Wholesale Produce Sourcing For High-Volume Businesses
          </h1>
          <p className="text-xs sm:text-sm text-forest-200 leading-relaxed max-w-2xl">
            Restaurants, supermarket chains, industrial processors, and exporters: lock in guaranteed harvest quotas, standardized quality grades, and cold-chain distribution at direct producer costs.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-semibold text-forest-100">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Contract Supply Guarantees
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Pallet & Truckload Sizing
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dedicated Account Manager
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Bulk Savings Calculator */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 font-display flex items-center gap-2">
              <Calculator className="w-5 h-5 text-forest-700" />
              <span>Interactive Wholesale Volume Calculator</span>
            </h2>
            <p className="text-xs text-slate-500">
              Calculate automated volume discounts based on order quantity
            </p>
          </div>
          <span className="text-xs font-bold text-forest-700 bg-forest-50 px-3 py-1 rounded-xl">
            Live Tier Pricing Engine
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Select Agricultural Produce
              </label>
              <select
                value={selectedProduceId}
                onChange={(e) => handleSelectProduce(e.target.value)}
                className="w-full text-xs font-semibold p-3 bg-slate-50 border border-slate-200 rounded-xl"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.title} (₦{p.price}/{p.unit}) — {p.farmName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1.5">
                <span>Order Volume:</span>
                <span className="text-forest-900 font-black text-sm">
                  {orderQty} {currentProduce.unit}s
                </span>
              </div>
              <input
                type="range"
                min={currentProduce.minOrderQty}
                max={Math.min(currentProduce.availableQty, 500)}
                step={5}
                value={orderQty}
                onChange={(e) => setOrderQty(parseInt(e.target.value))}
                className="w-full accent-forest-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Min: {currentProduce.minOrderQty} {currentProduce.unit}s</span>
                <span>Max: {currentProduce.availableQty} {currentProduce.unit}s</span>
              </div>
            </div>

            {/* Bulk tiers table */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 block">Producer Bulk Tiers:</span>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-xl bg-white border border-slate-200">
                  <p className="text-[10px] text-slate-400 font-bold">Standard</p>
                  <p className="font-bold text-slate-900">₦{currentProduce.price}</p>
                </div>
                {currentProduce.bulkDiscounts?.map((tier, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setOrderQty(Math.min(currentProduce.availableQty, tier.minQty))}
                    className={`p-2 rounded-xl border transition-all cursor-pointer active:scale-95 ${orderQty >= tier.minQty ? 'bg-forest-600 text-white font-bold border-forest-600' : 'bg-white border-slate-200 text-slate-700 hover:border-forest-400'
                      }`}
                  >
                    <p className={`text-[10px] font-bold ${orderQty >= tier.minQty ? 'text-forest-100' : 'text-slate-400'}`}>
                      {tier.minQty}+ {currentProduce.unit}s
                    </p>
                    <p className="font-bold">₦{tier.pricePerUnit}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calculator Output Card */}
          <div className="bg-forest-900 text-white p-6 sm:p-8 rounded-3xl space-y-5 shadow-lg">
            <h4 className="font-bold text-sm uppercase tracking-wider text-forest-300 font-display">
              Commercial Order Quotation
            </h4>

            <div className="space-y-3 border-b border-forest-800 pb-4 text-xs">
              <div className="flex justify-between text-forest-200">
                <span>Selected Crop:</span>
                <span className="font-bold text-white text-right">{currentProduce.title}</span>
              </div>
              <div className="flex justify-between text-forest-200">
                <span>Order Volume:</span>
                <span className="font-bold text-white">{orderQty} {currentProduce.unit}s</span>
              </div>
              <div className="flex justify-between text-forest-200">
                <span>Applied Unit Price:</span>
                <span className="font-bold text-amber-300">₦{activeUnitPrice} / {currentProduce.unit}</span>
              </div>
            </div>

            <div className="space-y-2">
              {totalSavings > 0 && (
                <div className="flex justify-between text-xs text-emerald-400 font-bold">
                  <span>Bulk Volume Savings:</span>
                  <span>-₦{totalSavings.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-sm font-bold text-forest-200">Estimated Total:</span>
                <span className="text-3xl font-black text-white font-display">
                  ₦{bulkCost.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="p-3 bg-forest-950/60 rounded-xl border border-forest-800 text-[11px] text-forest-300 leading-relaxed">
              Protected by FarmConnect Escrow. Includes preliminary cold-chain inspection certificate.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleAddBulkToCart}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs shadow transition-all active:scale-95 flex items-center justify-center gap-1.5 ${bulkJustAdded
                    ? 'bg-emerald-500 text-white'
                    : 'bg-forest-700 hover:bg-forest-600 text-white'
                  }`}
              >
                {bulkJustAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                <span>{bulkJustAdded ? 'Bulk Added ✓' : 'Add Bulk to Basket'}</span>
              </button>
              <button
                type="button"
                onClick={handleBuyBulkNow}
                className="w-full py-3 px-4 rounded-xl bg-harvest-500 hover:bg-harvest-400 active:scale-95 text-slate-900 font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5"
              >
                <Zap className="w-4 h-4" />
                <span>Buy With Escrow</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enterprise RFQ Submission Form */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="max-w-2xl space-y-1">
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
            Custom Procurement Requirements
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 font-display">
            Submit a Request for Quotation (RFQ)
          </h2>
          <p className="text-xs text-slate-500">
            Need 50+ metric tons, container shipments, or custom weekly standing harvest contracts? Submit your specifications directly to our agricultural trade desk.
          </p>
        </div>

        <form onSubmit={handleRfqSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Company / Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Apex Food Industries Ltd"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Classification</label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
              >
                <option value="Restaurant / Hospitality">Restaurant / Hospitality Chain</option>
                <option value="Supermarket / Retail">Supermarket / Retail Chain</option>
                <option value="Food Processing / Factory">Food Processing / Factory</option>
                <option value="Agricultural Wholesaler">Agricultural Wholesaler / Aggregator</option>
                <option value="Export Trading House">Export Trading House</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Contact Officer Name</label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="e.g. Sarah Lin (Procurement Lead)"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="procurement@company.com"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Telephone / WhatsApp</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Required Crops / Commodities</label>
              <input
                type="text"
                value={targetProduce}
                onChange={(e) => setTargetProduce(e.target.value)}
                placeholder="e.g. Yellow Maize, Irish Potatoes, Tilapia"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Monthly Volume</label>
              <select
                value={estimatedMonthlyVolume}
                onChange={(e) => setEstimatedMonthlyVolume(e.target.value)}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
              >
                <option value="1 - 5 Metric Tons">1 - 5 Metric Tons</option>
                <option value="5 - 20 Metric Tons">5 - 20 Metric Tons</option>
                <option value="20 - 50 Metric Tons">20 - 50 Metric Tons</option>
                <option value="50+ Metric Tons">50+ Metric Tons (Container / Fleet)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Supply Schedule</label>
              <select
                value={deliveryFrequency}
                onChange={(e) => setDeliveryFrequency(e.target.value)}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
              >
                <option value="Weekly Standing Delivery">Weekly Standing Delivery</option>
                <option value="Bi-Weekly Scheduled Batches">Bi-Weekly Scheduled Batches</option>
                <option value="Monthly Bulk Influx">Monthly Bulk Influx</option>
                <option value="Single Spot Bulk Purchase">Single Spot Bulk Purchase</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Quality Specs & Packaging Guidelines (Optional)
            </label>
            <textarea
              rows={3}
              value={additionalRequirements}
              onChange={(e) => setAdditionalRequirements(e.target.value)}
              placeholder="Specify maximum moisture content, brix rating, crate sizing, or temperature delivery requirements..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl"
            />
          </div>

          <button
            type="submit"
            disabled={rfqSubmitted}
            className="px-8 py-3.5 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{rfqSubmitted ? 'Submitting Quotation...' : 'Submit Enterprise RFQ'}</span>
          </button>

          {rfqSuccessMessage && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{rfqSuccessMessage}</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
