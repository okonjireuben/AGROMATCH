import { Product, UserProfile, Order, Message, Conversation, ProductRequest, MarketInsight, Review } from '../types';

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'farmer-1',
    name: 'Joshua Adeleke',
    email: 'joshua@highlandfarms.com',
    role: 'farmer',
    phone: '+234 803 456 7890',
    location: 'Jos Plateau, Highlands',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    companyName: 'Highland Green Farms',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'March 2023',
    bio: 'Multi-generational farmer focused on pesticide-free vegetables, Irish potatoes, and stone fruits. Over 45 acres under cultivation.',
    rating: 4.9,
    totalSales: 18400,
    farmDetails: {
      farmName: 'Highland Green Organic Farms',
      acreage: '45 Acres',
      primaryCrops: ['Irish Potatoes', 'Roma Tomatoes', 'Bell Peppers', 'Strawberries'],
      photos: [
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80'
      ],
      certifications: ['GlobalGAP Certified', 'Organic Producers Alliance (OPA)', 'SafePesticide Verified'],
      harvestSchedule: 'Continuous harvesting weekly for greens; bulk root harvest every quarter.',
      verificationDocName: 'highland_cac_and_deed.pdf'
    }
  },
  {
    id: 'farmer-2',
    name: 'Amina Bello',
    email: 'amina@greenvalleynorth.com',
    role: 'farmer',
    phone: '+234 812 334 5566',
    location: 'Zaria Valley, Kaduna',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
    companyName: 'GreenValley Agro Cooperative',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'January 2023',
    bio: 'Lead coordinator of GreenValley women farmers cooperative specializing in non-GMO yellow maize, sorghum, and certified Grade-A onions.',
    rating: 4.8,
    totalSales: 32600,
    farmDetails: {
      farmName: 'GreenValley Women Agro Cooperative',
      acreage: '120 Acres',
      primaryCrops: ['Yellow Maize', 'Red Onions', 'Soybeans', 'Dry Ginger'],
      photos: [
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80'
      ],
      certifications: ['FairTrade Certified', 'NAFDAC Ag Certified'],
      harvestSchedule: 'Maize harvest: Nov - Jan; Onion cycles: Jan & July',
      verificationDocName: 'greenvalley_coop_license.pdf'
    }
  },
  {
    id: 'farmer-3',
    name: 'David Okoro',
    email: 'david@aquatidefarms.com',
    role: 'farmer',
    phone: '+234 805 778 9911',
    location: 'Warri Coast, Delta',
    avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80',
    companyName: 'AquaTide Aquaculture & Fishery',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'June 2023',
    bio: 'Sustainable recirculating aquaculture system (RAS) producing fresh live African catfish and jumbo tiger prawns with cold-chain delivery.',
    rating: 5.0,
    totalSales: 14200,
    farmDetails: {
      farmName: 'AquaTide Deep Blue Fisheries',
      acreage: '15 RAS Ponds & Hatchery',
      primaryCrops: ['African Catfish', 'Tilapia', 'Jumbo Tiger Prawns'],
      photos: [
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80'
      ],
      certifications: ['Aquaculture Stewardship Council (ASC)', 'Veterinary Inspected'],
      harvestSchedule: 'Weekly live batch harvesting',
      verificationDocName: 'aquatide_fisheries_permit.pdf'
    }
  },
  {
    id: 'farmer-4',
    name: 'Emmanuel Vance',
    email: 'emmanuel@sunrisegroves.com',
    role: 'farmer',
    phone: '+234 818 901 2345',
    location: 'Oyo Valley, Southwest',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
    companyName: 'Sunrise Citrus & Tropicals',
    verified: false,
    verificationStatus: 'pending',
    memberSince: 'September 2024',
    bio: 'Citrus and tropical fruits specialist producing high-brix sweet oranges, pineapples, and Hass avocados.',
    rating: 4.7,
    totalSales: 4500,
    farmDetails: {
      farmName: 'Sunrise Citrus Groves',
      acreage: '60 Acres',
      primaryCrops: ['Sweet Oranges', 'Hass Avocados', 'Sugarloaf Pineapples'],
      photos: [
        'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&w=800&q=80'
      ],
      certifications: ['Pending Inspection'],
      harvestSchedule: 'Citrus: Oct - Feb; Avocados: June - August',
      verificationDocName: 'sunrise_inspection_application.pdf'
    }
  },
  // Buyers
  {
    id: 'buyer-restaurant-1',
    name: 'Chef Marcus Sterling',
    email: 'chef.marcus@bistrocapital.com',
    role: 'restaurant',
    phone: '+234 802 123 4567',
    location: 'Victoria Island, Lagos',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
    companyName: 'The Grand Bistro & Grill',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'February 2023',
    bio: 'Executive Chef procuring high-grade organic vegetables, farm-fresh poultry, and jumbo prawns for fine dining.',
    savedFarmers: ['farmer-1', 'farmer-3'],
    savedProducts: ['prod-1', 'prod-6', 'prod-7']
  },
  {
    id: 'buyer-supermarket-1',
    name: 'Sarah Lin',
    email: 's.lin@freshmartstores.com',
    role: 'supermarket',
    phone: '+234 809 987 6543',
    location: 'Central Business District, Abuja',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    companyName: 'FreshMart Supermarkets (8 Branches)',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'April 2023',
    bio: 'Procurement manager seeking consistent truckload supplies of Irish potatoes, eggs, grains, and fruits.',
    savedFarmers: ['farmer-1', 'farmer-2'],
    savedProducts: ['prod-2', 'prod-4']
  },
  {
    id: 'buyer-wholesaler-1',
    name: 'Alhaji Musa Danbaba',
    email: 'danbaba@apexflourmills.com',
    role: 'wholesaler',
    phone: '+234 803 112 2334',
    location: 'Dawanau Grain Hub, Kano',
    avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80',
    companyName: 'Apex Grains & Industrial Processing',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'May 2023',
    bio: 'Large-scale aggregator and grain processor purchasing 200+ metric tons of maize, soybeans, and cash crops per month.',
    savedFarmers: ['farmer-2'],
    savedProducts: ['prod-3', 'prod-9']
  },
  {
    id: 'buyer-individual-1',
    name: 'Clara Gomez',
    email: 'clara.gomez@gmail.com',
    role: 'buyer',
    phone: '+234 814 555 7890',
    location: 'Lekki Phase 1, Lagos',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
    companyName: 'Household Buyer',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'July 2023',
    savedFarmers: ['farmer-1'],
    savedProducts: ['prod-1', 'prod-5']
  },
  // Admin
  {
    id: 'admin-1',
    name: 'FarmConnect Operations',
    email: 'admin@farmconnect.org',
    role: 'admin',
    phone: '+234 800 3276 266',
    location: 'National Operations Center',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    companyName: 'FarmConnect HQ',
    verified: true,
    verificationStatus: 'verified',
    memberSince: 'January 2023'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    farmerId: 'farmer-1',
    farmerName: 'Joshua Adeleke',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    farmName: 'Highland Green Organic Farms',
    verifiedFarmer: true,
    title: 'Fresh Greenhouse Roma Tomatoes (Vine-Ripened)',
    category: 'Vegetables',
    description: 'Crisp, firm, deeply red Roma tomatoes grown under protected drip-irrigated greenhouses in Jos. Perfect for restaurant sauces, salads, and retail shelf display. Naturally pollinated with zero chemical pesticide residues.',
    price: 32,
    unit: 'crate',
    availableQty: 180,
    minOrderQty: 2,
    grade: 'Grade A (Export/Premium)',
    location: 'Jos Plateau, Highlands',
    region: 'North Central',
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-10',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 10, pricePerUnit: 29 },
      { minQty: 50, pricePerUnit: 26 },
      { minQty: 100, pricePerUnit: 24 }
    ],
    rating: 4.9,
    reviewCount: 38,
    status: 'active',
    shelfLifeDays: 14,
    storageRequirement: 'Cool, well-ventilated space (12°C - 15°C)',
    deliveryOptions: ['farm_pickup', 'local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-08'
  },
  {
    id: 'prod-2',
    farmerId: 'farmer-1',
    farmerName: 'Joshua Adeleke',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    farmName: 'Highland Green Organic Farms',
    verifiedFarmer: true,
    title: 'Highland Nicola Irish Potatoes (Cleaned & Graded)',
    category: 'Tubers & Roots',
    description: 'Premium Nicola variety Irish potatoes harvested from fertile volcanic plateau soil. Smooth skin, uniform medium-large sizing, ideal for supermarket shelves, French fries, and boiling without crumbling.',
    price: 45,
    unit: 'bag (50kg)',
    availableQty: 320,
    minOrderQty: 5,
    grade: 'Grade A (Export/Premium)',
    location: 'Jos Plateau, Highlands',
    region: 'North Central',
    images: [
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-05',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 20, pricePerUnit: 42 },
      { minQty: 100, pricePerUnit: 38 }
    ],
    rating: 4.8,
    reviewCount: 52,
    status: 'active',
    shelfLifeDays: 45,
    storageRequirement: 'Dark dry storage, well aerated',
    deliveryOptions: ['farm_pickup', 'interstate_shipping'],
    createdAt: '2026-11-05'
  },
  {
    id: 'prod-3',
    farmerId: 'farmer-2',
    farmerName: 'Amina Bello',
    farmerAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
    farmName: 'GreenValley Women Agro Cooperative',
    verifiedFarmer: true,
    title: 'Clean Sun-Dried Yellow Maize (Moisture < 12%)',
    category: 'Grains & Cereals',
    description: 'High-energy yellow flint maize, machine cleaned and destoned with moisture strictly certified below 12%. Perfect for animal feed mills, breweries, and food processing.',
    price: 38,
    unit: 'bag (50kg)',
    availableQty: 950,
    minOrderQty: 20,
    grade: 'Grade A (Export/Premium)',
    location: 'Zaria Valley, Kaduna',
    region: 'North West',
    images: [
      'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-10-28',
    isOrganic: false,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 50, pricePerUnit: 36 },
      { minQty: 200, pricePerUnit: 33 },
      { minQty: 500, pricePerUnit: 30 }
    ],
    rating: 4.9,
    reviewCount: 41,
    status: 'active',
    shelfLifeDays: 180,
    storageRequirement: 'Dry silo or palletized warehouse',
    deliveryOptions: ['farm_pickup', 'interstate_shipping'],
    createdAt: '2026-11-01'
  },
  {
    id: 'prod-4',
    farmerId: 'farmer-2',
    farmerName: 'Amina Bello',
    farmerAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
    farmName: 'GreenValley Women Agro Cooperative',
    verifiedFarmer: true,
    title: 'Kano Red Bulbed Onions (Cured & Sacked)',
    category: 'Vegetables',
    description: 'Pungent, solid red dry bulb onions thoroughly cured for extended transit and storage. Sorted into 60-80mm uniform retail diameter. Direct from cooperative fields.',
    price: 48,
    unit: 'bag (50kg)',
    availableQty: 420,
    minOrderQty: 5,
    grade: 'Grade B (Commercial/Retail)',
    location: 'Zaria Valley, Kaduna',
    region: 'North West',
    images: [
      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-02',
    isOrganic: false,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 20, pricePerUnit: 44 },
      { minQty: 100, pricePerUnit: 40 }
    ],
    rating: 4.7,
    reviewCount: 29,
    status: 'active',
    shelfLifeDays: 60,
    storageRequirement: 'Well-ventilated dry ambient room',
    deliveryOptions: ['farm_pickup', 'interstate_shipping'],
    createdAt: '2026-11-03'
  },
  {
    id: 'prod-5',
    farmerId: 'farmer-3',
    farmerName: 'David Okoro',
    farmerAvatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80',
    farmName: 'AquaTide Deep Blue Fisheries',
    verifiedFarmer: true,
    title: 'Fresh Live African Catfish (Table Size 1.2kg - 1.8kg)',
    category: 'Fish & Seafood',
    description: 'Farm-raised table-size African Catfish raised in fresh recirculated borehole water on high-protein extruded feed. Firm flesh, sweet flavor, no muddy aftertaste. Transported in aerated tanks or flash-iced.',
    price: 4.5,
    unit: 'kg',
    availableQty: 1500,
    minOrderQty: 25,
    grade: 'Grade A (Export/Premium)',
    location: 'Warri Coast, Delta',
    region: 'South South',
    images: [
      'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-11',
    isOrganic: false,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 100, pricePerUnit: 4.1 },
      { minQty: 500, pricePerUnit: 3.75 }
    ],
    rating: 5.0,
    reviewCount: 34,
    status: 'active',
    shelfLifeDays: 3,
    storageRequirement: 'Iced crate or live tank',
    deliveryOptions: ['local_delivery', 'farm_pickup'],
    createdAt: '2026-11-09'
  },
  {
    id: 'prod-6',
    farmerId: 'farmer-4',
    farmerName: 'Emmanuel Vance',
    farmerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
    farmName: 'Sunrise Citrus Groves',
    verifiedFarmer: false,
    title: 'Sweet Valencia Juice Oranges (Export Grade)',
    category: 'Fruits',
    description: 'Juicy, thin-skinned Valencia oranges packed with high natural sugar and aroma. Sourced from mature orchards, washed, waxed, and packed into sturdy 20kg export cartons.',
    price: 18,
    unit: 'carton',
    availableQty: 450,
    minOrderQty: 5,
    grade: 'Grade A (Export/Premium)',
    location: 'Oyo Valley, Southwest',
    region: 'South West',
    images: [
      'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-09',
    isOrganic: false,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 25, pricePerUnit: 16.5 },
      { minQty: 100, pricePerUnit: 14.8 }
    ],
    rating: 4.6,
    reviewCount: 19,
    status: 'active',
    shelfLifeDays: 21,
    storageRequirement: 'Cool refrigeration (8°C - 10°C)',
    deliveryOptions: ['farm_pickup', 'local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-07'
  },
  {
    id: 'prod-7',
    farmerId: 'farmer-1',
    farmerName: 'Joshua Adeleke',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    farmName: 'Highland Green Organic Farms',
    verifiedFarmer: true,
    title: 'Farm Fresh Large Brown Eggs (Pecan Shell)',
    category: 'Poultry & Eggs',
    description: 'Free-range, grain-fed ISA Brown hen eggs. Thick shells, rich golden yolks, collected twice daily. Packed in protective 30-egg pulp trays stacked inside heavy-duty cartons.',
    price: 4.8,
    unit: 'crate',
    availableQty: 600,
    minOrderQty: 10,
    grade: 'Grade A (Export/Premium)',
    location: 'Jos Plateau, Highlands',
    region: 'North Central',
    images: [
      'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-10',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 50, pricePerUnit: 4.4 },
      { minQty: 200, pricePerUnit: 4.1 }
    ],
    rating: 4.9,
    reviewCount: 67,
    status: 'active',
    shelfLifeDays: 30,
    storageRequirement: 'Keep refrigerated or below 20°C',
    deliveryOptions: ['farm_pickup', 'local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-09'
  },
  {
    id: 'prod-8',
    farmerId: 'farmer-2',
    farmerName: 'Amina Bello',
    farmerAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
    farmName: 'GreenValley Women Agro Cooperative',
    verifiedFarmer: true,
    title: 'Grade 1 Premium Fermented Cocoa Beans',
    category: 'Cash Crops',
    description: 'Carefully fermented and solar-dried Trinitario cocoa beans with moisture under 7.5% and low mold count. Clean, aromatic chocolate profile for artisan chocolatiers and exporters.',
    price: 180,
    unit: 'bag (50kg)',
    availableQty: 110,
    minOrderQty: 2,
    grade: 'Grade A (Export/Premium)',
    location: 'Zaria Valley, Kaduna',
    region: 'North West',
    images: [
      'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-10-15',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 10, pricePerUnit: 172 },
      { minQty: 50, pricePerUnit: 165 }
    ],
    rating: 4.9,
    reviewCount: 22,
    status: 'active',
    shelfLifeDays: 365,
    storageRequirement: 'Low humidity warehouse on raised wooden pallets',
    deliveryOptions: ['farm_pickup', 'interstate_shipping'],
    createdAt: '2026-10-25'
  },
  {
    id: 'prod-9',
    farmerId: 'farmer-4',
    farmerName: 'Emmanuel Vance',
    farmerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
    farmName: 'Sunrise Citrus Groves',
    verifiedFarmer: false,
    title: 'Raw Pure Wildflower Blossom Honey (Unfiltered)',
    category: 'Processed Agricultural Products',
    description: '100% natural, unprocessed raw honey harvested from apiaries placed inside orchard and forest borders. Retains all natural pollen, enzymes, and medicinal properties. Cold-pressed and double-strained.',
    price: 12,
    unit: 'liter',
    availableQty: 280,
    minOrderQty: 3,
    grade: 'Grade A (Export/Premium)',
    location: 'Oyo Valley, Southwest',
    region: 'South West',
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-10-30',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 20, pricePerUnit: 10.5 },
      { minQty: 100, pricePerUnit: 9.2 }
    ],
    rating: 5.0,
    reviewCount: 31,
    status: 'active',
    shelfLifeDays: 730,
    storageRequirement: 'Room temperature, sealed amber glass container',
    deliveryOptions: ['farm_pickup', 'local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-02'
  },
  {
    id: 'prod-10',
    farmerId: 'farmer-3',
    farmerName: 'David Okoro',
    farmerAvatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80',
    farmName: 'AquaTide Deep Blue Fisheries',
    verifiedFarmer: true,
    title: 'Wild-Caught Jumbo Tiger Prawns (Head-On Flash Frozen)',
    category: 'Fish & Seafood',
    description: 'Sustainably trapped coastal jumbo tiger prawns (U-10 count per lb). Flash blast-frozen within 2 hours of catch aboard boat. Translucent firm meat with succulent ocean sweetness.',
    price: 24,
    unit: 'kg',
    availableQty: 190,
    minOrderQty: 5,
    grade: 'Grade A (Export/Premium)',
    location: 'Warri Coast, Delta',
    region: 'South South',
    images: [
      'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-08',
    isOrganic: false,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 25, pricePerUnit: 21.5 },
      { minQty: 100, pricePerUnit: 19.0 }
    ],
    rating: 4.9,
    reviewCount: 27,
    status: 'active',
    shelfLifeDays: 90,
    storageRequirement: 'Deep freeze at -18°C or below',
    deliveryOptions: ['local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-09'
  },
  {
    id: 'prod-11',
    farmerId: 'farmer-1',
    farmerName: 'Joshua Adeleke',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    farmName: 'Highland Green Organic Farms',
    verifiedFarmer: true,
    title: 'Crisp Bell Peppers - Tri-Color Mix (Red, Yellow, Green)',
    category: 'Vegetables',
    description: 'Thick-walled bell peppers with sweet crunchy flavor. Packed in ventilated 10kg crates with padded dividers to prevent bruising during restaurant transit.',
    price: 26,
    unit: 'crate',
    availableQty: 140,
    minOrderQty: 2,
    grade: 'Grade A (Export/Premium)',
    location: 'Jos Plateau, Highlands',
    region: 'North Central',
    images: [
      'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-10',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 10, pricePerUnit: 23 },
      { minQty: 50, pricePerUnit: 20 }
    ],
    rating: 4.8,
    reviewCount: 23,
    status: 'active',
    shelfLifeDays: 16,
    storageRequirement: 'Refrigerated 8-10°C, high humidity',
    deliveryOptions: ['farm_pickup', 'local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-07'
  },
  {
    id: 'prod-12',
    farmerId: 'farmer-4',
    farmerName: 'Emmanuel Vance',
    farmerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
    farmName: 'Sunrise Citrus Groves',
    verifiedFarmer: false,
    title: 'Butter Hass Avocados (Creamy High-Oil Content)',
    category: 'Fruits',
    description: 'Nutty, buttery Hass avocados harvested at optimal dry matter percentage (24%+). Ships firm-green and ripens evenly into dark pebbled skin within 3-5 days.',
    price: 35,
    unit: 'carton',
    availableQty: 220,
    minOrderQty: 3,
    grade: 'Grade A (Export/Premium)',
    location: 'Oyo Valley, Southwest',
    region: 'South West',
    images: [
      'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1601039641847-7857b994d704?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: '2026-11-06',
    isOrganic: true,
    inSeason: true,
    bulkDiscounts: [
      { minQty: 15, pricePerUnit: 32 },
      { minQty: 60, pricePerUnit: 28 }
    ],
    rating: 4.7,
    reviewCount: 16,
    status: 'active',
    shelfLifeDays: 14,
    storageRequirement: 'Room temp until soft, then refrigerate',
    deliveryOptions: ['farm_pickup', 'local_delivery', 'interstate_shipping'],
    createdAt: '2026-11-08'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-84920',
    orderNumber: 'FC-84920',
    buyerId: 'buyer-restaurant-1',
    buyerName: 'Chef Marcus Sterling',
    buyerEmail: 'chef.marcus@bistrocapital.com',
    buyerPhone: '+234 802 123 4567',
    buyerRole: 'restaurant',
    buyerCompany: 'The Grand Bistro & Grill',
    farmerId: 'farmer-1',
    farmerName: 'Joshua Adeleke',
    farmName: 'Highland Green Organic Farms',
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        quantity: 15,
        unitPrice: 29,
        subtotal: 435
      },
      {
        product: INITIAL_PRODUCTS[10],
        quantity: 10,
        unitPrice: 23,
        subtotal: 230
      }
    ],
    subtotal: 665,
    discount: 35,
    deliveryFee: 40,
    total: 670,
    deliveryType: 'delivery',
    deliveryAddress: {
      street: '14 Adeleke Adedoyin St',
      city: 'Victoria Island',
      state: 'Lagos',
      zip: '101241',
      deliveryNotes: 'Deliver to rear kitchen receiving bay between 7am and 10am'
    },
    paymentMethod: 'escrow',
    paymentStatus: 'escrow_held',
    status: 'In Transit',
    createdAt: '2026-11-10T14:22:00Z',
    updatedAt: '2026-11-11T08:30:00Z',
    estimatedDeliveryDate: '2026-11-12',
    trackingNumber: 'TRK-FC-9921',
    carrier: 'FarmConnect ColdChain Express',
    timeline: [
      { status: 'Pending', time: 'Nov 10, 14:22', note: 'Order placed by Chef Marcus Sterling with Escrow Payment locked' },
      { status: 'Accepted', time: 'Nov 10, 15:10', note: 'Farmer Joshua Adeleke confirmed order and batch availability' },
      { status: 'Processing', time: 'Nov 10, 17:00', note: 'Fresh harvesting and crate packaging completed at Jos packing house' },
      { status: 'In Transit', time: 'Nov 11, 08:30', note: 'Dispatched via refrigerated truck Reefer-04 towards Lagos terminal' }
    ],
    notes: 'Please verify temperature log upon arrival.'
  },
  {
    id: 'ord-84918',
    orderNumber: 'FC-84918',
    buyerId: 'buyer-supermarket-1',
    buyerName: 'Sarah Lin',
    buyerEmail: 's.lin@freshmartstores.com',
    buyerPhone: '+234 809 987 6543',
    buyerRole: 'supermarket',
    buyerCompany: 'FreshMart Supermarkets',
    farmerId: 'farmer-2',
    farmerName: 'Amina Bello',
    farmName: 'GreenValley Women Agro Cooperative',
    items: [
      {
        product: INITIAL_PRODUCTS[2],
        quantity: 50,
        unitPrice: 36,
        subtotal: 1800
      },
      {
        product: INITIAL_PRODUCTS[3],
        quantity: 30,
        unitPrice: 44,
        subtotal: 1320
      }
    ],
    subtotal: 3120,
    discount: 150,
    deliveryFee: 180,
    total: 3150,
    deliveryType: 'delivery',
    deliveryAddress: {
      street: 'Plot 482 Cadastral Zone B05',
      city: 'Utako',
      state: 'Abuja FCT',
      zip: '900108',
      deliveryNotes: 'Forklift available on site at Warehouse Dock 2'
    },
    paymentMethod: 'bank_transfer',
    paymentStatus: 'paid',
    status: 'Delivered',
    createdAt: '2026-11-06T10:15:00Z',
    updatedAt: '2026-11-08T16:45:00Z',
    estimatedDeliveryDate: '2026-11-08',
    trackingNumber: 'TRK-FC-8419',
    carrier: 'GreenValley Agro Logistics',
    timeline: [
      { status: 'Pending', time: 'Nov 06, 10:15', note: 'Order generated' },
      { status: 'Accepted', time: 'Nov 06, 11:30', note: 'Order accepted by Amina Bello' },
      { status: 'Processing', time: 'Nov 07, 09:00', note: 'Inspection and weight verified at Zaria weighbridge' },
      { status: 'In Transit', time: 'Nov 07, 14:00', note: 'En route to Abuja warehouse' },
      { status: 'Delivered', time: 'Nov 08, 16:45', note: 'Successfully delivered and signed by Sarah Lin' }
    ],
    ratingSubmitted: true
  },
  {
    id: 'ord-84925',
    orderNumber: 'FC-84925',
    buyerId: 'buyer-restaurant-1',
    buyerName: 'Chef Marcus Sterling',
    buyerEmail: 'chef.marcus@bistrocapital.com',
    buyerPhone: '+234 802 123 4567',
    buyerRole: 'restaurant',
    buyerCompany: 'The Grand Bistro & Grill',
    farmerId: 'farmer-3',
    farmerName: 'David Okoro',
    farmName: 'AquaTide Deep Blue Fisheries',
    items: [
      {
        product: INITIAL_PRODUCTS[9],
        quantity: 15,
        unitPrice: 24,
        subtotal: 360
      }
    ],
    subtotal: 360,
    discount: 0,
    deliveryFee: 30,
    total: 390,
    deliveryType: 'delivery',
    deliveryAddress: {
      street: '14 Adeleke Adedoyin St',
      city: 'Victoria Island',
      state: 'Lagos',
      zip: '101241'
    },
    paymentMethod: 'card',
    paymentStatus: 'paid',
    status: 'Pending',
    createdAt: '2026-11-11T09:40:00Z',
    updatedAt: '2026-11-11T09:40:00Z',
    timeline: [
      { status: 'Pending', time: 'Nov 11, 09:40', note: 'Order submitted, awaiting farmer harvest confirmation' }
    ]
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    participantIds: ['farmer-1', 'buyer-restaurant-1'],
    participants: [
      {
        id: 'farmer-1',
        name: 'Joshua Adeleke',
        role: 'farmer',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
        farmOrCompany: 'Highland Green Organic Farms'
      },
      {
        id: 'buyer-restaurant-1',
        name: 'Chef Marcus Sterling',
        role: 'restaurant',
        avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
        farmOrCompany: 'The Grand Bistro & Grill'
      }
    ],
    lastMessage: 'The reefer truck departed Jos at 8am this morning. Crates are logged at 13.5°C.',
    lastMessageTime: '10 mins ago',
    unreadCount: 0
  },
  {
    id: 'conv-2',
    participantIds: ['farmer-2', 'buyer-wholesaler-1'],
    participants: [
      {
        id: 'farmer-2',
        name: 'Amina Bello',
        role: 'farmer',
        avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
        farmOrCompany: 'GreenValley Women Agro Cooperative'
      },
      {
        id: 'buyer-wholesaler-1',
        name: 'Alhaji Musa Danbaba',
        role: 'wholesaler',
        avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80',
        farmOrCompany: 'Apex Grains & Industrial Processing'
      }
    ],
    lastMessage: 'Can your cooperative supply 150 bags of Yellow Maize weekly starting next month?',
    lastMessageTime: '2 hours ago',
    unreadCount: 1
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderId: 'buyer-restaurant-1',
    senderName: 'Chef Marcus Sterling',
    senderRole: 'restaurant',
    recipientId: 'farmer-1',
    recipientName: 'Joshua Adeleke',
    content: 'Good morning Joshua, we are hosting a major diplomatic dinner on Friday. Can you guarantee the 15 crates of Roma tomatoes will arrive firm with no over-ripened spots?',
    timestamp: 'Yesterday, 14:15',
    read: true,
    inquiry: {
      productId: 'prod-1',
      productTitle: 'Fresh Greenhouse Roma Tomatoes (Vine-Ripened)',
      productImage: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      inquiryType: 'general'
    }
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderId: 'farmer-1',
    senderName: 'Joshua Adeleke',
    senderRole: 'farmer',
    recipientId: 'buyer-restaurant-1',
    recipientName: 'Chef Marcus Sterling',
    content: 'Good day Chef! Absolutely. I am personally grading each crate in the greenhouse packing bay today. We only select stage-4 pink-to-light-red so they hit peak culinary ripeness right on Thursday afternoon.',
    timestamp: 'Yesterday, 14:40',
    read: true
  },
  {
    id: 'msg-3',
    conversationId: 'conv-1',
    senderId: 'buyer-restaurant-1',
    senderName: 'Chef Marcus Sterling',
    senderRole: 'restaurant',
    recipientId: 'farmer-1',
    recipientName: 'Joshua Adeleke',
    content: 'Fantastic. I placed order #FC-84920 and locked escrow payment. Please share the cold chain tracker once loaded.',
    timestamp: 'Yesterday, 15:00',
    read: true
  },
  {
    id: 'msg-4',
    conversationId: 'conv-1',
    senderId: 'farmer-1',
    senderName: 'Joshua Adeleke',
    senderRole: 'farmer',
    recipientId: 'buyer-restaurant-1',
    recipientName: 'Chef Marcus Sterling',
    content: 'The reefer truck departed Jos at 8am this morning. Crates are logged at 13.5°C. Driver contact is shared in order tracker.',
    timestamp: 'Today, 08:45',
    read: true
  },
  {
    id: 'msg-5',
    conversationId: 'conv-2',
    senderId: 'buyer-wholesaler-1',
    senderName: 'Alhaji Musa Danbaba',
    senderRole: 'wholesaler',
    recipientId: 'farmer-2',
    recipientName: 'Amina Bello',
    content: 'Can your cooperative supply 150 bags of Yellow Maize weekly starting next month? We are willing to contract at ₦33/bag with advance escrow release.',
    timestamp: 'Today, 09:12',
    read: false,
    inquiry: {
      productId: 'prod-3',
      productTitle: 'Clean Sun-Dried Yellow Maize (Moisture < 12%)',
      productImage: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
      inquiryType: 'price_offer',
      proposedPrice: 33,
      proposedQty: 150
    }
  }
];

