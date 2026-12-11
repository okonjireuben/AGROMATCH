import React from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Plus, 
  Minus,
  Sparkles 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onProceedToCheckout
}) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, cartSubtotal, cartTotalCount } = useApp();

  if (!isOpen) return null;

  const estimatedDelivery = cart.length > 0 ? 35 : 0;
  const grandTotal = cartSubtotal + estimatedDelivery;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-forest-700" />
              <h2 className="text-lg font-bold text-slate-900 font-display">
                Harvest Basket
              </h2>
              <span className="text-xs font-bold bg-forest-100 text-forest-800 px-2 py-0.5 rounded-full">
                {cartTotalCount} items
              </span>
            </div>

            <div className="flex items-center gap-2">
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-slate-400 hover:text-red-500 transition-colors p-1"
                  title="Empty Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-forest-50 flex items-center justify-center text-forest-400 mb-4">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-1">Your basket is empty</h3>
                <p className="text-xs text-slate-500 max-w-xs mb-6">
                  Explore fresh farm harvests, organic fruits, grains, and livestock directly from verified producers.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  Explore Marketplace
                </button>
              </div>
            ) : (
              cart.map((item) => {
                // Tier pricing check
                const bestDiscount = item.product.bulkDiscounts
                  ?.slice()
                  .sort((a, b) => b.minQty - a.minQty)
                  .find(tier => item.quantity >= tier.minQty);
                const currentPrice = bestDiscount ? bestDiscount.pricePerUnit : item.product.price;
                const lineTotal = currentPrice * item.quantity;

                return (
                  <div 
                    key={item.product.id}
                    className="p-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/50 hover:bg-slate-50 transition-colors flex gap-3.5"
                  >
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.title} 
                      className="w-16 h-16 rounded-xl object-cover flex-shrink-0 bg-slate-200"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                            {item.product.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors p-0.5"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {item.product.farmName}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
                        {/* Stepper */}
                        <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-9 text-center text-xs font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-extrabold text-forest-900">
                            ₦{lineTotal.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            (₦{currentPrice}/{item.product.unit})
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Produce Subtotal</span>
                  <span className="font-bold text-slate-900">₦{cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Cold-Chain Transit Fee (Est.)</span>
                  <span className="font-bold text-slate-900">₦{estimatedDelivery}</span>
                </div>
                <div className="flex justify-between text-forest-700 font-semibold bg-forest-100/60 p-2 rounded-lg">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Farm Direct Guarantee
                  </span>
                  <span>Escrow Protected</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Payable</span>
                  <span className="text-lg font-black text-forest-900 font-display">
                    ₦{grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-4 bg-forest-700 hover:bg-forest-800 active:scale-[0.99] text-white font-bold text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to Escrow Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-forest-600" />
                <span>100% Escrow Protection • 24hr inspection window</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
