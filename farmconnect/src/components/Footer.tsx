import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Send,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';
import { FarmConnectLogo } from './FarmConnectLogo';
import { useApp } from '../context/AppContext';

interface FooterProps {
  onNavigate: (page: string) => void;
  onSelectCategory?: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  const { showToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      showToast({
        title: 'Subscribed to Market Alerts',
        message: `${newsletterEmail} will receive weekly agricultural price updates.`,
        variant: 'success'
      });
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const categories = [
    'Grains & Cereals',
    'Vegetables',
    'Fruits',
    'Tubers & Roots',
    'Poultry & Eggs',
    'Fish & Seafood',
    'Cash Crops',
    'Processed Agricultural Products'
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <FarmConnectLogo size="lg" light showTagline />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mt-3">
              FarmConnect is a premier digital agricultural marketplace directly uniting verified producers with restaurants, retailers, supermarkets, and industrial food buyers. Transparent farm-gate pricing, zero predatory middlemen, and guaranteed escrow protection.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-emerald-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Escrow Secured
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verified Farm Audits
              </span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-3">
              {[
                { name: 'Twitter / X', icon: <Twitter className="w-4 h-4" /> },
                { name: 'Facebook', icon: <Facebook className="w-4 h-4" /> },
                { name: 'Instagram', icon: <Instagram className="w-4 h-4" /> },
                { name: 'LinkedIn', icon: <Linkedin className="w-4 h-4" /> },
                { name: 'YouTube', icon: <Youtube className="w-4 h-4" /> }
              ].map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => showToast({
                    title: `FarmConnect on ${s.name}`,
                    message: 'Follow @FarmConnectAg for daily farm-gate updates and harvest alerts.',
                    variant: 'info'
                  })}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-forest-700 active:scale-95 text-slate-400 hover:text-white flex items-center justify-center transition-all border border-slate-800"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-display">
              Produce Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory?.(cat);
                      onNavigate('marketplace');
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Solutions */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-display">
              Marketplace Features
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button type="button" onClick={() => onNavigate('marketplace')} className="text-slate-400 hover:text-white transition-colors">
                  Browse Produce
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('farmers')} className="text-slate-400 hover:text-white transition-colors">
                  Verified Farm Directory
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('bulk')} className="text-slate-400 hover:text-white transition-colors">
                  Bulk Purchasing & RFQ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('calendar')} className="text-slate-400 hover:text-white transition-colors">
                  Harvest Availability Calendar
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('insights')} className="text-slate-400 hover:text-white transition-colors">
                  FarmConnect Market Insights
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('comparison')} className="text-slate-400 hover:text-white transition-colors">
                  Smart Price Comparison
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('requests')} className="text-slate-400 hover:text-white transition-colors">
                  Produce Wanted Board
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-display">
              Get Market Alerts
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe to weekly farm price trends, seasonal crop forecasts, and bulk discount alerts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your business email..."
                  className="w-full text-xs bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-forest-500"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1.5 bg-forest-600 hover:bg-forest-700 text-white rounded-lg transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 font-semibold animate-fade-in">
                  ✓ Successfully subscribed to weekly market insights!
                </p>
              )}
            </form>

            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-forest-400" /> +234 800 3276 266 (FARMM)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-forest-400" /> trade@farmconnect.org
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-forest-400 mt-0.5 flex-shrink-0" /> Agricultural Trade House, Commercial District, Abuja
              </p>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FarmConnect Technologies Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Platform</button>
            <button type="button" onClick={() => onNavigate('how-it-works')} className="hover:text-white transition-colors">How Escrow Works</button>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Dispute Resolution</button>
            <button
              type="button"
              onClick={() => showToast({
                title: 'FarmConnect Terms & Escrow Policy',
                message: 'All trades are protected by 24-hour physical inspection escrow terms.',
                variant: 'info'
              })}
              className="text-slate-400 hover:text-white transition-colors"
            >
              Privacy & Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

