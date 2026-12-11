import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  Product, 
  Order, 
  CartItem, 
  Conversation, 
  Message, 
  ProductRequest, 
  MarketInsight, 
  Review, 
  OrderStatus,
  ProductInquiryAttachment,
  UserRole
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_CONVERSATIONS, 
  INITIAL_MESSAGES, 
  INITIAL_REQUESTS, 
  INITIAL_MARKET_INSIGHTS, 
  INITIAL_REVIEWS 
} from '../data/mockData';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'message' | 'verification' | 'system';
}

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  variant?: 'success' | 'info' | 'warning';
  actionLabel?: string;
  onAction?: () => void;
}

interface AppContextType {
  currentUser: UserProfile;
  allUsers: UserProfile[];
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  conversations: Conversation[];
  messages: Message[];
  productRequests: ProductRequest[];
  marketInsights: MarketInsight[];
  reviews: Review[];
  savedFarmerIds: string[];
  savedProductIds: string[];
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  toasts: ToastItem[];
  activeConversationId: string;
  setActiveConversationId: (id: string) => void;
  openConversationWith: (partnerId: string) => string | null;
  showToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;

  // User actions
  switchUser: (user: UserProfile) => void;
  updateCurrentUserProfile: (updates: Partial<UserProfile>) => void;
  registerUser: (data: Partial<UserProfile>) => UserProfile;
  logout: () => void;
  deleteUser: (userId: string) => void;

  // Product actions
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Cart actions
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;

  // Order actions
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'timeline'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;

  // Favorites
  toggleSaveFarmer: (farmerId: string) => void;
  toggleSaveProduct: (productId: string) => void;
  isFarmerSaved: (farmerId: string) => boolean;
  isProductSaved: (productId: string) => boolean;

  // Messaging
  sendMessage: (recipientId: string, content: string, inquiry?: ProductInquiryAttachment) => void;
  markConversationAsRead: (conversationId: string) => void;

  // Product Requests
  createProductRequest: (req: Omit<ProductRequest, 'id' | 'createdAt' | 'responsesCount' | 'status'>) => ProductRequest;

  // Reviews
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;

  // Admin Verification
  approveFarmerVerification: (farmerId: string) => void;
  rejectFarmerVerification: (farmerId: string, reason?: string) => void;

