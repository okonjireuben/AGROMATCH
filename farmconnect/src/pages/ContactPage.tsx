import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Procurement Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sentConfirm, setSentConfirm] = useState(false);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does FarmConnect Escrow Protection work?",
      a: "When a buyer places an order, payment is reserved in FarmConnect's secure escrow vault. The farmer is notified to harvest and package the order. Only after the buyer physically receives and inspects the produce at their receiving bay (within a 24-hour window) are the funds automatically released into the farmer's bank account."
    },
    {
      q: "How are farmers verified on FarmConnect?",
      a: "Our field verification team inspects registered farms by cross-referencing GPS land coordinates, CAC/cooperative registration documents, and conducting physical or drone quality assessments. Only farmers who meet our agronomic sanitation standards receive the green 'Verified Producer' badge."
    },
    {
      q: "How does temperature-controlled delivery and logistics work?",
      a: "FarmConnect coordinates a network of specialized refrigerated trucks (reefers) and regional agricultural transit hubs. From Jos Highlands and Kaduna down to Lagos and Abuja, products maintain cold-chain temperatures (typically 12°C to 15°C for vegetables, below 4°C for dairy and fish) throughout the journey."
    },
    {
      q: "Can restaurants and hotels set up recurring weekly deliveries?",
      a: "Yes! Commercial buyers can submit an Enterprise RFQ or establish a standing supply contract. You specify the weekly crates of tomatoes, potatoes, or eggs needed, and our system automatically schedules recurring harvest batches with verified producers."
    },
    {
      q: "What happens if produce arrives damaged or fails grade inspection?",
      a: "Because buyer funds remain in escrow, you have 24 hours from delivery to upload photo evidence of damaged or sub-grade crates. Our dispute resolution council reviews the submission immediately to initiate a partial or full escrow refund or order replacement dispatch."
    },
    {
      q: "Are there platform commission fees for farmers?",
      a: "Listing agricultural produce on FarmConnect is 100% free. We charge a modest 3.5% escrow processing and quality audit fee on completed, successfully delivered transactions, which is vastly lower than traditional broker markups of 30-50%."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSentConfirm(true);
      showToast({
        title: 'Support Ticket Created',
        message: 'Our Trade Support Desk will follow up within 2 hours.',
        variant: 'success'
      });
      setName('');
      setEmail('');
      setMessage('');
    }, 900);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
          Support & Trade Assistance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
          Contact FarmConnect
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Need assistance with bulk procurement, farmer onboarding, cold-chain transport, or dispute resolution? Our dedicated agricultural support team is here to assist.
        </p>
      </div>

      {/* Main Grid: Contact Form & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Contact Information & Hubs */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-900 text-base font-display">
              Regional Agricultural Hubs
            </h3>

            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">Headquarters & Trade Desk:</strong>
                  Plot 1402 Central Business District, Abuja FCT
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">Jos Cold Chain Collection Hub:</strong>
                  Plateau Agricultural Development Cluster, Jos
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">Lagos Hospitality Terminal:</strong>
                  14 Adeleke Adedoyin, Victoria Island, Lagos
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-700">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-forest-700" />
                <span>+234 800 3276 266 (24/7 Farmer Hotline)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-forest-700" />
                <span>support@farmconnect.org</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-forest-700" />
                <span>Dispatch Desk: 6:00 AM – 8:00 PM Daily</span>
              </div>
            </div>
          </div>

          <div className="bg-forest-900 text-white p-6 rounded-3xl space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Escrow Dispute Hotline</span>
            </div>
            <p className="text-xs text-forest-200 leading-relaxed">
              If you have an urgent delivery issue or cargo temperature dispute, our on-call logistics officers resolve inspection complaints within 2 hours.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900 font-display">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-500">Fill in the form below and an agricultural officer will reach out promptly.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chef Marcus Sterling"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Subject of Inquiry</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
              >
                <option value="Procurement Inquiry">Wholesale Bulk Procurement Inquiry</option>
                <option value="Farmer Onboarding">Farmer Verification & Onboarding</option>
                <option value="Cold Chain Logistics">Cold Chain Transit & Truck Allocation</option>
                <option value="Escrow Settlement">Escrow Deposit & Settlement Support</option>
                <option value="Dispute Resolution">Produce Inspection / Quality Dispute</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Your Detailed Message</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your inquiry, volumes needed, or delivery challenges..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className="px-6 py-3.5 bg-forest-700 hover:bg-forest-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitted ? 'Transmitting Message...' : 'Send Message'}</span>
            </button>

            {sentConfirm && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Your message has been sent to the FarmConnect Trade Support Desk. We will respond within 2 hours.</span>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Frequently Asked Questions (FAQ) Section */}
      <div className="bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest">
            Knowledge Base
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">
            Answers to common questions about farm-gate pricing, escrow security, and delivery logistics.
          </p>
        </div>

        <div className="max-w-3xl mx-auto divide-y divide-slate-200">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;

            return (
              <div key={index} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-900 focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-forest-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="pt-3 text-xs text-slate-600 leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

