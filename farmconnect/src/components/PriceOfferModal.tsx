import React, { useState } from 'react';
import { X, DollarSign, Send, ShieldCheck, Tag } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface PriceOfferModalProps {
  product: Product | null;
  onClose: () => void;
  onOfferSent?: () => void;
}

export const PriceOfferModal: React.FC<PriceOfferModalProps> = ({
  product,
  onClose,
  onOfferSent
}) => {
  const { sendMessage } = useApp();
  const [proposedPrice, setProposedPrice] = useState<number>(product ? Math.round(product.price * 0.9) : 0);
  const [proposedQty, setProposedQty] = useState<number>(product?.minOrderQty || 10);
  const [note, setNote] = useState('');

  if (!product) return null;

  const currentTotal = product.price * proposedQty;
  const proposedTotal = proposedPrice * proposedQty;
  const discountPercent = Math.round(((product.price - proposedPrice) / product.price) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const offerContent = `I would like to submit a direct price offer for ${proposedQty} ${product.unit}s of ${product.title} at ₦${proposedPrice}/${product.unit} (Total: ₦${proposedTotal.toLocaleString()}). ${note}`;

    sendMessage(product.farmerId, offerContent, {
      productId: product.id,
      productTitle: product.title,
      productImage: product.images[0],
      inquiryType: 'price_offer',
      proposedPrice,
      proposedQty
    });

    onOfferSent?.();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden animate-slide-up border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-forest-700" />
            <h3 className="text-base font-bold text-slate-900 font-display">
              Make a Direct Price Offer
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Produce snippet */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <img 
              src={product.images[0]} 
              alt={product.title} 
              className="w-14 h-14 rounded-xl object-cover bg-slate-200" 
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate">{product.title}</h4>
              <p className="text-[11px] text-slate-500">Farmer: {product.farmerName} • {product.farmName}</p>
              <p className="text-xs font-extrabold text-forest-900 mt-0.5">
                Current List Price: ₦{product.price}/{product.unit}
              </p>
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Proposed Quantity ({product.unit}s)
              </label>
              <input 
                type="number"
                min={product.minOrderQty}
                max={product.availableQty}
                value={proposedQty}
                onChange={(e) => setProposedQty(parseInt(e.target.value) || product.minOrderQty)}
                className="w-full text-sm font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                required
              />
              <span className="text-[10px] text-slate-400">Min: {product.minOrderQty} {product.unit}s</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Offer Price (₦ / {product.unit})
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">₦</span>
                <input 
                  type="number"
                  step="0.5"
                  min={1}
                  value={proposedPrice}
                  onChange={(e) => setProposedPrice(parseFloat(e.target.value) || 1)}
                  className="w-full text-sm font-bold pl-7 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>
              <span className="text-[10px] text-amber-600 font-semibold">
                {discountPercent > 0 ? `${discountPercent}% below listing` : 'At or above list price'}
              </span>
            </div>
          </div>

          {/* Total comparison */}
          <div className="p-3.5 bg-forest-50/70 border border-forest-100 rounded-2xl flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-500 block text-[11px]">List Total: ₦{currentTotal.toLocaleString()}</span>
              <span className="text-slate-800 font-extrabold text-sm block">
                Proposed Total: ₦{proposedTotal.toLocaleString()}
              </span>
            </div>
            <span className="px-2.5 py-1 bg-white font-bold text-forest-800 rounded-lg shadow-sm border border-forest-200">
              Escrow Eligible
            </span>
          </div>

          {/* Message / terms */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Note or Delivery Requirements (Optional)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., We require delivery by Thursday morning to our restaurant dock..."
              className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
            />
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-forest-600 flex-shrink-0" />
            <span>Offers are non-binding until accepted by the farmer and confirmed in escrow.</span>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-forest-700 hover:bg-forest-800 active:scale-[0.99] text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" /> Submit Offer to Farmer
          </button>
        </form>
      </div>
    </div>
  );
};
