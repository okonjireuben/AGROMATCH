import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  MapPin, 
  CreditCard, 
  Building2, 
  CheckCircle2, 
  ArrowLeft, 
  Lock, 
  Sparkles,
  ShoppingBag,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import { ReceiptModal } from '../components/ReceiptModal';

interface CheckoutPageProps {
  onBackToMarketplace: () => void;
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  onBackToMarketplace,
  onOrderCompleted
}) => {
  const { cart, cartSubtotal, currentUser, createOrder } = useApp();

  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [street, setStreet] = useState('14 Adeleke Adedoyin St');
  const [city, setCity] = useState('Victoria Island');
  const [state, setState] = useState('Lagos');
  const [deliveryNotes, setDeliveryNotes] = useState('Deliver to kitchen receiving dock between 7am and 10am');
  const [paymentMethod, setPaymentMethod] = useState<'escrow' | 'card' | 'bank_transfer' | 'pay_on_delivery'>('escrow');

  // Credit Card fields (simulated)
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  // Placed order state
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0 && !placedOrder) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 font-display">Your Basket is Empty</h2>
        <p className="text-xs text-slate-500">Add fresh agricultural produce before proceeding to checkout.</p>
        <button
          type="button"
          onClick={onBackToMarketplace}
          className="px-5 py-2.5 bg-forest-700 text-white font-bold text-xs rounded-xl shadow"
        >
          Return to Marketplace
        </button>
      </div>
    );
  }

  const deliveryFee = deliveryType === 'delivery' ? 35 : 0;
  const grandTotal = cartSubtotal + deliveryFee;

  // Primary farmer
  const primaryProduct = cart[0]?.product;
  const farmerId = primaryProduct?.farmerId || 'farmer-1';
  const farmerName = primaryProduct?.farmerName || 'Joshua Adeleke';
  const farmName = primaryProduct?.farmName || 'Highland Green Organic Farms';

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailBody = [
      `Buyer: ${currentUser.name}`,
      `Buyer email: ${currentUser.email}`,
      `Farm: ${farmName}`,
      'Order items:',
      ...cart.map(item => `- ${item.product.title} (${item.quantity} ${item.product.unit}s)`),
      `Delivery: ${deliveryType}`,
      ...(deliveryType === 'delivery'
        ? [`Address: ${street}, ${city}, ${state}`, `Delivery notes: ${deliveryNotes}`]
        : []),
      `Payment method: ${paymentMethod}`,
      `Total: ₦${grandTotal.toFixed(2)}`
    ].join('\n');
    const emailUrl = `mailto:okonjireuben9@gmail.com?subject=${encodeURIComponent(
      `FarmConnect Escrow Order - ₦${grandTotal.toFixed(2)}`
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = emailUrl;

    setTimeout(() => {
      const orderItems = cart.map(item => {
        const bestDiscount = item.product.bulkDiscounts
          ?.slice()
          .sort((a, b) => b.minQty - a.minQty)
          .find(tier => item.quantity >= tier.minQty);
        const unitPrice = bestDiscount ? bestDiscount.pricePerUnit : item.product.price;

        return {
          product: item.product,
          quantity: item.quantity,
          unitPrice,
          subtotal: unitPrice * item.quantity
        };
      });

      const newOrder = createOrder({
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        buyerEmail: currentUser.email,
        buyerPhone: currentUser.phone,
        buyerRole: currentUser.role,
        buyerCompany: currentUser.companyName,
        farmerId,
        farmerName,
        farmName,
        items: orderItems,
        subtotal: cartSubtotal,
        discount: 0,
        deliveryFee,
        total: grandTotal,
        deliveryType,
        deliveryAddress: deliveryType === 'delivery' ? {
          street,
          city,
          state,
          zip: '101241',
          deliveryNotes
        } : undefined,
        pickupLocation: deliveryType === 'pickup' ? `${farmName} Farm Gate, Jos Plateau` : undefined,
        paymentMethod,
        paymentStatus: paymentMethod === 'escrow' ? 'escrow_held' : 'paid',
        status: 'Pending',
        carrier: 'FarmConnect ColdChain Reefer Network',
        trackingNumber: `TRK-FC-${Math.floor(1000 + Math.random() * 9000)}`
      });

      // Confetti celebration!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      setIsSubmitting(false);
      setPlacedOrder(newOrder);
      onOrderCompleted(newOrder);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {placedOrder ? (
        /* Order Confirmation View */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 animate-slide-up">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
              Escrow Secured Trade
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-1">
              Produce Order Confirmed!
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Order Number: <strong className="text-slate-900">{placedOrder.orderNumber}</strong>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-forest-50/70 border border-forest-100 text-xs text-forest-900 space-y-1.5 text-left">
            <div className="flex items-center gap-1.5 font-bold text-forest-800">
              <ShieldCheck className="w-4 h-4 text-forest-600" />
              <span>Escrow Protection Active</span>
            </div>
            <p className="text-[11px] text-forest-700 leading-relaxed">
              Your funds (₦{placedOrder.total.toLocaleString()}) are securely reserved in FarmConnect Escrow. Farmer <strong>{placedOrder.farmerName}</strong> has been notified to inspect and harvest your crates. You retain a 24-hour inspection window upon arrival before funds are released.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowReceipt(true)}
              className="w-full sm:w-auto px-6 py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>View Official Tax Receipt</span>
            </button>
            <button
              type="button"
              onClick={onBackToMarketplace}
              className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
            >
              Back to Marketplace
            </button>
          </div>

          <ReceiptModal 
            order={placedOrder} 
            onClose={() => setShowReceipt(false)} 
          />
        </div>
      ) : (
        /* Checkout Form Grid */
        <div className="space-y-8">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
            <button
              type="button"
              onClick={onBackToMarketplace}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 font-display">
                Secure Escrow Checkout
              </h1>
              <p className="text-xs text-slate-500">
                Direct producer fulfillment • Escrow deposit protection
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Cols: Delivery & Payment Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Step 1: Delivery Mode */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-base font-display flex items-center gap-2">
                  <Truck className="w-5 h-5 text-forest-700" />
                  <span>1. Receiving & Dispatch Method</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setDeliveryType('delivery')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                      deliveryType === 'delivery' 
                        ? 'border-forest-600 bg-forest-50/60 ring-1 ring-forest-500' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-forest-700 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-slate-900">Cold Chain Reefer Delivery</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Temperature-monitored direct to your receiving bay (₦35)</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setDeliveryType('pickup')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                      deliveryType === 'pickup' 
                        ? 'border-forest-600 bg-forest-50/60 ring-1 ring-forest-500' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <MapPin className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-slate-900">Direct Farm Gate Pickup</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Collect with your own vehicle from farm packing bay (₦0)</p>
                    </div>
                  </div>
                </div>

                {deliveryType === 'delivery' ? (
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Street Address</label>
                      <input
                        type="text"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
                        <input
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Bay Notes</label>
                      <input
                        type="text"
                        value={deliveryNotes}
                        onChange={(e) => setDeliveryNotes(e.target.value)}
                        placeholder="e.g. Loading dock 2, ring kitchen buzzer"
                        className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-1">
                    <p className="font-bold">Pickup Instructions:</p>
                    <p>Address: {farmerName} Packing Station, Jos Highlands. Coordinates and driver gate pass will be issued upon order confirmation.</p>
                  </div>
                )}
              </div>

              {/* Step 2: Payment Method */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-base font-display flex items-center gap-2">
                  <Lock className="w-5 h-5 text-forest-700" />
                  <span>2. Payment Protection Method</span>
                </h3>

                <div className="space-y-2">
                  {[
                    { id: 'escrow', title: 'FarmConnect Escrow Vault (Recommended)', desc: 'Funds reserved securely. Released to farmer only after produce arrival inspection.', icon: <ShieldCheck className="w-5 h-5 text-emerald-600" /> },
                    { id: 'card', title: 'Credit or Commercial Debit Card', desc: 'Instant authorization with 3D Secure fraud protection.', icon: <CreditCard className="w-5 h-5 text-forest-700" /> },
                    { id: 'bank_transfer', title: 'Direct Corporate Bank Wire', desc: 'Virtual account dedicated to this harvest batch with instant notification.', icon: <Building2 className="w-5 h-5 text-blue-600" /> },
                  ].map((pm) => (
                    <div
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id as any)}
                      className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                        paymentMethod === pm.id 
                          ? 'border-forest-600 bg-forest-50/60 ring-1 ring-forest-500' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="mt-0.5">{pm.icon}</div>
                      <div>
                        <p className="font-bold text-xs text-slate-900">{pm.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{pm.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full text-xs font-bold p-2.5 bg-white border border-slate-300 rounded-xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full text-xs font-bold p-2.5 bg-white border border-slate-300 rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">CVV / CVC</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full text-xs font-bold p-2.5 bg-white border border-slate-300 rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Col: Order Summary & Place Order Button */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 sticky top-28">
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Order Summary
                </h3>

                <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product.id} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900 line-clamp-1">{item.product.title}</p>
                        <p className="text-[11px] text-slate-400">{item.quantity} {item.product.unit}s • {item.product.farmName}</p>
                      </div>
                      <span className="font-bold text-slate-900">
                        ₦{(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Produce Subtotal:</span>
                    <span className="font-bold text-slate-900">₦{cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Dispatch Fee:</span>
                    <span className="font-bold text-slate-900">₦{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total Deposit:</span>
                    <span className="text-xl font-black text-forest-900 font-display">
                      ₦{grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-forest-700 hover:bg-forest-800 active:scale-[0.99] disabled:opacity-50 text-white font-bold text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Reserving Escrow Deposit...</span>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Place Escrow Order (₦{grandTotal.toFixed(2)})</span>
                    </>
                  )}
                </button>

                <div className="text-[11px] text-slate-400 text-center leading-relaxed">
                  By clicking Place Order, your deposit is held securely until you inspect the delivered produce.
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
