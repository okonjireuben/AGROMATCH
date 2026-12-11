import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ToastContainerProps {
  onOpenCart: () => void;
  onNavigateCheckout: () => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  onOpenCart,
  onNavigateCheckout
}) => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2.5 sm:w-96 pointer-events-none">
      {toasts.map((toast) => {
        const isCartToast = toast.title.toLowerCase().includes('basket');

        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700/80 flex items-start gap-3 animate-slide-up"
          >
            <div className="flex-shrink-0 mt-0.5">
              {toast.variant === 'warning' ? (
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              ) : toast.variant === 'info' ? (
                <Info className="w-5 h-5 text-blue-400" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white">{toast.title}</p>
              {toast.message && (
                <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">{toast.message}</p>
              )}

              {isCartToast && (
                <div className="flex items-center gap-2 mt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      dismissToast(toast.id);
                      onOpenCart();
                    }}
                    className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold rounded-lg transition-colors flex items-center gap-1"
                  >
                    <ShoppingBag className="w-3 h-3" /> View Basket
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      dismissToast(toast.id);
                      onNavigateCheckout();
                    }}
                    className="px-2.5 py-1 bg-harvest-500 hover:bg-harvest-400 text-slate-900 text-[11px] font-bold rounded-lg transition-colors"
                  >
                    Buy With Escrow
                  </button>
                </div>
              )}

              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="mt-2 px-2.5 py-1 bg-forest-600 hover:bg-forest-500 text-white text-[11px] font-bold rounded-lg transition-colors"
                >
                  {toast.actionLabel}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors flex-shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
