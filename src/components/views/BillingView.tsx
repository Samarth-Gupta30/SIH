import React, { useState } from 'react';
import { 
  IndianRupee, 
  CreditCard, 
  TrendingUp, 
  Receipt, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Sliders,
  Search,
  Download,
  AlertCircle,
  XCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { TransactionRecord } from '../../types';

export const BillingView: React.FC = () => {
  const { stats, transactions, addToast, setIsReportModalOpen } = useParking();

  const [baseTariff, setBaseTariff] = useState<number>(40);
  const [peakMultiplier, setPeakMultiplier] = useState<number>(1.5);
  const [evChargingRate, setEvChargingRate] = useState<number>(75);
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [methodFilter, setMethodFilter] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const handleSaveTariff = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Tariff Configuration Saved', `Base rate updated to ₹${baseTariff}/hr with ${peakMultiplier}x surge multiplier.`, 'success');
  };

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = 
      t.txnId.toLowerCase().includes(search.toLowerCase()) ||
      t.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
      t.slot.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || t.paymentStatus === statusFilter;
    const matchesMethod = methodFilter === 'ALL' || t.paymentMethod === methodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage) || 1;
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 4 KPI Cards (Section 14) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold uppercase text-slate-400">Today's Revenue</span>
          <p className="text-2xl font-mono font-bold text-emerald-400 mt-1">₹{stats.todayRevenue.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-500/80 font-mono mt-1 block">+24.2% vs target</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-amber-500/30 bg-amber-950/15">
          <span className="text-xs font-semibold uppercase text-amber-300">Pending Payments</span>
          <p className="text-2xl font-mono font-bold text-amber-400 mt-1">₹450</p>
          <span className="text-[10px] text-amber-500/80 font-mono mt-1 block">Active parked sessions</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-cyan-500/30 bg-cyan-950/15">
          <span className="text-xs font-semibold uppercase text-cyan-300">Completed Payments</span>
          <p className="text-2xl font-mono font-bold text-cyan-400 mt-1">₹24,400</p>
          <span className="text-[10px] text-cyan-500/80 font-mono mt-1 block">FASTag & UPI Auto-debits</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold uppercase text-slate-400">Average Parking Fee</span>
          <p className="text-2xl font-mono font-bold text-white mt-1">₹124.50</p>
          <span className="text-[10px] text-slate-500 font-mono mt-1 block">Avg dwell 1h 42m</span>
        </div>
      </div>

      {/* Transaction Table Panel (Section 14) */}
      <div className="glass-panel rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
        {/* Table Controls */}
        <div className="p-4 lg:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                AUTOMATED FASTAG & TOLLING TRANSACTIONS
              </h2>
              <p className="text-xs text-slate-400">
                Live payment ledger, NPCI FASTag settlements and municipal transit passes
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Txn ID / plate..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 font-mono w-48"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="ALL">All Statuses</option>
              <option value="PAID">PAID</option>
              <option value="PENDING">PENDING</option>
              <option value="FAILED">FAILED</option>
            </select>

            {/* Method Filter */}
            <select
              value={methodFilter}
              onChange={(e) => {
                setMethodFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="ALL">All Payment Rails</option>
              <option value="FASTag">FASTag</option>
              <option value="UPI">UPI</option>
              <option value="Transit Pass">Transit Pass</option>
            </select>

            <button
              onClick={() => setIsReportModalOpen(true)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Export Financial Ledger"
            >
              <Download className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Vehicle Plate</th>
                <th className="py-3 px-4">Zone & Slot</th>
                <th className="py-3 px-4">Entry</th>
                <th className="py-3 px-4">Exit</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {paginatedTransactions.map((t) => {
                const isPaid = t.paymentStatus === 'PAID';
                const isPending = t.paymentStatus === 'PENDING';
                const isFailed = t.paymentStatus === 'FAILED';

                return (
                  <tr
                    key={t.id}
                    className="hover:bg-slate-800/40 transition-colors group"
                  >
                    {/* Txn ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-300">
                      {t.txnId}
                    </td>

                    {/* Plate */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-white tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] group-hover:border-emerald-500/50 transition-colors">
                        {t.vehiclePlate}
                      </span>
                    </td>

                    {/* Slot */}
                    <td className="py-3.5 px-4 text-slate-300">
                      <span className="font-mono font-bold text-cyan-300">{t.slot}</span>
                      <span className="text-slate-500 text-[10px] ml-1.5">({t.zone})</span>
                    </td>

                    {/* Entry */}
                    <td className="py-3.5 px-4 font-mono text-slate-300">{t.entryTime}</td>

                    {/* Exit */}
                    <td className="py-3.5 px-4 font-mono text-slate-400">{t.exitTime || '—'}</td>

                    {/* Duration */}
                    <td className="py-3.5 px-4 font-mono text-slate-200">{t.duration}</td>

                    {/* Method */}
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 text-[11px] font-medium">
                        {t.paymentMethod}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 font-mono font-bold text-white text-sm">
                      ₹{t.totalAmount}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isPaid
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : isPending
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        {t.paymentStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-400 font-mono">
            Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-slate-300 font-mono font-medium px-2">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Dynamic Pricing Config & Payment Gateway Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel p-5 rounded-2xl border border-slate-800 shadow-xl">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wide">
                DYNAMIC CONGESTION PRICING RULES ENGINE
              </h3>
              <p className="text-xs text-slate-400">
                Automated demand-responsive parking fees calculated via AI occupancy telemetry
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveTariff} className="mt-5 space-y-4 text-xs">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-semibold text-slate-300">Base Standard Hourly Rate (₹)</label>
                <span className="font-mono text-cyan-400 font-bold">₹{baseTariff}/hr</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={baseTariff}
                onChange={(e) => setBaseTariff(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-semibold text-slate-300">Peak Surge Multiplier (&gt;80% Occupancy)</label>
                <span className="font-mono text-amber-400 font-bold">{peakMultiplier}x</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="2.5"
                step="0.1"
                value={peakMultiplier}
                onChange={(e) => setPeakMultiplier(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-semibold text-slate-300">EV High-Speed Charging Tariff (₹/hr)</label>
                <span className="font-mono text-emerald-400 font-bold">₹{evChargingRate}/hr</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                step="5"
                value={evChargingRate}
                onChange={(e) => setEvChargingRate(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
              >
                Apply Tariff Updates
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5 glass-panel p-5 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
            <CreditCard className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wide">
              Integrated Payment Gateways
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">NPCI FASTag Gateway</span>
                <p className="text-[11px] text-slate-400">RFID Auto-debit at Ingress/Egress</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono text-[10px] border border-emerald-500/40">
                ACTIVE (0.4s)
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">Unified Payments Interface (UPI)</span>
                <p className="text-[11px] text-slate-400">Dynamic QR & App Pre-Authorization</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono text-[10px] border border-emerald-500/40">
                ONLINE
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">Smart City Urban Transit Wallet</span>
                <p className="text-[11px] text-slate-400">Municipal Resident Mobility Passes</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono text-[10px] border border-emerald-500/40">
                SYNCED
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