  // Notifications
  markAllNotificationsAsRead: () => void;
  addNotification: (title: string, message: string, type: AppNotification['type']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'farmconnect_users_v1',
  CURRENT_USER_ID: 'farmconnect_current_user_id_v1',
  PRODUCTS: 'farmconnect_products_v1',
  ORDERS: 'farmconnect_orders_v1',
  CART: 'farmconnect_cart_v1',
  CONVERSATIONS: 'farmconnect_conversations_v1',
  MESSAGES: 'farmconnect_messages_v1',
  REQUESTS: 'farmconnect_requests_v1',
  REVIEWS: 'farmconnect_reviews_v1',
  SAVED_FARMERS: 'farmconnect_saved_farmers_v1',
  SAVED_PRODUCTS: 'farmconnect_saved_products_v1',
  NOTIFICATIONS: 'farmconnect_notifications_v1',
};

const LEGACY_SEEDED_AVATARS: Record<string, string> = {
  'farmer-1': 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
  'farmer-2': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  'farmer-3': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'farmer-4': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
  'buyer-supermarket-1': 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  'buyer-wholesaler-1': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  'buyer-individual-1': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  'admin-1': 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
};

const getSeededUserAvatar = (userId: string, avatar: string): string => {
  const initialUser = INITIAL_USERS.find(user => user.id === userId);
  return avatar === LEGACY_SEEDED_AVATARS[userId] && initialUser
    ? initialUser.avatar
    : avatar;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from localStorage or mock defaults
  const [allUsers, setAllUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved
      ? (JSON.parse(saved) as UserProfile[]).map(user => {
          const avatar = getSeededUserAvatar(user.id, user.avatar);
          return avatar === user.avatar ? user : { ...user, avatar };
        })
      : INITIAL_USERS;
  });

  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
    return saved || 'farmer-1'; // Default to Joshua Adeleke (farmer)
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return saved
      ? (JSON.parse(saved) as Product[]).map(product => {
          const farmerAvatar = getSeededUserAvatar(product.farmerId, product.farmerAvatar);
          return farmerAvatar === product.farmerAvatar ? product : { ...product, farmerAvatar };
        })
      : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    return saved ? JSON.parse(saved) : [];
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
    return saved
      ? (JSON.parse(saved) as Conversation[]).map(conversation => ({
          ...conversation,
          participants: conversation.participants.map(participant => {
            const avatar = getSeededUserAvatar(participant.id, participant.avatar);
            return avatar === participant.avatar ? participant : { ...participant, avatar };
          })
        }))
      : INITIAL_CONVERSATIONS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [productRequests, setProductRequests] = useState<ProductRequest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
  });

  const [marketInsights] = useState<MarketInsight[]>(INITIAL_MARKET_INSIGHTS);

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [savedFarmerIds, setSavedFarmerIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_FARMERS);
    return saved ? JSON.parse(saved) : ['farmer-1', 'farmer-2'];
  });

  const [savedProductIds, setSavedProductIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_PRODUCTS);
    return saved ? JSON.parse(saved) : ['prod-1', 'prod-6'];
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : [
      {
        id: 'notif-1',
        title: 'New Order Received',
        message: 'Chef Marcus Sterling placed order #FC-84920 for 15 crates of Roma Tomatoes',
        time: '2 hours ago',
        read: false,
        type: 'order'
      },
      {
        id: 'notif-2',
        title: 'Verification Approved',
        message: 'Your farm profile has been verified by the FarmConnect Quality Council',
        time: '1 day ago',
        read: true,
        type: 'verification'
      }
    ];
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
    const parsed = saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
    return parsed[0]?.id || '';
  });

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const showToast = (toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts(prev => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Keep localStorage updated
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
  }, [currentUserId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(productRequests));
  }, [productRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED_FARMERS, JSON.stringify(savedFarmerIds));
  }, [savedFarmerIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED_PRODUCTS, JSON.stringify(savedProductIds));
  }, [savedProductIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  // Current active user
  const currentUser: UserProfile = allUsers.find(u => u.id === currentUserId) || allUsers[0];

  const switchUser = (user: UserProfile) => {
    setCurrentUserId(user.id);
  };

  const updateCurrentUserProfile = (updates: Partial<UserProfile>) => {
    setAllUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...updates } : u));
  };

  const registerUser = (data: Partial<UserProfile>): UserProfile => {
    const newId = `user-${Date.now()}`;
    const newUser: UserProfile = {
      id: newId,
      name: data.name || 'New User',
      email: data.email || 'user@example.com',
      role: data.role || 'buyer',
      phone: data.phone || '+234 800 000 0000',
      location: data.location || 'Lagos, Nigeria',
      avatar: data.avatar || 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80',
      companyName: data.companyName,
      verified: data.role === 'admin',
      verificationStatus: data.role === 'farmer' ? 'pending' : 'verified',
      memberSince: 'Just now',
      bio: data.bio || '',
      farmDetails: data.role === 'farmer' ? {
        farmName: data.companyName || `${data.name}'s Farm`,
        acreage: '10 Acres',
        primaryCrops: ['Fresh Vegetables', 'Grains'],
        photos: ['https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'],
        certifications: ['Verification Under Review'],
        harvestSchedule: 'Seasonal batches',
        verificationDocName: 'registration_document.pdf'
      } : undefined
    };

    setAllUsers(prev => [newUser, ...prev]);
    setCurrentUserId(newId);
    return newUser;
  };

  const logout = () => {
    // Reset to public buyer or default
    setCurrentUserId('buyer-restaurant-1');
  };

  const deleteUser = (userId: string) => {
    setAllUsers(prev => prev.filter(u => u.id !== userId));
  };

  // Product Actions
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      rating: 5.0,
      reviewCount: 0
    };
    setProducts(prev => [newProduct, ...prev]);
    addNotification('Product Listed', `Your product "${newProduct.title}" is now live on the marketplace.`, 'system');
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  // Cart Actions
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast({
      title: 'Added to Harvest Basket',
      message: `${quantity} ${product.unit}${quantity > 1 ? 's' : ''} of ${product.title}`,
      variant: 'success'
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cart.reduce((sum, item) => {
    // Check bulk discount
    const bestDiscount = item.product.bulkDiscounts
      ?.slice()
      .sort((a, b) => b.minQty - a.minQty)
      .find(tier => item.quantity >= tier.minQty);

    const price = bestDiscount ? bestDiscount.pricePerUnit : item.product.price;
    return sum + (price * item.quantity);
  }, 0);

  // Order Actions
  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'timeline'>): Order => {
    const orderNumber = `FC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [
        {
          status: 'Pending',
          time: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
          note: `Order placed by ${orderData.buyerName}. Escrow reserved.`
        }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();

    addNotification(
      'Order Placed Successfully',
      `Order #${orderNumber} for ₦${orderData.total.toLocaleString()} has been placed.`,
      'order'
    );

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, note?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const timeStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        const newTimeline = [
          ...o.timeline,
          {
            status,
            time: timeStr,
            note: note || `Order updated to ${status}`
          }
        ];
        return {
          ...o,
          status,
          updatedAt: new Date().toISOString(),
          timeline: newTimeline
        };
      }
      return o;
    }));

    addNotification(
      'Order Status Updated',
      `Order ${orderId} is now marked as ${status}.`,
      'order'
    );
  };

  // Favorites
  const toggleSaveFarmer = (farmerId: string) => {
    const alreadySaved = savedFarmerIds.includes(farmerId);
    setSavedFarmerIds(prev => 
      alreadySaved ? prev.filter(id => id !== farmerId) : [...prev, farmerId]
    );
    const farmer = allUsers.find(u => u.id === farmerId);
    showToast({
      title: alreadySaved ? 'Removed from Followed Farmers' : 'Farmer Followed',
      message: farmer ? `${farmer.name} (${farmer.farmDetails?.farmName || farmer.companyName || 'Farm'})` : undefined,
      variant: alreadySaved ? 'info' : 'success'
    });
  };

  const toggleSaveProduct = (productId: string) => {
    const alreadySaved = savedProductIds.includes(productId);
    setSavedProductIds(prev =>
      alreadySaved ? prev.filter(id => id !== productId) : [...prev, productId]
    );
    const prod = products.find(p => p.id === productId);
    showToast({
      title: alreadySaved ? 'Removed from Saved Produce' : 'Saved to Favorites',
      message: prod?.title,
      variant: alreadySaved ? 'info' : 'success'
    });
  };

  const isFarmerSaved = (farmerId: string) => savedFarmerIds.includes(farmerId);
  const isProductSaved = (productId: string) => savedProductIds.includes(productId);

  const openConversationWith = (partnerId: string): string | null => {
    if (partnerId === currentUser.id) return activeConversationId || conversations[0]?.id || null;
    const existing = conversations.find(c =>
      c.participantIds.includes(currentUser.id) && c.participantIds.includes(partnerId)
    ) || conversations.find(c => c.participantIds.includes(partnerId));

    if (existing) {
      setActiveConversationId(existing.id);
      markConversationAsRead(existing.id);
      return existing.id;
    }

    const partner = allUsers.find(u => u.id === partnerId);
    if (!partner) return null;

    const convId = `conv-${Date.now()}`;
    const newConv: Conversation = {
      id: convId,
      participantIds: [currentUser.id, partner.id],
      participants: [
        {
          id: currentUser.id,
          name: currentUser.name,
          role: currentUser.role,
          avatar: currentUser.avatar,
          farmOrCompany: currentUser.companyName || currentUser.farmDetails?.farmName
        },
        {
          id: partner.id,
          name: partner.name,
          role: partner.role,
          avatar: partner.avatar,
          farmOrCompany: partner.companyName || partner.farmDetails?.farmName
        }
      ],
      lastMessage: 'Started a direct trade inquiry',
      lastMessageTime: 'Just now',
      unreadCount: 0
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(convId);
    return convId;
  };

  // Messaging
  const sendMessage = (recipientId: string, content: string, inquiry?: ProductInquiryAttachment) => {
    const recipient = allUsers.find(u => u.id === recipientId);
    if (!recipient) return;

    // Find existing conversation or create new
    let conv = conversations.find(c => 
      c.participantIds.includes(currentUser.id) && c.participantIds.includes(recipientId)
    );

    const convId = conv ? conv.id : `conv-${Date.now()}`;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: convId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      recipientId: recipient.id,
      recipientName: recipient.name,
      content,
      timestamp: 'Just now',
      read: false,
      inquiry
    };

    setMessages(prev => [...prev, newMsg]);

    if (conv) {
      setConversations(prev => prev.map(c => 
        c.id === convId 
          ? {
              ...c,
              lastMessage: content,
              lastMessageTime: 'Just now',
              unreadCount: c.unreadCount + 1
            }
          : c
      ));
    } else {
      const newConv: Conversation = {
        id: convId,
        participantIds: [currentUser.id, recipientId],
        participants: [
          {
            id: currentUser.id,
            name: currentUser.name,
            role: currentUser.role,
            avatar: currentUser.avatar,
            farmOrCompany: currentUser.companyName || currentUser.farmDetails?.farmName
          },
          {
            id: recipient.id,
            name: recipient.name,
            role: recipient.role,
            avatar: recipient.avatar,
            farmOrCompany: recipient.companyName || recipient.farmDetails?.farmName
          }
        ],
        lastMessage: content,
        lastMessageTime: 'Just now',
        unreadCount: 1
      };
      setConversations(prev => [newConv, ...prev]);
    }

    addNotification('Message Sent', `Sent message to ${recipient.name}`, 'message');
  };

  const markConversationAsRead = (conversationId: string) => {
    setConversations(prev => prev.map(c => c.id === conversationId ? { ...c, unreadCount: 0 } : c));
    setMessages(prev => prev.map(m => m.conversationId === conversationId ? { ...m, read: true } : m));
  };

  // Product Requests
  const createProductRequest = (req: Omit<ProductRequest, 'id' | 'createdAt' | 'responsesCount' | 'status'>): ProductRequest => {
    const newReq: ProductRequest = {
      ...req,
      id: `req-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      responsesCount: 0,
      status: 'open'
    };
    setProductRequests(prev => [newReq, ...prev]);
    addNotification('Crop Request Broadcasted', `Your request for ${newReq.cropName} is now visible to verified farmers.`, 'system');
    return newReq;
  };

  // Reviews
  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);

    // Recalculate product rating
    setProducts(prev => prev.map(p => {
      if (p.id === reviewData.productId) {
        const productReviews = [...reviews.filter(r => r.productId === p.id), newRev];
        const avg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
        return {
          ...p,
          rating: Number(avg.toFixed(1)),
          reviewCount: productReviews.length
        };
      }
      return p;
    }));

    addNotification('Review Posted', 'Thank you for rating your agricultural produce purchase!', 'system');
  };

  // Admin Actions
  const approveFarmerVerification = (farmerId: string) => {
    setAllUsers(prev => prev.map(u => {
      if (u.id === farmerId) {
        return {
          ...u,
          verified: true,
          verificationStatus: 'verified'
        };
      }
      return u;
    }));

    setProducts(prev => prev.map(p => {
      if (p.farmerId === farmerId) {
        return { ...p, verifiedFarmer: true };
      }
      return p;
    }));

    addNotification('Farmer Verified', `Farmer account ${farmerId} has been verified and granted the trust badge.`, 'verification');
  };

  const rejectFarmerVerification = (farmerId: string, reason?: string) => {
    setAllUsers(prev => prev.map(u => {
      if (u.id === farmerId) {
        return {
          ...u,
          verified: false,
          verificationStatus: 'rejected'
        };
      }
      return u;
    }));

    addNotification('Verification Rejected', `Farmer account ${farmerId} verification was rejected. Reason: ${reason || 'Incomplete documentation'}`, 'verification');
  };

  // Notifications
  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addNotification = (title: string, message: string, type: AppNotification['type']) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      time: 'Just now',
      read: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        allUsers,
        products,
        orders,
        cart,
        conversations,
        messages,
        productRequests,
        marketInsights,
        reviews,
        savedFarmerIds,
        savedProductIds,
        notifications,
        unreadNotificationsCount,
        toasts,
        activeConversationId,
        setActiveConversationId,
        openConversationWith,
        showToast,
        dismissToast,

        switchUser,
        updateCurrentUserProfile,
        registerUser,
        logout,
        deleteUser,

        addProduct,
        updateProduct,
        deleteProduct,

        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartTotalCount,
        cartSubtotal,

        createOrder,
        updateOrderStatus,

        toggleSaveFarmer,
        toggleSaveProduct,
        isFarmerSaved,
        isProductSaved,

        sendMessage,
        markConversationAsRead,

        createProductRequest,
        addReview,

        approveFarmerVerification,
        rejectFarmerVerification,

        markAllNotificationsAsRead,
        addNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
