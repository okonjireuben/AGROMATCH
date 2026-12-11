import React from 'react';
import { X, Printer, Download, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { Order } from '../types';
import { FarmConnectLogo } from './FarmConnectLogo';

interface ReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white">
      <div 
        className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden animate-slide-up flex flex-col border border-slate-200 print:shadow-none print:border-none print:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Official Produce Receipt</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Printable Area */}
        <div className="p-8 sm:p-10 space-y-8 bg-white text-slate-800">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <FarmConnectLogo size="lg" showTagline />
            <div className="text-left sm:text-right">
              <span className="inline-block px-3 py-1 bg-forest-100 text-forest-800 font-extrabold text-xs rounded-full uppercase tracking-wider mb-1">
                {order.status}
              </span>
              <h2 className="text-xl font-black text-slate-900 font-display">
                Receipt #{order.orderNumber}
              </h2>
              <p className="text-xs text-slate-400">
                Date: {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Parties: Buyer & Farmer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Billed To (Buyer)</span>
              <p className="font-extrabold text-slate-900 text-sm">{order.buyerName}</p>
              {order.buyerCompany && <p className="font-medium text-forest-700">{order.buyerCompany}</p>}
              <p className="text-slate-500 mt-1">{order.buyerEmail}</p>
              <p className="text-slate-500">{order.buyerPhone}</p>
              {order.deliveryAddress && (
                <p className="text-slate-500 mt-1 flex items-start gap-1">
                  <MapPin className="w-3 h-3 text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>{order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state}</span>
                </p>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Origin Producer (Farmer)</span>
              <p className="font-extrabold text-slate-900 text-sm">{order.farmerName}</p>
              <p className="font-medium text-forest-700">{order.farmName}</p>
              <p className="text-slate-500 mt-1">Direct Farm-Gate Contract</p>
              <p className="text-slate-500">Escrow Contract ID: ESC-{order.id.slice(0, 8)}</p>
              {order.carrier && (
                <p className="text-slate-500 mt-1">Carrier: {order.carrier} ({order.trackingNumber})</p>
              )}
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-2">Produce Description</th>
                  <th className="py-3 px-2 text-center">Qty / Unit</th>
                  <th className="py-3 px-2 text-right">Unit Price</th>
                  <th className="py-3 px-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-2">
                      <p className="font-bold text-slate-900">{item.product.title}</p>
                      <p className="text-[11px] text-slate-400">{item.product.grade} • {item.product.category}</p>
                    </td>
                    <td className="py-3.5 px-2 text-center font-semibold text-slate-700">
                      {item.quantity} {item.product.unit}s
                    </td>
                    <td className="py-3.5 px-2 text-right font-medium text-slate-600">
                      ₦{item.unitPrice.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-2 text-right font-bold text-slate-900">
                      ₦{item.subtotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Financial Breakdown */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="space-y-1 text-xs text-slate-500 max-w-xs">
              <div className="flex items-center gap-1.5 text-forest-700 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Protected by FarmConnect Agricultural Escrow</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Payment is held in escrow until product inspection confirmation. Middleman markup avoided: 100% direct producer trade.
              </p>
            </div>

            <div className="w-full sm:w-64 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Produce Total:</span>
                <span className="font-semibold text-slate-800">₦{order.subtotal.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Volume Bulk Discount:</span>
                  <span>-₦{order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Cold Chain Dispatch:</span>
                <span className="font-semibold text-slate-800">₦{order.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Paid:</span>
                <span className="text-xl font-black text-forest-900 font-display">
                  ₦{order.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="pt-6 border-t border-slate-100 text-center text-[11px] text-slate-400">
            <p>Thank you for partnering with verified farmers on FarmConnect.</p>
            <p>Support: support@farmconnect.org • Call +234 800 3276 266</p>
          </div>
        </div>
      </div>
    </div>
  );
};
