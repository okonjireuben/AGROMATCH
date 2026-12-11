import React, { useState } from 'react';
import { 
  X, 
  User, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  Tractor, 
  UtensilsCrossed, 
  Store, 
  Building2, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { UserRole } from '../types';
import { useApp } from '../context/AppContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'register';
  defaultRole?: UserRole;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultMode = 'login',
  defaultRole = 'farmer'
}) => {
  const { registerUser, switchUser, allUsers } = useApp();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(defaultMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>(defaultRole);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [bio, setBio] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  if (!isOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser({
      name,
      email,
      phone,
      location,
      companyName,
      role: selectedRole,
      bio
    });
    onClose();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Find matching user by email or pick first of selected role
    const matching = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) 
      || allUsers.find(u => u.role === selectedRole) 
      || allUsers[0];

    switchUser(matching);
    onClose();
  };

  const roleOptions: { role: UserRole; label: string; desc: string; icon: React.ReactNode }[] = [
    { role: 'farmer', label: 'Farmer / Producer', desc: 'Sell harvests directly to wholesale buyers', icon: <Tractor className="w-4 h-4 text-forest-600" /> },
    { role: 'restaurant', label: 'Restaurant / Chef', desc: 'Procure farm-fresh ingredients on schedule', icon: <UtensilsCrossed className="w-4 h-4 text-amber-600" /> },
    { role: 'supermarket', label: 'Supermarket / Retailer', desc: 'Secure reliable bulk weekly produce contracts', icon: <Store className="w-4 h-4 text-blue-600" /> },
    { role: 'wholesaler', label: 'Wholesaler / Aggregator', desc: 'Buy truckloads & metric tons at farm-gate rates', icon: <Building2 className="w-4 h-4 text-purple-600" /> },
    { role: 'buyer', label: 'Household Buyer', desc: 'Fresh farm produce delivered directly home', icon: <User className="w-4 h-4 text-emerald-600" /> },
    { role: 'admin', label: 'Platform Admin', desc: 'Manage verifications, disputes, and analytics', icon: <ShieldCheck className="w-4 h-4 text-red-600" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden animate-slide-up border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              {mode === 'login' ? 'Welcome Back to FarmConnect' : mode === 'register' ? 'Create Your FarmConnect Account' : 'Reset Your Password'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {mode === 'login' 
                ? 'Sign in to access your direct agricultural marketplace portal' 
                : mode === 'register' 
                ? 'Join thousands of farmers, restaurants, and wholesale traders' 
                : 'Enter your email to receive recovery instructions'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demo Fast Account Switcher Pill */}
        <div className="bg-forest-50/80 px-6 py-3 border-b border-forest-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-forest-900 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-forest-600" /> Instant Demo Role Switcher:
            </span>
            <span className="text-[10px] text-forest-600 font-medium">Click to test as:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {allUsers.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  switchUser(u);
                  onClose();
                }}
                className="text-[11px] px-2.5 py-1 bg-white hover:bg-forest-100 text-slate-800 font-semibold rounded-lg border border-forest-200/80 shadow-xs transition-colors flex items-center gap-1.5"
              >
                <img src={u.avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover" />
                <span>{u.name.split(' ')[0]} ({u.role})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Your Account Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {roleOptions.map(r => (
                    <button
                      key={r.role}
                      type="button"
                      onClick={() => setSelectedRole(r.role)}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center gap-2 ${
                        selectedRole === r.role 
                          ? 'bg-forest-50 border-forest-600 text-forest-900 font-bold ring-1 ring-forest-500' 
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {r.icon}
                      <span className="truncate">{r.label.split(' / ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g., joshua@highlandfarms.com"
                    className="w-full text-xs font-medium pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-700">Password</label>
                  <button 
                    type="button" 
                    onClick={() => setMode('forgot')}
                    className="text-[11px] text-forest-700 font-semibold hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-xs font-medium pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2"
              >
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <span className="text-xs text-slate-500">Don't have an account yet? </span>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-xs font-bold text-forest-700 hover:underline"
                >
                  Create one now
                </button>
              </div>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">I am registering as:</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {roleOptions.map(r => (
                    <button
                      key={r.role}
                      type="button"
                      onClick={() => setSelectedRole(r.role)}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center gap-2 ${
                        selectedRole === r.role 
                          ? 'bg-forest-50 border-forest-600 text-forest-900 font-bold ring-1 ring-forest-500' 
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {r.icon}
                      <span className="truncate">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amina Bello"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amina@agric.com"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 803 000 0000"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Location / State</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Kaduna or Victoria Island, Lagos"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {selectedRole === 'farmer' ? 'Farm Name / Cooperative' : 'Company / Business Name'}
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder={selectedRole === 'farmer' ? 'e.g. GreenValley Women Cooperative' : 'e.g. The Grand Bistro & Grill'}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Create Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                  required
                />
              </div>

              {selectedRole === 'farmer' && (
                <div className="p-3 bg-forest-50 rounded-xl border border-forest-200 text-[11px] text-forest-800 space-y-1">
                  <div className="flex items-center gap-1 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-forest-600" />
                    <span>Farmer Verification Process:</span>
                  </div>
                  <p>Upon registration, you can upload farm pictures and CAC/land documents in your dashboard to obtain the Verified Farmer trust badge.</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2"
              >
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <span className="text-xs text-slate-500">Already registered? </span>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-xs font-bold text-forest-700 hover:underline"
                >
                  Sign in
                </button>
              </div>
            </form>
          )}

          {mode === 'forgot' && (
            <div className="space-y-4">
              {resetSuccess ? (
                <div className="p-4 bg-forest-50 border border-forest-200 rounded-2xl text-center space-y-2">
                  <ShieldCheck className="w-8 h-8 text-forest-600 mx-auto" />
                  <h4 className="text-sm font-bold text-forest-900">Reset Link Sent</h4>
                  <p className="text-xs text-forest-700">
                    If an account matches your email address, you will receive password reset instructions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setResetSuccess(false);
                      setMode('login');
                    }}
                    className="mt-2 px-4 py-2 bg-forest-700 text-white font-bold text-xs rounded-xl"
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setResetSuccess(true);
                  }}
                  className="space-y-4"
                >
                  <p className="text-xs text-slate-600">
                    Enter the email associated with your FarmConnect account and we will send a password reset link.
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl"
                  >
                    Send Password Reset Email
                  </button>
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800"
                    >
                      Return to Sign In
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