export const INITIAL_REQUESTS: ProductRequest[] = [
  {
    id: 'req-1',
    buyerId: 'buyer-restaurant-1',
    buyerName: 'Chef Marcus Sterling',
    buyerCompany: 'The Grand Bistro & Grill',
    cropName: 'Organic Baby Spinach & Rocket Arugula',
    category: 'Vegetables',
    quantityNeeded: 40,
    unit: 'crates (5kg each)',
    targetPricePerUnit: 18,
    deliveryLocation: 'Victoria Island, Lagos',
    requiredDate: '2026-11-20',
    description: 'Looking for tender, pre-washed organic hydroponic or greenhouse baby spinach and arugula. Must be free from pesticide residues. Weekly supply contract possible.',
    urgency: 'High Volume',
    status: 'open',
    responsesCount: 4,
    createdAt: '2026-11-09'
  },
  {
    id: 'req-2',
    buyerId: 'buyer-wholesaler-1',
    buyerName: 'Alhaji Musa Danbaba',
    buyerCompany: 'Apex Grains & Industrial Processing',
    cropName: 'Clean Soya Beans (High Protein Content)',
    category: 'Grains & Cereals',
    quantityNeeded: 500,
    unit: 'bags (50kg)',
    targetPricePerUnit: 42,
    deliveryLocation: 'Dawanau Grain Hub, Kano',
    requiredDate: '2026-11-25',
    description: 'Procuring 500 bags for export solvent extraction plant. Moisture must be under 11%, foreign matter under 1.5%. Inspection at delivery dock.',
    urgency: 'Standard',
    status: 'open',
    responsesCount: 7,
    createdAt: '2026-11-07'
  },
  {
    id: 'req-3',
    buyerId: 'buyer-supermarket-1',
    buyerName: 'Sarah Lin',
    buyerCompany: 'FreshMart Supermarkets',
    cropName: 'Seedless Table Watermelons (Medium 6-8kg)',
    category: 'Fruits',
    quantityNeeded: 300,
    unit: 'pieces',
    targetPricePerUnit: 3.5,
    deliveryLocation: 'Central Business District, Abuja',
    requiredDate: '2026-11-18',
    description: 'Sweet, crisp red seedless watermelons for supermarket fruit cuts and whole displays. Regular deliveries wanted twice a week.',
    urgency: 'Urgent',
    status: 'open',
    responsesCount: 3,
    createdAt: '2026-11-10'
  }
];

