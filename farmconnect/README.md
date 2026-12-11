# FarmConnect - Agricultural Marketplace Platform

> **Connecting Farmers to Markets. Growing Opportunities.**

FarmConnect is a modern, responsive digital agricultural marketplace that connects farmers directly with commercial buyers, restaurants, supermarkets, retailers, wholesalers, and food-processing businesses without unnecessary middlemen.

---

## 🌾 Platform Highlights & Implemented Features

### 1. Brand Identity & Design
- **Color Palette**: Forest green (`#14532d`, `#166534`), fresh green (`#22c55e`, `#4ade80`), warm harvest amber (`#f59e0b`, `#fbbf24`), and clean white/earth accents.
- **Custom Logo**: Combines sprouting leaves, agricultural furrow field lines, and network connection hub nodes in scalable SVG.
- **Typography & UI**: Responsive typography with Inter and Plus Jakarta Sans, subtle lift shadows, rounded cards, and smooth animations.

### 2. Homepage
- **Hero Section**:
  - Headline: *"Fresh From The Farm. Directly To Your Business."*
  - Supporting text: *"Discover fresh agricultural produce, connect with trusted farmers and access better markets through one powerful platform."*
  - Live keyword and location search with instant filtering.
  - Dual registration CTAs: **Join as a Farmer** and **Join as a Buyer**.
  - Marketplace shortcut and platform trust metrics bar.
- **11 Complete Homepage Sections**:
  1. Popular Produce Categories (10 categories with custom photography & item counts)
  2. Featured Agricultural Products with live Add to Basket & Inspect actions
  3. How FarmConnect Works (interactive toggle for Buyers vs Farmers)
  4. Why Choose FarmConnect? (Direct farm-gate pricing, standardized grading, escrow guarantee, cold-chain logistics, harvest forecasting, verified producer network)
  5. Featured Farmers and Their Farms (Acreage, primary crops, trust badges, farm stories)
  6. Recently Added Harvests
  7. Benefits for Restaurants, Supermarkets, and Food Processors
  8. Customer Testimonials (Executive Chef, Supermarket Procurement Lead, Farmer)
  9. Dual Call-to-Action conversion cards
  10. Professional footer with categories, contact links, and newsletter subscription

### 3. Agricultural Marketplace
- **10 Core Categories**:
  - Grains & Cereals
  - Fruits
  - Vegetables
  - Tubers & Roots
  - Livestock
  - Poultry & Eggs
  - Fish & Seafood
  - Dairy Products
  - Cash Crops
  - Processed Agricultural Products
- **Advanced Filtering**:
  - Instant query search
  - Category selector
  - Agricultural region filter
  - Quality grade filter (`Grade A Export`, `Grade B Retail`, `Grade C Processing`)
  - Max price slider
  - Verified Farmers only checkbox
  - Certified Organic checkbox
  - In-stock availability toggle
- **Sorting & View Switching**:
  - Featured, Price Low-High, Price High-Low, Highest Rated, Newest Harvests
  - Grid View & List View layouts

### 4. Product Details Modal & Inspection
- Image gallery with interactive thumbnails
- Detailed agronomic specifications, shelf life, and storage requirements
- Producer card with avatar, rating, location, and direct messaging link
- Volume bulk discount tier pricing table with active quantity highlights
- Interactive quantity selector with automatic bulk price adjustment
- Verified customer reviews and "Write a Review" form

### 5. Dedicated Farmer Dashboard
- **Dashboard KPIs**: Total Products, Active Listings, Total Orders, Completed Sales, Total Revenue
- **Monthly Revenue Performance Chart** with hover tooltips and crop demand share
- **Produce Management**: Add new listing, edit price/stock/MOQ/bulk tiers, delete listing
- **Order Management**: Accept, pack/process, dispatch in transit, or reject orders
- **Farm Profile & Document Audit**: Update acreage, bio, primary crops, and upload CAC/cooperative deeds

### 6. Dedicated Buyer Dashboard
- **KPI Summary**: Active shipments, total orders, favorites count, total procurement spend
- **Orders & Tracking**: Step-by-step dispatch progress bar (Pending → Accepted → In Transit → Delivered)
- **Official Order Receipts**: Printable, audit-ready PDF/print tax receipts
- **Saved Products & Followed Farmers Directory**
- **Receiving Bay Address Manager**: Add and manage restaurant kitchens or warehouse docks

### 7. Farmer-Buyer Messaging System
- Split-pane live chat interface
- Contextual produce cards attached to conversations
- **Make a Direct Price Offer** modal with proposed price, volume, and total calculation
- Simulated instant intelligent replies from farmers or buyers
- Unread message count badges

### 8. Order Management & Checkout
- Slide-over Shopping Cart with volume bulk discount calculation
- Multi-step checkout with delivery mode selection (Cold Chain Reefer vs Farm Gate Pickup)
- Escrow protection deposit reservation, card simulation, and bank transfer options
- Confetti celebration upon placing orders with order tracking ID

### 9. Standout Features
- **Smart Price Comparison**: Compare identical crops across different farmers, locations, and terminal benchmarks
- **Bulk Purchasing & RFQ Portal**: Interactive wholesale volume calculator and enterprise RFQ submission form
- **Seasonal Produce Guide & Harvest Availability Calendar**: 12-month calendar tracking active harvesting and upcoming crops
- **Produce Wanted Board**: Buyers post wanted crops with reverse bidding for farmers
- **FarmConnect Market Insights**: Real-time commodity price tracking, regional hub variations, and 6-month historical price charts
- **Find Farmers Directory**: Searchable registry of verified farms and cooperatives
- **Admin Control Center**: Approve or reject farmer verification requests, moderate listings, and manage transactions

### 10. Multi-Role Authentication & Demo Switcher
- Instant 1-click **Demo Switcher Pill** in the navbar to test the app as:
  - **Joshua Adeleke** (Farmer - Highland Green Organic Farms)
  - **Chef Marcus Sterling** (Restaurant - The Grand Bistro & Grill)
  - **Sarah Lin** (Supermarket - FreshMart Chains)
  - **Alhaji Musa Danbaba** (Wholesaler - Apex Grains)
  - **FarmConnect Operations** (Platform Admin)
- Full Registration & Login forms with conditional fields per role.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide React icons
- **Build Tool**: Vite 5
- **Animations & Effects**: Canvas Confetti, Tailwind keyframes
- **State & Storage**: Persistent localStorage state provider with automatic sync across page reloads
- **Database Integration**: Fully prepared for Supabase (`src/lib/supabase.ts` contains complete SQL schema migrations)

---

## 🚀 Running the Project

```bash
# 1. Install dependencies
npm install

# 2. Run Vite development server
npm run dev
# Running on http://localhost:3000/

# 3. Build for production
npm run build
```

## GitHub Pages Deployment

When GitHub Pages is enabled with **GitHub Actions** as the source in the
`okonjireuben/AGROMATCH` repository, its Pages workflow also builds and deploys
FarmConnect at <https://okonjireuben.github.io/AGROMATCH/farmconnect/>.

