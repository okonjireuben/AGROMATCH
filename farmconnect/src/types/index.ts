export type UserRole = 
  | 'farmer' 
  | 'buyer' 
  | 'restaurant' 
  | 'supermarket' 
  | 'wholesaler' 
  | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  location: string;
  avatar: string;
  companyName?: string;
  verified: boolean;
  verificationStatus: 'verified' | 'pending' | 'rejected' | 'unverified';
  memberSince: string;
  bio?: string;
  rating?: number;
  totalSales?: number;
  // Farmer specific
  farmDetails?: {
    farmName: string;
    acreage: string;
    primaryCrops: string[];
    photos: string[];
    certifications: string[];
    harvestSchedule: string;
    latitude?: number;
    longitude?: number;
    verificationDocName?: string;
  };
  // Buyer specific
  savedFarmers?: string[]; // farmer IDs
  savedProducts?: string[]; // product IDs
}

export type ProductCategory = 
  | 'Grains & Cereals'
  | 'Fruits'
  | 'Vegetables'
  | 'Tubers & Roots'
  | 'Livestock'
  | 'Poultry & Eggs'
  | 'Fish & Seafood'
  | 'Dairy Products'
  | 'Cash Crops'
  | 'Processed Agricultural Products';

export type ProductGrade = 
  | 'Grade A (Export/Premium)'
  | 'Grade B (Commercial/Retail)'
  | 'Grade C (Food Processing)';

export interface BulkDiscountTier {
  minQty: number;
  pricePerUnit: number;
}

export interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerAvatar: string;
  farmName: string;
  verifiedFarmer: boolean;
  title: string;
  category: ProductCategory;
  description: string;
  price: number;
  unit: 'kg' | 'bag (50kg)' | 'crate' | 'ton' | 'carton' | 'dozen' | 'liter' | 'head';
  availableQty: number;
  minOrderQty: number;
  grade: ProductGrade;
  location: string;
  region: string;
  images: string[];
  harvestDate: string;
  isOrganic: boolean;
  inSeason: boolean;
  bulkDiscounts: BulkDiscountTier[];
  rating: number;
  reviewCount: number;
  status: 'active' | 'out_of_stock' | 'pending_harvest' | 'archived';
  shelfLifeDays?: number;
  storageRequirement?: string;
  deliveryOptions: ('farm_pickup' | 'local_delivery' | 'interstate_shipping')[];
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 
  | 'Pending'
  | 'Accepted'
  | 'Processing'
  | 'Ready for Pickup'
  | 'In Transit'
  | 'Delivered'
  | 'Cancelled';

export interface OrderItem {
  product: Product;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  time: string;
  note: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  buyerRole: UserRole;
  buyerCompany?: string;
  farmerId: string;
  farmerName: string;
  farmName: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  deliveryType: 'delivery' | 'pickup';
  deliveryAddress?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    deliveryNotes?: string;
  };
  pickupLocation?: string;
  paymentMethod: 'escrow' | 'card' | 'bank_transfer' | 'pay_on_delivery';
  paymentStatus: 'paid' | 'escrow_held' | 'pending' | 'refunded';
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  estimatedDeliveryDate?: string;
  trackingNumber?: string;
  carrier?: string;
  timeline: OrderTimelineEvent[];
  notes?: string;
  ratingSubmitted?: boolean;
}

export interface ProductInquiryAttachment {
  productId: string;
  productTitle: string;
  productImage: string;
  inquiryType: 'general' | 'price_offer' | 'bulk_request';
  proposedPrice?: number;
  proposedQty?: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  recipientName: string;
  content: string;
  timestamp: string;
  read: boolean;
  inquiry?: ProductInquiryAttachment;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participants: {
    id: string;
    name: string;
    role: UserRole;
    avatar: string;
    farmOrCompany?: string;
  }[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface ProductRequest {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerCompany?: string;
  cropName: string;
  category: ProductCategory;
  quantityNeeded: number;
  unit: string;
  targetPricePerUnit: number;
  deliveryLocation: string;
  requiredDate: string;
  description: string;
  urgency: 'Standard' | 'Urgent' | 'High Volume';
  status: 'open' | 'negotiating' | 'fulfilled' | 'closed';
  responsesCount: number;
  createdAt: string;
}

export interface MarketInsight {
  id: string;
  crop: string;
  category: ProductCategory;
  currentAvgPrice: number;
  unit: string;
  priceChangePercent: number;
  trend: 'up' | 'down' | 'stable';
  demandLevel: 'High' | 'Very High' | 'Moderate';
  regionalPrices: { region: string; price: number }[];
  priceHistory: { month: string; price: number }[];
  marketCommentary: string;
  inSeasonMonths: string[];
}

export interface Review {
  id: string;
  productId: string;
  productTitle: string;
  farmerId: string;
  buyerId: string;
  buyerName: string;
  buyerCompany?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

