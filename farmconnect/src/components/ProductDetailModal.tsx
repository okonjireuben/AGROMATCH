import React, { useState, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Leaf, 
  Star, 
  ShoppingCart, 
  MessageSquare, 
  Truck, 
  Calendar, 
  Clock, 
  Layers, 
  Share2, 
  Heart,
  ChevronRight,
  Info,
  DollarSign,
  Check,
  Zap
} from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenMessageWithProduct?: (product: Product) => void;
  onOpenPriceOffer?: (product: Product) => void;
  onProceedToCheckout?: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenMessageWithProduct,
  onOpenPriceOffer,
  onProceedToCheckout
}) => {
  const { addToCart, toggleSaveProduct, isProductSaved, reviews, addReview, currentUser, showToast } = useApp();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState<number>(product?.minOrderQty || 1);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setQuantity(product.minOrderQty || 1);
      setActiveTab('overview');
      setShowReviewForm(false);
      setJustAdded(false);
    }
  }, [product?.id]);

  if (!product) return null;

  const isSaved = isProductSaved(product.id);
  const productReviews = reviews.filter(r => r.productId === product.id);

  // Calculate tier price based on current quantity
  const bestDiscount = product.bulkDiscounts
    ?.slice()
    .sort((a, b) => b.minQty - a.minQty)
    .find(tier => quantity >= tier.minQty);

  const unitPrice = bestDiscount ? bestDiscount.pricePerUnit : product.price;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyWithEscrow = () => {
    addToCart(product, quantity);
    onClose();
    onProceedToCheckout?.();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    showToast({ title: 'Link Copied', message: `${product.title} link copied to clipboard.`, variant: 'info' });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    addReview({
      productId: product.id,
      productTitle: product.title,
      farmerId: product.farmerId,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerCompany: currentUser.companyName,
      rating: reviewRating,
      comment: reviewComment,
      verifiedPurchase: true
    });

    setReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
    >
      <div 
        className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden animate-slide-up max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Marketplace</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-forest-700 font-semibold">{product.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-white text-slate-500 hover:text-slate-800 transition-colors relative"
              title="Share Produce"
            >
              <Share2 className="w-4 h-4" />
              {copiedLink && (
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap">
                  Link copied!
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => toggleSaveProduct(product.id)}
              className="p-2 rounded-full hover:bg-white text-slate-500 hover:text-red-500 transition-colors"
              title="Save to Favorites"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white text-slate-500 hover:text-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Gallery Column */}
            <div className="space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img 
                  src={product.images[selectedImageIndex] || product.images[0]} 
                  alt={product.title} 
                  className="w-full h-full object-cover" 
                />
                {product.isOrganic && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow-sm">
                    <Leaf className="w-3.5 h-3.5" /> Certified Organic
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        selectedImageIndex === idx ? 'border-forest-600 ring-2 ring-forest-100' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Farmer Profile Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src={product.farmerAvatar} 
                    alt={product.farmerName} 
                    className="w-12 h-12 rounded-full object-cover border border-white shadow-sm" 
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-slate-900 text-sm">{product.farmerName}</h4>
                      {product.verifiedFarmer && (
                        <span title="Verified Farmer">
                          <CheckCircle2 className="w-4 h-4 text-forest-600" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-medium">{product.farmName}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {product.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMessageWithProduct?.(product);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-forest-800 bg-forest-100 hover:bg-forest-200 rounded-xl transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Chat
                  </button>
                  {onOpenPriceOffer && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPriceOffer(product);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors"
                    >
                      <DollarSign className="w-3 h-3" /> Make Offer
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Product Purchase Column */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-1 rounded-md">
                    {product.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-forest-100 text-forest-800">
                    <ShieldCheck className="w-3.5 h-3.5" /> {product.grade}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-amber-600 font-bold ml-auto">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400">({product.reviewCount} verified reviews)</span>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display leading-tight mb-3">
                  {product.title}
                </h1>

                {/* Price Display */}
                <div className="bg-forest-50/60 border border-forest-100 rounded-2xl p-4 mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-forest-900 font-display">
                      ₦{unitPrice}
                    </span>
                    <span className="text-sm font-medium text-slate-600">
                      per {product.unit}
                    </span>
                    {bestDiscount && (
                      <span className="ml-2 text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        Bulk Tier Active!
                      </span>
                    )}
                  </div>

                  {/* Bulk discount breakdown */}
                  {product.bulkDiscounts && product.bulkDiscounts.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-forest-100/70">
                      <p className="text-xs font-bold text-forest-900 mb-1.5 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-forest-600" /> Volume Bulk Pricing:
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {product.bulkDiscounts.map((tier, i) => (
                          <button 
                            type="button"
                            key={i}
                            onClick={() => setQuantity(Math.min(product.availableQty, tier.minQty))}
                            className={`text-xs p-2 rounded-lg border text-center transition-all cursor-pointer active:scale-95 ${
                              quantity >= tier.minQty 
                                ? 'bg-forest-600 text-white font-bold border-forest-600 shadow-sm' 
                                : 'bg-white text-slate-700 border-slate-200 hover:border-forest-400 hover:bg-forest-50/40'
                            }`}
                          >
                            <div>{tier.minQty}+ {product.unit}s</div>
                            <div className="text-[13px] font-black">₦{tier.pricePerUnit}/{product.unit}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* Logistics Key Points */}
                <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 mb-6">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <Calendar className="w-4 h-4 text-forest-600" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Harvest Date</p>
                      <p className="font-semibold text-slate-800">{product.harvestDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <Clock className="w-4 h-4 text-forest-600" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Shelf Life</p>
                      <p className="font-semibold text-slate-800">{product.shelfLifeDays || 14} days guaranteed</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <Truck className="w-4 h-4 text-forest-600" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Dispatch Options</p>
                      <p className="font-semibold text-slate-800">Cold Chain & Pickup</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <Info className="w-4 h-4 text-forest-600" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Stock Available</p>
                      <p className="font-semibold text-slate-800">{product.availableQty} {product.unit}s in stock</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity Selector & Action Bar */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-700">Quantity:</span>
                    <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white shadow-sm">
                      <button
                        type="button"
                        onClick={() => setQuantity(prev => Math.max(product.minOrderQty, prev - 1))}
                        className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold transition-colors"
                      >
                        -
                      </button>
                      <input 
                        type="number"
                        min={product.minOrderQty}
                        max={product.availableQty}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(product.minOrderQty, parseInt(e.target.value) || product.minOrderQty))}
                        className="w-16 text-center text-sm font-bold text-slate-900 border-x border-slate-200 py-1.5 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity(prev => Math.min(product.availableQty, prev + 1))}
                        className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      (Min: {product.minOrderQty} {product.unit}s)
                    </span>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] text-slate-400 uppercase font-semibold">Subtotal</p>
                    <p className="text-xl font-black text-forest-900 font-display">
                      ₦{totalPrice.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`w-full py-3 px-5 rounded-2xl active:scale-95 font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 ${
                      justAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-forest-700 hover:bg-forest-800 text-white'
                    }`}
                  >
                    {justAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    <span>{justAdded ? 'Added To Basket!' : 'Add To Basket'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBuyWithEscrow}
                    className="w-full py-3 px-5 rounded-2xl bg-harvest-500 hover:bg-harvest-600 active:scale-95 text-slate-900 font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Buy With Escrow</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tabs: Specs & Reviews */}
          <div className="pt-6 border-t border-slate-200">
            <div className="flex border-b border-slate-200 mb-5 gap-6">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'overview' ? 'border-forest-600 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Agricultural Specifications
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('specs')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'specs' ? 'border-forest-600 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Packaging & Cold Chain
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'reviews' ? 'border-forest-600 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Verified Reviews ({productReviews.length})
              </button>
            </div>

            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
                <div className="bg-slate-50 p-4 rounded-xl space-y-2">
                  <h4 className="font-bold text-slate-900">Agronomic Quality</h4>
                  <p><span className="text-slate-500">Quality Classification:</span> {product.grade}</p>
                  <p><span className="text-slate-500">Organic Status:</span> {product.isOrganic ? 'Pesticide-free Certified' : 'Conventional Clean Agriculture'}</p>
                  <p><span className="text-slate-500">Harvest Stage:</span> Prime Commercial Culinary Maturity</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl space-y-2">
                  <h4 className="font-bold text-slate-900">Origin Traceability</h4>
                  <p><span className="text-slate-500">Farm Location:</span> {product.location}</p>
                  <p><span className="text-slate-500">Geographic Region:</span> {product.region}</p>
                  <p><span className="text-slate-500">Farmer Trust Index:</span> 99.4% On-time dispatch</p>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="bg-slate-50 p-5 rounded-2xl text-sm text-slate-700 space-y-3">
                <p><strong>Storage Recommendation:</strong> {product.storageRequirement || 'Maintain in cool, ventilated environment.'}</p>
                <p><strong>Transit Protection:</strong> Food-grade ventilated crates/sacks with protective liners for zero transit bruising.</p>
                <p><strong>Inspection Guarantee:</strong> Buyer retains 24-hour physical inspection window upon delivery before escrow funds release.</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-base">Customer Feedback</h4>
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="text-xs font-semibold px-3 py-1.5 bg-forest-100 text-forest-800 hover:bg-forest-200 rounded-lg transition-colors"
                  >
                    {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                  </button>
                </div>

                {showReviewForm && (
                  <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Rating</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="p-1"
                          >
                            <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Your Review</label>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Describe the freshness, quality, and delivery speed..."
                        rows={3}
                        className="w-full text-xs p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-forest-700 hover:bg-forest-800 text-white font-semibold text-xs rounded-xl"
                    >
                      Submit Verified Review
                    </button>
                  </form>
                )}

                {productReviews.length === 0 ? (
                  <p className="text-xs text-slate-500 py-3">No reviews yet for this listing. Be the first to leave feedback!</p>
                ) : (
                  productReviews.map(rev => (
                    <div key={rev.id} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs">{rev.buyerName}</span>
                          {rev.buyerCompany && (
                            <span className="text-[11px] text-slate-500">({rev.buyerCompany})</span>
                          )}
                          {rev.verifiedPurchase && (
                            <span className="text-[10px] bg-forest-100 text-forest-800 px-1.5 py-0.5 rounded font-semibold">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                          />
                        ))}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
