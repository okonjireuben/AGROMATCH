import React from 'react';
import { Bell, Check, ShoppingBag, MessageSquare, ShieldCheck, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab?: (tab: string) => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  isOpen,
  onClose,
  onNavigateToTab
}) => {
  const { notifications, markAllNotificationsAsRead, unreadNotificationsCount } = useApp();

  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <ShoppingBag className="w-4 h-4 text-emerald-600" />;
      case 'message':
        return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case 'verification':
        return <ShieldCheck className="w-4 h-4 text-forest-600" />;
      default:
        return <Info className="w-4 h-4 text-amber-600" />;
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-12 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-slide-up">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-forest-700" />
            <h4 className="text-xs font-bold text-slate-900 font-display">Notifications</h4>
            {unreadNotificationsCount > 0 && (
              <span className="text-[10px] bg-forest-600 text-white font-bold px-1.5 py-0.2 rounded-full">
                {unreadNotificationsCount}
              </span>
            )}
          </div>
          {unreadNotificationsCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsAsRead}
              className="text-[11px] font-semibold text-forest-700 hover:text-forest-900 flex items-center gap-1"
            >
              <Check className="w-3 h-3" /> Mark read
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
          {notifications.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No new alerts
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                className={`p-3.5 flex items-start gap-3 transition-colors hover:bg-slate-50 cursor-pointer ${
                  !notif.read ? 'bg-forest-50/40' : ''
                }`}
                onClick={() => {
                  if (notif.type === 'order') onNavigateToTab?.('orders');
                  if (notif.type === 'message') onNavigateToTab?.('messages');
                  onClose();
                }}
              >
                <div className="p-2 rounded-xl bg-white shadow-sm border border-slate-100 flex-shrink-0">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs font-bold text-slate-900 truncate">{notif.title}</p>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">{notif.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

