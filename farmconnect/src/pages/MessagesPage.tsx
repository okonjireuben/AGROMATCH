import React, { useState } from 'react';
import { 
  Send, 
  Search, 
  DollarSign, 
  CheckCheck, 
  Tag, 
  User, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Sparkles,
  Paperclip,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Message, Conversation, ProductInquiryAttachment } from '../types';

export const MessagesPage: React.FC = () => {
  const { 
    currentUser, 
    allUsers, 
    conversations, 
    messages, 
    sendMessage, 
    markConversationAsRead,
    activeConversationId,
    setActiveConversationId,
    products 
  } = useApp();

  // Active conversation selection synced with AppContext
  const selectedConvId = activeConversationId || (conversations.length > 0 ? conversations[0].id : '');

  const [messageInput, setMessageInput] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [showPriceOfferDialog, setShowPriceOfferDialog] = useState(false);
  const [offerPrice, setOfferPrice] = useState(28);
  const [offerQty, setOfferQty] = useState(25);

  // Active conversation object
  const activeConv = conversations.find(c => c.id === selectedConvId) || conversations[0];

  // Recipient in active conversation
  const partnerInfo = activeConv?.participants.find(p => p.id !== currentUser.id) || {
    id: 'farmer-1',
    name: 'Joshua Adeleke',
    role: 'farmer' as const,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    farmOrCompany: 'Highland Green Organic Farms'
  };

  // Full partner profile from allUsers
  const partnerFullProfile = allUsers.find(u => u.id === partnerInfo.id);

  // Filter messages for active conversation
  const conversationMessages = messages.filter(m => m.conversationId === activeConv?.id);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeConv) return;

    sendMessage(partnerInfo.id, messageInput.trim());
    setMessageInput('');

    // Simulate realistic smart auto-reply after 1.5 seconds if talking to another user
    setTimeout(() => {
      if (partnerInfo.role === 'farmer') {
        const farmerReplies = [
          `Thank you for reaching out! Yes, our current harvest batch is looking excellent. We have verified cold-chain trucks departing Jos Plateau on Wednesday and Friday mornings.`,
          `We can accommodate that order. If you place it with escrow through FarmConnect, I will personally tag and supervise the crate grading in the packing shed.`,
          `Crates are packed with ventilated protective liners. Moisture and brix levels will be included on the delivery manifest.`
        ];
        const randomReply = farmerReplies[Math.floor(Math.random() * farmerReplies.length)];
        sendMessage(currentUser.id, randomReply);
      } else {
        const buyerReplies = [
          `Thanks for confirming! Our receiving bay is ready. Please ensure refrigerated logs show below 14°C on arrival.`,
          `Understood. We will approve the escrow release as soon as our head chef inspects the crates.`
        ];
        const randomReply = buyerReplies[Math.floor(Math.random() * buyerReplies.length)];
        sendMessage(currentUser.id, randomReply);
      }
    }, 1500);
  };

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const product = products[0];

    const offerContent = `I am submitting a formal price offer: ${offerQty} crates of ${product.title} at ₦${offerPrice}/crate. Total proposed: ₦${(offerQty * offerPrice).toLocaleString()}. Can you confirm availability for delivery this week?`;

    sendMessage(partnerInfo.id, offerContent, {
      productId: product.id,
      productTitle: product.title,
      productImage: product.images[0],
      inquiryType: 'price_offer',
      proposedPrice: offerPrice,
      proposedQty: offerQty
    });

    setShowPriceOfferDialog(false);
  };

  const quickReplies = [
    "Is this available for immediate refrigerated dispatch?",
    "Can you provide Grade-A certificate of inspection?",
    "What is your best bulk rate for 100+ units?",
    "Can we arrange farm-gate pickup this Saturday?"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
          Direct Trade Communications
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
          Farmer - Buyer Messaging Center
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Direct communication, price offers, and order coordination with zero intermediaries.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-[720px] flex flex-col md:flex-row">
        {/* Left: Conversation List */}
        <div className="w-full md:w-80 lg:w-96 border-r border-slate-200 flex flex-col bg-slate-50/50">
          {/* Header search */}
          <div className="p-4 border-b border-slate-200 bg-white">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-500"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {conversations.map((conv) => {
              const partner = conv.participants.find(p => p.id !== currentUser.id) || conv.participants[0];
              const isSelected = conv.id === selectedConvId;

              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    setActiveConversationId(conv.id);
                    markConversationAsRead(conv.id);
                  }}
                  className={`p-4 flex items-start gap-3 cursor-pointer transition-colors ${
                    isSelected ? 'bg-forest-50/80 border-l-4 border-forest-600' : 'hover:bg-slate-100/60'
                  }`}
                >
                  <img 
                    src={partner.avatar} 
                    alt={partner.name} 
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0 border border-white shadow-xs" 
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{partner.name}</h4>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">{conv.lastMessageTime}</span>
                    </div>
                    <p className="text-[11px] font-medium text-forest-700 truncate">{partner.farmOrCompany}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{conv.lastMessage}</p>
                  </div>
                  {conv.unreadCount > 0 && !isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-forest-600 flex-shrink-0 self-center" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-50/20">
          {activeConv ? (
            <>
              {/* Partner Header */}
              <div className="p-4 px-6 border-b border-slate-200 bg-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src={partnerInfo.avatar} 
                    alt={partnerInfo.name} 
                    className="w-10 h-10 rounded-full object-cover border border-forest-500" 
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 text-sm">{partnerInfo.name}</h3>
                      {partnerFullProfile?.verified && (
                        <span title="Verified Producer">
                          <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">
                      {partnerInfo.farmOrCompany} • <span className="capitalize">{partnerInfo.role}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPriceOfferDialog(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs rounded-xl transition-colors shadow-xs"
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Make Price Offer</span>
                  </button>
                  <a
                    href={`tel:${partnerFullProfile?.phone || '+2348003276266'}`}
                    className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
                    title="Direct Phone Contact"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Chat Message Scroll */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {conversationMessages.map((msg) => {
                  const isMe = msg.senderId === currentUser.id;

                  return (
                    <div 
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mb-1 px-1">
                        <span>{msg.senderName}</span>
                        <span>•</span>
                        <span>{msg.timestamp}</span>
                      </div>

                      {/* Attached Product / Offer Card */}
                      {msg.inquiry && (
                        <div className={`mb-1.5 max-w-sm p-3 rounded-2xl border shadow-xs flex items-center gap-3 ${
                          isMe ? 'bg-forest-800 text-white border-forest-700' : 'bg-white border-slate-200'
                        }`}>
                          <img 
                            src={msg.inquiry.productImage} 
                            alt="" 
                            className="w-12 h-12 rounded-xl object-cover bg-slate-200 flex-shrink-0" 
                          />
                          <div className="text-xs">
                            <span className="font-bold block leading-tight line-clamp-1">
                              {msg.inquiry.productTitle}
                            </span>
                            {msg.inquiry.inquiryType === 'price_offer' && (
                              <p className="text-[11px] font-semibold mt-0.5 text-amber-300">
                                Negotiated Offer: ₦{msg.inquiry.proposedPrice}/unit ({msg.inquiry.proposedQty} units)
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Message Bubble */}
                      <div 
                        className={`max-w-md px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                          isMe 
                            ? 'bg-forest-700 text-white rounded-br-xs' 
                            : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Reply Chips */}
              <div className="px-6 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase whitespace-nowrap">Suggested:</span>
                {quickReplies.map((qr, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMessageInput(qr)}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg whitespace-nowrap text-[11px] font-medium transition-colors"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              {/* Message Input Bar */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={`Write your message to ${partnerInfo.name}...`}
                  className="flex-1 text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-forest-500 font-medium"
                />
                <button
                  type="submit"
                  disabled={!messageInput.trim()}
                  className="p-3 bg-forest-700 hover:bg-forest-800 disabled:opacity-40 text-white rounded-2xl transition-all shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400 text-xs">
              Select a conversation to begin direct agricultural trade communication.
            </div>
          )}
        </div>
      </div>

      {/* QUICK OFFER MODAL DIALOG */}
      {showPriceOfferDialog && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-base font-display flex items-center gap-2">
              <Tag className="w-4 h-4 text-forest-700" />
              <span>Submit Price Negotiation Offer</span>
            </h3>
            <p className="text-xs text-slate-500">
              Propose a custom price and volume to {partnerInfo.name}.
            </p>

            <form onSubmit={handleSendOffer} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quantity (Crates/Units)</label>
                  <input
                    type="number"
                    min={5}
                    value={offerQty}
                    onChange={(e) => setOfferQty(parseInt(e.target.value) || 5)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Proposed Unit Price (₦)</label>
                  <input
                    type="number"
                    step="0.5"
                    min={1}
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(parseFloat(e.target.value) || 1)}
                    className="w-full text-xs font-bold p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="p-3 bg-forest-50 rounded-xl text-xs font-semibold text-forest-900 flex justify-between">
                <span>Proposed Total Value:</span>
                <span>₦{(offerQty * offerPrice).toLocaleString()}</span>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 py-2.5 bg-forest-700 text-white font-bold text-xs rounded-xl shadow">
                  Send Price Proposal
                </button>
                <button type="button" onClick={() => setShowPriceOfferDialog(false)} className="px-4 py-2.5 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
