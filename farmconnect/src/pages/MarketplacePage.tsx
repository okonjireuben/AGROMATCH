import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  ShieldCheck, 
  Leaf, 
  SlidersHorizontal, 
  X, 
  Grid, 
  List, 
  ArrowUpDown,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { Product, ProductCategory, ProductGrade } from '../types';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';

interface MarketplacePageProps {
  initialCategory?: ProductCategory | null;
  initialSearchQuery?: string;
  initialRegion?: string;
  onViewProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({
  initialCategory = null,
  initialSearchQuery = '',
  initialRegion = 'All',
  onViewProduct,
  onBuyNow
}) => {
  const { products } = useApp();

  // Filters state
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [selectedRegion, setSelectedRegion] = useState<string>(initialRegion || 'All');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialSearchQuery || '');
  }, [initialSearchQuery]);

  useEffect(() => {
    setSelectedRegion(initialRegion || 'All');
  }, [initialRegion]);
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [organicOnly, setOrganicOnly] = useState<boolean>(false);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');
  const [viewLayout, setViewLayout] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories: string[] = [
    'All',
    'Vegetables',
    'Fruits',
    'Grains & Cereals',
    'Tubers & Roots',
    'Poultry & Eggs',
    'Fish & Seafood',
    'Dairy Products',
    'Cash Crops',
    'Livestock',
    'Processed Agricultural Products'
  ];

  const regions = ['All', 'North Central', 'North West', 'South West', 'South South', 'South East'];
  const grades = ['All', 'Grade A (Export/Premium)', 'Grade B (Commercial/Retail)', 'Grade C (Food Processing)'];

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        const matchesFarmer = p.farmerName.toLowerCase().includes(query);
        const matchesLocation = p.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesFarmer && !matchesLocation) return false;
      }

      // Category
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;

      // Region
      if (selectedRegion !== 'All' && p.region !== selectedRegion) return false;

      // Grade
      if (selectedGrade !== 'All' && p.grade !== selectedGrade) return false;

      // Max price
      if (p.price > maxPrice) return false;

      // Verified
      if (verifiedOnly && !p.verifiedFarmer) return false;

      // Organic
      if (organicOnly && !p.isOrganic) return false;

      // In Stock
      if (inStockOnly && p.availableQty <= 0) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return 0; // default featured
    });
  }, [products, searchQuery, selectedCategory, selectedRegion, selectedGrade, maxPrice, verifiedOnly, organicOnly, inStockOnly, sortBy]);

  const activeFilterCount = (selectedCategory !== 'All' ? 1 : 0) +
    (selectedRegion !== 'All' ? 1 : 0) +
    (selectedGrade !== 'All' ? 1 : 0) +
    (verifiedOnly ? 1 : 0) +
    (organicOnly ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (maxPrice < 200 ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedRegion('All');
    setSelectedGrade('All');
    setMaxPrice(200);
    setVerifiedOnly(false);
    setOrganicOnly(false);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const renderFilterFields = () => (
    <>
      {/* Category Filter */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          Category
        </label>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                selectedCategory === cat
                  ? 'bg-forest-100 text-forest-900 font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="truncate">{cat}</span>
              {cat !== 'All' && (
                <span className="text-[10px] text-slate-400">
                  {products.filter(p => p.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Region Filter */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          Farm Region
        </label>
        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-500 font-medium"
        >
          {regions.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      {/* Quality Grade Filter */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          Produce Grade
        </label>
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-500 font-medium"
        >
          {grades.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {/* Max Price Range Slider */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex justify-between items-center text-xs">
          <label className="font-bold text-slate-800 uppercase tracking-wider">Max Unit Price</label>
          <span className="font-extrabold text-forest-900">₦{maxPrice}</span>
        </div>
        <input 
          type="range"
          min={5}
          max={200}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(parseInt(e.target.value))}
          className="w-full accent-forest-700 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-medium">
          <span>₦5</span>
          <span>₦200+</span>
        </div>
      </div>

      {/* Checkboxes: Verified, Organic, In Stock */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="rounded text-forest-600 focus:ring-forest-500 w-4 h-4 accent-forest-700"
          />
          <span className="font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-forest-600" /> Verified Farmers Only
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={organicOnly}
            onChange={(e) => setOrganicOnly(e.target.checked)}
            className="rounded text-forest-600 focus:ring-forest-500 w-4 h-4 accent-forest-700"
          />
          <span className="font-medium flex items-center gap-1">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Certified Organic Only
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded text-forest-600 focus:ring-forest-500 w-4 h-4 accent-forest-700"
          />
          <span className="font-medium">In-Stock Only</span>
        </label>
      </div>
    </>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
            Direct Farm Trade
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Agricultural Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Browse fresh crops, grains, livestock, and agro-produce directly from verified farmers.
          </p>
        </div>

        {/* Search Bar in Header */}
        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search produce, farmer, region..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500 shadow-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Layout Grid (Sidebar + Results) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6 sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-forest-700" /> Filters
            </h3>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] text-forest-700 hover:text-forest-900 font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          {renderFilterFields()}
        </aside>

        {/* Results Main Area */}
        <div className="lg:col-span-3 space-y-5">
          {/* Controls Bar (Filter toggle for mobile, active tags, sort by, layout) */}
          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            {/* Left: Mobile Filter Button & Results Count */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
              </button>

              <span className="text-xs text-slate-500 font-medium">
                Showing <strong className="text-slate-900">{filteredProducts.length}</strong> agricultural items
              </span>
            </div>

            {/* Right: Sort By & View Toggle */}
            <div className="flex items-center gap-3 ml-auto">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
                <span className="hidden sm:inline font-medium">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs font-bold p-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-500 text-slate-800 cursor-pointer"
                >
                  <option value="featured">Featured Harvests</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest Harvests</option>
                </select>
              </div>

              {/* Grid / List Layout Switch */}
              <div className="flex items-center border border-slate-200 rounded-xl p-0.5 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setViewLayout('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewLayout === 'grid' ? 'bg-white shadow-xs text-forest-800' : 'text-slate-400 hover:text-slate-700'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewLayout('list')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewLayout === 'list' ? 'bg-white shadow-xs text-forest-800' : 'text-slate-400 hover:text-slate-700'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Pills Bar */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold text-slate-400">Active Filters:</span>
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-forest-50 text-forest-800 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  Category: {selectedCategory}
                  <button type="button" onClick={() => setSelectedCategory('All')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedRegion !== 'All' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-forest-50 text-forest-800 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  Region: {selectedRegion}
                  <button type="button" onClick={() => setSelectedRegion('All')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedGrade !== 'All' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-forest-50 text-forest-800 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  Grade: {selectedGrade}
                  <button type="button" onClick={() => setSelectedGrade('All')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {verifiedOnly && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-forest-50 text-forest-800 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  Verified Only
                  <button type="button" onClick={() => setVerifiedOnly(false)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {organicOnly && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-forest-50 text-forest-800 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  Organic Only
                  <button type="button" onClick={() => setOrganicOnly(false)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {maxPrice < 200 && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-forest-50 text-forest-800 border border-forest-200 px-2.5 py-0.5 rounded-full">
                  Under ₦{maxPrice}
                  <button type="button" onClick={() => setMaxPrice(200)}><X className="w-3 h-3" /></button>
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] font-bold text-red-600 hover:underline ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Product Items Display */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-display">No matching agricultural products found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try expanding your search term, adjusting price filters, or clearing your selected category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewLayout === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={onViewProduct}
                  onBuyNow={onBuyNow}
                  layout="grid"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={onViewProduct}
                  onBuyNow={onBuyNow}
                  layout="list"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-up">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Filter className="w-4 h-4 text-forest-700" /> Filter Marketplace
              </h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {renderFilterFields()}
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setMobileFilterOpen(false);
                }}
                className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold rounded-xl shadow"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
