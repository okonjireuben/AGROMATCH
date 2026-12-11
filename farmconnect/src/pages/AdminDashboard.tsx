import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  BarChart2, 
  Layers, 
  Search,
  Eye,
  Trash2,
  Lock,
  Unlock,
  Check,
  Building2,
  Tractor
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserProfile, Product, Order } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    allUsers, 
    products, 
    orders, 
    approveFarmerVerification, 
    rejectFarmerVerification, 
    deleteProduct,
    deleteUser 
  } = useApp();

  const [adminTab, setAdminTab] = useState<'verifications' | 'users' | 'products' | 'orders' | 'disputes'>('verifications');
  const [userSearch, setUserSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');

  // Pending farmer verifications
  const pendingFarmers = allUsers.filter(u => u.role === 'farmer' && (u.verificationStatus === 'pending' || !u.verified));

  // Platform KPIs
  const totalGMV = orders.reduce((sum, o) => sum + o.total, 0);
  const totalFarmers = allUsers.filter(u => u.role === 'farmer').length;
  const totalBuyers = allUsers.filter(u => u.role !== 'farmer' && u.role !== 'admin').length;
  const escrowLockedFunds = orders
    .filter(o => o.paymentStatus === 'escrow_held' && o.status !== 'Delivered')
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Admin Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950 text-red-400 border border-red-800 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Master Platform Administration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-white">
            FarmConnect Control Center
          </h1>
          <p className="text-xs text-slate-400">
            Audit farmer authentications, oversee transactions, moderate listings, and resolve trade disputes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1.5 rounded-xl">
            System Status: 100% Operational
          </span>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Gross Traded (GMV)</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 font-display">₦{totalGMV.toLocaleString()}</p>
          <p className="text-[11px] text-emerald-600 font-semibold">+18.4% month-on-month</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Pending Farm Verifications</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-amber-600 font-display">{pendingFarmers.length}</p>
          <p className="text-[11px] text-slate-500">Awaiting document audit</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Registered Producers & Buyers</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 font-display">{allUsers.length}</p>
          <p className="text-[11px] text-slate-500">{totalFarmers} Farmers • {totalBuyers} Commercial Buyers</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Escrow Vault Reserve</span>
            <ShieldCheck className="w-4 h-4 text-forest-700" />
          </div>
          <p className="text-2xl font-black text-forest-900 font-display">
            ₦{escrowLockedFunds.toLocaleString()}
          </p>
          <p className="text-[11px] text-forest-700 font-semibold">Protected Buyer Balances</p>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-slate-200 gap-3 sm:gap-6 overflow-x-auto">
        <button
          type="button"
          onClick={() => setAdminTab('verifications')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
            adminTab === 'verifications' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Verification Queue ({pendingFarmers.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('users')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
            adminTab === 'users' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>User Management ({allUsers.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('products')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
            adminTab === 'products' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Listing Moderation ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('orders')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
            adminTab === 'orders' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Transactions & Escrow ({orders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('disputes')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
            adminTab === 'disputes' ? 'border-forest-700 text-forest-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>Disputes & Quality Audits (0)</span>
        </button>
      </div>

      {/* TAB 1: FARMER VERIFICATION QUEUE */}
      {adminTab === 'verifications' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Farmer Verification Applications</h3>
              <p className="text-xs text-slate-500">Review land titles, cooperative documents, and inspect farm photos</p>
            </div>
          </div>

          {pendingFarmers.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h4 className="font-bold text-slate-800 text-sm">All verification applications reviewed</h4>
              <p className="text-xs text-slate-500">No pending farmer audit requests currently in the queue.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingFarmers.map((f) => (
                <div key={f.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img src={f.avatar} alt="" className="w-12 h-12 rounded-2xl object-cover" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{f.name}</h4>
                        <p className="text-xs text-forest-700 font-semibold">{f.farmDetails?.farmName}</p>
                        <p className="text-[11px] text-slate-400">{f.location} • {f.farmDetails?.acreage}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                      Audit Pending
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl leading-relaxed">
                    "{f.bio}"
                  </p>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Submitted Document:</span>
                      <strong className="text-slate-800 font-mono text-[11px]">
                        {f.farmDetails?.verificationDocName || 'coop_registration_cac.pdf'}
                      </strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Primary Crops:</span>
                      <span className="font-semibold text-slate-800">{f.farmDetails?.primaryCrops.join(', ')}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => approveFarmerVerification(f.id)}
                      className="flex-1 py-2.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve & Grant Verified Badge</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => rejectFarmerVerification(f.id, 'Incomplete cooperative registration documents')}
                      className="px-4 py-2.5 bg-red-100 hover:bg-red-200 text-red-700 font-semibold text-xs rounded-xl transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: USER MANAGEMENT */}
      {adminTab === 'users' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 font-display">Registered Platform Accounts</h3>
            <div className="w-64 relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search by name, role, email..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                <tr>
                  <th className="py-3 px-4">User / Producer</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allUsers
                  .filter(u => !userSearch || u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.role.toLowerCase().includes(userSearch.toLowerCase()))
                  .map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img src={u.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-slate-900">{u.name}</p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="capitalize font-semibold text-slate-700">{u.role}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{u.location}</td>
                      <td className="py-3 px-4">
                        {u.verified ? (
                          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                            Verified
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                            Standard
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Suspend user ${u.name}?`)) {
                              deleteUser(u.id);
                            }
                          }}
                          className="text-xs text-red-500 hover:text-red-700 font-semibold"
                        >
                          Suspend
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCT MODERATION */}
      {adminTab === 'products' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 font-display">Active Produce Listings</h3>
            <span className="text-xs text-slate-500">{products.length} live listings</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex gap-3 items-center justify-between">
                <img src={p.images[0]} alt="" className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{p.title}</h4>
                  <p className="text-[11px] text-slate-500">Farmer: {p.farmerName}</p>
                  <p className="text-xs font-black text-forest-900">₦{p.price} / {p.unit}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(`Remove listing ${p.title}?`)) {
                      deleteProduct(p.id);
                    }
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"
                  title="Remove Listing"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ORDERS & ESCROW OVERVIEW */}
      {adminTab === 'orders' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 font-display">Platform Escrow Transactions</h3>
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Buyer</th>
                  <th className="py-3 px-4">Farmer</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Escrow Status</th>
                  <th className="py-3 px-4">Fulfillment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 font-bold text-slate-900">{o.orderNumber}</td>
                    <td className="py-3 px-4 text-slate-700">{o.buyerName}</td>
                    <td className="py-3 px-4 text-slate-700">{o.farmerName}</td>
                    <td className="py-3 px-4 font-black text-forest-900">₦{o.total.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-600">{o.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: DISPUTES */}
      {adminTab === 'disputes' && (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h3 className="font-bold text-slate-900 text-base">Zero Active Trade Disputes</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            100% of shipments have passed buyer physical inspection without chargebacks or quality rejections.
          </p>
        </div>
      )}
    </div>
  );
};