export const INITIAL_MARKET_INSIGHTS: MarketInsight[] = [
  {
    id: 'ins-1',
    crop: 'Roma Tomatoes',
    category: 'Vegetables',
    currentAvgPrice: 31.5,
    unit: 'crate (25kg)',
    priceChangePercent: 8.4,
    trend: 'up',
    demandLevel: 'Very High',
    regionalPrices: [
      { region: 'Jos Highlands (Farm Gate)', price: 26.0 },
      { region: 'Abuja Wholesale Hub', price: 32.0 },
      { region: 'Lagos Mile 12 Terminal', price: 38.5 },
      { region: 'Port Harcourt Terminal', price: 41.0 }
    ],
    priceHistory: [
      { month: 'Jun', price: 22 },
      { month: 'Jul', price: 24 },
      { month: 'Aug', price: 27 },
      { month: 'Sep', price: 25 },
      { month: 'Oct', price: 29 },
      { month: 'Nov', price: 31.5 }
    ],
    marketCommentary: 'Strong festive restaurant demand paired with temporary transition between wet and dry season irrigation is pushing tomato prices upward. Direct farm sourcing saves up to 24% compared to urban terminal brokers.',
    inSeasonMonths: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
  },
  {
    id: 'ins-2',
    crop: 'Yellow Maize',
    category: 'Grains & Cereals',
    currentAvgPrice: 36.0,
    unit: 'bag (50kg)',
    priceChangePercent: -4.2,
    trend: 'down',
    demandLevel: 'High',
    regionalPrices: [
      { region: 'Kaduna / Kano Farm Gate', price: 31.5 },
      { region: 'Dawanau Central Market', price: 34.0 },
      { region: 'Ibadan Feed Mill Cluster', price: 38.5 },
      { region: 'Lagos Industrial Harbor', price: 40.0 }
    ],
    priceHistory: [
      { month: 'Jun', price: 45 },
      { month: 'Jul', price: 44 },
      { month: 'Aug', price: 41 },
      { month: 'Sep', price: 39 },
      { month: 'Oct', price: 37 },
      { month: 'Nov', price: 36 }
    ],
    marketCommentary: 'Main season harvest arrivals in northern grain belts have increased supply liquidity, bringing prices down 4.2% week-on-week. Excellent buying window for commercial poultry feed compounders.',
    inSeasonMonths: ['Sep', 'Oct', 'Nov', 'Dec']
  },
  {
    id: 'ins-3',
    crop: 'Hass Avocados',
    category: 'Fruits',
    currentAvgPrice: 34.0,
    unit: 'carton (4kg)',
    priceChangePercent: 12.1,
    trend: 'up',
    demandLevel: 'Very High',
    regionalPrices: [
      { region: 'Oyo / Osun Farm Gate', price: 28.0 },
      { region: 'Lagos Supermarkets', price: 42.0 },
      { region: 'Abuja High-End Retail', price: 45.0 }
    ],
    priceHistory: [
      { month: 'Jun', price: 26 },
      { month: 'Jul', price: 25 },
      { month: 'Aug', price: 28 },
      { month: 'Sep', price: 30 },
      { month: 'Oct', price: 32 },
      { month: 'Nov', price: 34 }
    ],
    marketCommentary: 'Export air shipments to Europe and Middle East are tightening domestic availability, driving premium prices for Grade A fruit.',
    inSeasonMonths: ['May', 'Jun', 'Jul', 'Aug', 'Sep']
  },
  {
    id: 'ins-4',
    crop: 'African Catfish (Live)',
    category: 'Fish & Seafood',
    currentAvgPrice: 4.5,
    unit: 'kg',
    priceChangePercent: 0.5,
    trend: 'stable',
    demandLevel: 'High',
    regionalPrices: [
      { region: 'Delta Ponds Gate', price: 3.9 },
      { region: 'Lagos Fish Terminals', price: 4.7 },
      { region: 'Enugu Urban Markets', price: 4.8 }
    ],
    priceHistory: [
      { month: 'Jun', price: 4.2 },
      { month: 'Jul', price: 4.3 },
      { month: 'Aug', price: 4.4 },
      { month: 'Sep', price: 4.4 },
      { month: 'Oct', price: 4.5 },
      { month: 'Nov', price: 4.5 }
    ],
    marketCommentary: 'Stable aquaculture feed costs and continuous weekly harvesting cycles are keeping table catfish prices steady across major hospitality hubs.',
    inSeasonMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    productTitle: 'Fresh Greenhouse Roma Tomatoes',
    farmerId: 'farmer-1',
    buyerId: 'buyer-restaurant-1',
    buyerName: 'Chef Marcus Sterling',
    buyerCompany: 'The Grand Bistro & Grill',
    rating: 5,
    comment: 'Exceptional tomato firmness and brix. Arrived in Jos-to-Lagos cold transit without a single cracked tomato. Our pomodoro reduction was noticeably sweeter without added sugar.',
    date: '2026-11-04',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-2',
    productTitle: 'Highland Nicola Irish Potatoes',
    farmerId: 'farmer-1',
    buyerId: 'buyer-supermarket-1',
    buyerName: 'Sarah Lin',
    buyerCompany: 'FreshMart Supermarkets',
    rating: 5,
    comment: 'Uniform grading and clean packaging made these sell out within 48 hours at our Abuja central store. Very pleased with farmer Joshua Adeleke communication.',
    date: '2026-11-02',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'prod-3',
    productTitle: 'Clean Sun-Dried Yellow Maize',
    farmerId: 'farmer-2',
    buyerId: 'buyer-wholesaler-1',
    buyerName: 'Alhaji Musa Danbaba',
    buyerCompany: 'Apex Grains & Industrial Processing',
    rating: 5,
    comment: 'Moisture tested at 11.4% upon arrival at our Kano milling dock. Destoned cleanly with virtually zero chaf. We will be executing a recurring contract.',
    date: '2026-10-30',
    verifiedPurchase: true
  }
];
