import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { FindFarmersPage } from './pages/FindFarmersPage';
import { BulkPurchasingPage } from './pages/BulkPurchasingPage';
import { SeasonalCalendarPage } from './pages/SeasonalCalendarPage';
import { MarketInsightsPage } from './pages/MarketInsightsPage';
import { PriceComparisonPage } from './pages/PriceComparisonPage';
import { ProduceRequestsPage } from './pages/ProduceRequestsPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { BuyerDashboard } from './pages/BuyerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { MessagesPage } from './pages/MessagesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FarmerProfilePage } from './pages/FarmerProfilePage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { PriceOfferModal } from './components/PriceOfferModal';
import { ToastContainer } from './components/ToastContainer';
import { Product, ProductCategory, UserRole, Order } from './types';

export const AppContent: React.FC = () => {
  const { addToCart, openConversationWith } = useApp();

  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [marketplaceSearch, setMarketplaceSearch] = useState<string>('');
  const [marketplaceRegion, setMarketplaceRegion] = useState<string>('All');
  const [selectedFarmerId, setSelectedFarmerId] = useState<string | null>(null);

  // Modals
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authRole, setAuthRole] = useState<UserRole>('farmer');
  const [priceOfferProduct, setPriceOfferProduct] = useState<Product | null>(null);

  // Navigate handler that scrolls to top
  const handleNavigate = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode: 'login' | 'register' = 'login', role: UserRole = 'farmer') => {
    setAuthMode(mode);
    setAuthRole(role);
    setAuthModalOpen(true);
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleSelectCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    setMarketplaceSearch('');
    setMarketplaceRegion('All');
    handleNavigate('marketplace');
  };

  const handleSearchMarketplace = (query: string, region: string) => {
    setSelectedCategory(null);
    setMarketplaceSearch(query);
    setMarketplaceRegion(region);
    handleNavigate('marketplace');
  };

  const handleBuyNow = (product: Product) => {
    addToCart(product, product.minOrderQty || 1);
    handleNavigate('checkout');
  };

  const handleVisitFarm = (farmerId: string) => {
    setSelectedFarmerId(farmerId);
    handleNavigate('farmer-profile');
  };

  const handleOpenMessages = (partnerId?: string) => {
    if (partnerId) {
      openConversationWith(partnerId);
    }
    handleNavigate('messages');
  };

  const handleOpenMessageWithProduct = (product: Product) => {
    openConversationWith(product.farmerId);
    handleNavigate('messages');
  };

  const handleOpenPriceOffer = (product: Product) => {
    setPriceOfferProduct(product);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Top Navbar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenAuth={handleOpenAuth}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onBuyNow={handleBuyNow}
            onSelectCategory={handleSelectCategory}
            onSearchMarketplace={handleSearchMarketplace}
            onOpenAuth={handleOpenAuth}
            onVisitFarm={handleVisitFarm}
          />
        )}

        {activePage === 'marketplace' && (
          <MarketplacePage
            initialCategory={selectedCategory}
            initialSearchQuery={marketplaceSearch}
            initialRegion={marketplaceRegion}
            onViewProduct={handleViewProduct}
            onBuyNow={handleBuyNow}
          />
        )}

        {activePage === 'farmers' && (
          <FindFarmersPage
            onOpenMessages={(farmerId) => handleOpenMessages(farmerId)}
            onVisitFarm={handleVisitFarm}
          />
        )}

        {activePage === 'farmer-profile' && selectedFarmerId && (
          <FarmerProfilePage
            farmerId={selectedFarmerId}
            onBack={() => handleNavigate('farmers')}
            onViewProduct={handleViewProduct}
            onBuyNow={handleBuyNow}
            onOpenMessages={(farmerId) => handleOpenMessages(farmerId)}
          />
        )}

        {activePage === 'bulk' && (
          <BulkPurchasingPage
            onProceedToCheckout={() => handleNavigate('checkout')}
          />
        )}

        {activePage === 'calendar' && (
          <SeasonalCalendarPage
            onViewProduct={handleViewProduct}
            onAddToCart={(prod) => addToCart(prod, prod.minOrderQty)}
            onBuyNow={handleBuyNow}
          />
        )}

        {activePage === 'insights' && (
          <MarketInsightsPage />
        )}

        {activePage === 'comparison' && (
          <PriceComparisonPage
            onViewProduct={handleViewProduct}
            onAddToCart={(prod) => addToCart(prod, prod.minOrderQty)}
            onBuyNow={handleBuyNow}
          />
        )}

        {activePage === 'requests' && (
          <ProduceRequestsPage
            onOpenMessageWithBuyer={(buyerId) => handleOpenMessages(buyerId)}
          />
        )}

        {activePage === 'farmer-dashboard' && (
          <FarmerDashboard
            onViewProduct={handleViewProduct}
            onOpenMessages={(partnerId) => handleOpenMessages(partnerId)}
          />
        )}

        {activePage === 'buyer-dashboard' && (
          <BuyerDashboard
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onBuyNow={handleBuyNow}
            onOpenMessages={(partnerId) => handleOpenMessages(partnerId)}
          />
        )}

        {activePage === 'admin-dashboard' && (
          <AdminDashboard />
        )}

        {activePage === 'messages' && (
          <MessagesPage />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            onBackToMarketplace={() => handleNavigate('marketplace')}
            onOrderCompleted={() => {
              // Order completed view
            }}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'how-it-works' && (
          <div className="py-12 space-y-12">
            <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
              <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
                Operational Architecture
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
                How FarmConnect Direct Trade Works
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A transparent, step-by-step breakdown of direct agricultural contracts, quality inspections, and escrow release.
              </p>
            </div>
            <div className="max-w-5xl mx-auto px-4">
              <AboutPage onNavigate={handleNavigate} onOpenAuth={handleOpenAuth} />
            </div>
          </div>
        )}
      </main>

      {/* Global Product Details Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenMessageWithProduct={handleOpenMessageWithProduct}
        onOpenPriceOffer={handleOpenPriceOffer}
        onProceedToCheckout={() => handleNavigate('checkout')}
      />

      {/* Global Shopping Cart Slide-over */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        onProceedToCheckout={() => {
          setCartDrawerOpen(false);
          handleNavigate('checkout');
        }}
      />

      {/* Global Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode={authMode}
        defaultRole={authRole}
      />

      {/* Price Negotiation Modal */}
      <PriceOfferModal
        product={priceOfferProduct}
        onClose={() => setPriceOfferProduct(null)}
        onOfferSent={() => handleNavigate('messages')}
      />

      {/* Global Toast Notifications */}
      <ToastContainer
        onOpenCart={() => setCartDrawerOpen(true)}
        onNavigateCheckout={() => handleNavigate('checkout')}
      />

      {/* Professional Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={(cat) => handleSelectCategory(cat as ProductCategory)}
      />
    </div>
  );
};

export default function App() {
  return <AppContent />;
}
