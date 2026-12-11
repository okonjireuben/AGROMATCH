import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  ShoppingCart, 
  Bell, 
  MessageSquare, 
  User, 
  ChevronDown, 
  LayoutDashboard, 
  Sparkles, 
  LogOut,
  ShieldCheck,
  Tractor,
  UtensilsCrossed,
  Store,
  Calendar,
  TrendingUp,
  Scale
} from 'lucide-react';
import { FarmConnectLogo } from './FarmConnectLogo';
import { useApp } from '../context/AppContext';
import { NotificationDropdown } from './NotificationDropdown';
import { UserRole } from '../types';

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onOpenCart: () => void;
  onOpenAuth: (mode?: 'login' | 'register', role?: UserRole) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenCart,
  onOpenAuth
}) => {
  const { currentUser, allUsers, switchUser, cartTotalCount, unreadNotificationsCount, conversations } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  // Total unread messages
  const totalUnreadMessages = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'farmers', label: 'Find Farmers' },
    { id: 'bulk', label: 'For Buyers' },
    { id: 'calendar', label: 'Harvest Calendar' },
    { id: 'insights', label: 'Price Insights' },
    { id: 'comparison', label: 'Price Compare' },
    { id: 'requests', label: 'Produce Wanted' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const getDashboardTarget = () => {
    if (currentUser.role === 'farmer') return 'farmer-dashboard';
    if (currentUser.role === 'admin') return 'admin-dashboard';
    return 'buyer-dashboard';
  };

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'farmer':
        return <span className="text-[10px] bg-forest-100 text-forest-800 font-bold px-1.5 py-0.5 rounded">Farmer</span>;
      case 'restaurant':
        return <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">Restaurant</span>;
      case 'supermarket':
        return <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded">Supermarket</span>;
      case 'wholesaler':
        return <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-1.5 py-0.5 rounded">Wholesaler</span>;
      case 'admin':
        return <span className="text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded">Admin</span>;
      default:
        return <span className="text-[10px] bg-slate-100 text-slate-800 font-bold px-1.5 py-0.5 rounded">Buyer</span>;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top announcement bar: Agricultural Market Status */}
      <div className="bg-forest-950 text-white text-[11px] py-1.5 px-4 hidden sm:flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-forest-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <strong className="text-white">FarmConnect Network:</strong> 1,420+ Verified Farms Online
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-300">Escrow Protected • Direct Farm-Gate Pricing</span>
        </div>

        <div className="flex items-center gap-4 text-slate-300">
          <button 
            type="button" 
            onClick={() => onNavigate('insights')}
            className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium"
          >
            <TrendingUp className="w-3 h-3 text-amber-400" /> Live Commodity Insights
          </button>
          <span>•</span>
          <button 
            type="button" 
            onClick={() => onNavigate('contact')}
            className="hover:text-white transition-colors"
          >
            Farmer Helpline: +234 800 3276 266
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2 sm:gap-4">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="cursor-pointer flex-shrink-0"
          >
            <FarmConnectLogo size="md" showTagline compactOnMobile />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.slice(0, 7).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activePage === link.id
                    ? 'text-forest-800 bg-forest-50 font-bold'
                    : 'text-slate-600 hover:text-forest-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* More dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-forest-700 hover:bg-slate-50 flex items-center gap-1"
              >
                <span>More</span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMoreMenuOpen(false)} />
                  <div className="absolute left-0 top-full pt-2 z-50 w-48 animate-slide-up">
                    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2 space-y-1">
                      {navLinks.slice(7).map((link) => (
                        <button
                          key={link.id}
                          type="button"
                          onClick={() => {
                            onNavigate(link.id);
                            setMoreMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                            activePage === link.id ? 'bg-forest-50 text-forest-800 font-bold' : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {link.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Quick Demo User Switcher Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-0.5 sm:p-1 sm:pr-2.5 rounded-full border border-slate-200 hover:border-forest-400 bg-white shadow-xs transition-colors"
                title="Active Account & Role Switcher"
              >
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-forest-600" 
                />
                <div className="hidden lg:flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-900 leading-tight">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <div className="flex items-center gap-1">
                    {getRoleBadge(currentUser.role)}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
              </button>

              {/* User Dropdown */}
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 top-12 z-50 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-slide-up p-3 space-y-2">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500">{currentUser.email}</p>
                      <p className="text-[11px] text-forest-700 font-semibold mt-1">
                        {currentUser.companyName || currentUser.farmDetails?.farmName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        onNavigate(getDashboardTarget());
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-forest-50 hover:text-forest-800 rounded-xl transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-forest-600" />
                      <span>Go to {currentUser.role === 'farmer' ? 'Farmer' : currentUser.role === 'admin' ? 'Admin' : 'Buyer'} Dashboard</span>
                    </button>

                    <div className="pt-2 border-t border-slate-100">
                      <p className="text-[10px] font-bold uppercase text-slate-400 px-3 mb-1.5">
                        Switch Demo Perspective:
                      </p>
                      <div className="space-y-1">
                        {allUsers.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => {
                              switchUser(u);
                              setUserMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-3 py-1.5 text-xs rounded-xl transition-colors ${
                              currentUser.id === u.id ? 'bg-forest-50 font-bold text-forest-900' : 'text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <img src={u.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                              <span className="truncate">{u.name}</span>
                            </div>
                            {getRoleBadge(u.role)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="p-1 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-forest-600 rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>

              <NotificationDropdown 
                isOpen={notificationOpen} 
                onClose={() => setNotificationOpen(false)}
                onNavigateToTab={(tab) => {
                  if (tab === 'orders') onNavigate(getDashboardTarget());
                  if (tab === 'messages') onNavigate('messages');
                }}
              />
            </div>

            {/* Direct Messages Button */}
            <button
              type="button"
              onClick={() => onNavigate('messages')}
              className="p-1 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative transition-colors"
              title="Farmer-Buyer Messages"
            >
              <MessageSquare className="w-5 h-5" />
              {totalUnreadMessages > 0 && (
                <span className="absolute -top-1 -right-1 text-[10px] font-bold bg-amber-500 text-white rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                  {totalUnreadMessages}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="p-1 sm:p-2 rounded-xl bg-forest-50 hover:bg-forest-100 text-forest-800 relative transition-colors flex items-center gap-1.5"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartTotalCount > 0 && (
                <span className="text-xs font-black bg-forest-700 text-white rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                  {cartTotalCount}
                </span>
              )}
            </button>

            {/* Direct Dashboard & Auth CTAs */}
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-flex items-center px-3 py-2 text-xs font-bold text-slate-700 hover:text-forest-800 hover:bg-slate-100 active:scale-95 rounded-xl transition-all"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onNavigate(getDashboardTarget())}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white text-xs font-bold rounded-xl shadow-xs hover:shadow transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 animate-slide-up">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate(getDashboardTarget());
              }}
              className="py-2.5 px-3 bg-forest-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>My Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('register');
              }}
              className="py-2.5 px-3 bg-harvest-500 text-slate-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Get Started</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                  activePage === link.id ? 'bg-forest-50 text-forest-800 font-bold' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Quick account switch for mobile */}
          <div className="pt-3 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 mb-2">Switch Demo Account:</p>
            <div className="flex flex-wrap gap-1.5">
              {allUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    switchUser(u);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border flex items-center gap-1 ${
                    currentUser.id === u.id ? 'bg-forest-100 border-forest-400 font-bold text-forest-900' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <img src={u.avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover" />
                  <span>{u.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

