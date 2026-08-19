import React, { useState } from 'react';
import { 
  Table, 
  Search, 
  Filter, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Car, 
  Zap, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  IndianRupee,
  Receipt
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { ParkingSession } from '../../types';

export const ParkingTable: React.FC = () => {
  const { parkingSessions, addToast, setIsReportModalOpen } = useParking();

  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [zoneFilter, setZoneFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'entryTime' | 'duration' | 'amount'>('entryTime');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Filter logic
  const filteredSessions = parkingSessions.filter((s) => {
    const matchesSearch = 
      s.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
      s.slot.toLowerCase().includes(search.toLowerCase()) ||
      s.vehicleType.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    const matchesZone = zoneFilter === 'ALL' || s.zone === zoneFilter;

    return matchesSearch && matchesStatus && matchesZone;
  });

  // Sort logic
  const sortedSessions = [...filteredSessions].sort((a, b) => {
    if (sortBy === 'amount') {
      return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedSessions.length / itemsPerPage) || 1;
  const paginatedSessions = sortedSessions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSort = (column: 'entryTime' | 'duration' | 'amount') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const handleExportCSV = () => {
    addToast('Report Exported', 'Parking logs CSV exported for urban traffic audit.', 'success');
    setIsReportModalOpen(true);
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-800/90 shadow-xl overflow-hidden flex flex-col">
      {/* Header with Title and Search/Filters */}
      <div className="p-4 lg:p-5 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Receipt className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide uppercase">
              RECENT PARKING SESSIONS & TOLLING
            </h2>
            <p className="text-xs text-slate-400">
              Live ANPR session duration, slot mapping and automated billing logs
            </p>
          </div>
        </div>

        {/* Filter / Search controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter plate / slot..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900/80 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 font-mono w-40 sm:w-48"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-cyan-500/60"
          >
            <option value="ALL">All Statuses</option>
            <option value="PARKED">Active (Parked)</option>
            <option value="COMPLETED">Completed</option>
            <option value="OVERSTAY">Overstay</option>
          </select>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Plate Number</th>
              <th className="py-3 px-4">Vehicle</th>
              <th className="py-3 px-4">Zone & Slot</th>
              <th className="py-3 px-4">Entry</th>
              <th className="py-3 px-4">Exit</th>
              <th className="py-3 px-4">Duration</th>
              <th className="py-3 px-4">Status</th>
              <th 
                onClick={() => toggleSort('amount')}
                className="py-3 px-4 cursor-pointer hover:text-white"
              >
                <div className="flex items-center gap-1">
                  <span>Amount</span>
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {paginatedSessions.map((session) => {
              const isParked = session.status === 'PARKED';
              const isCompleted = session.status === 'COMPLETED';
              const isOverstay = session.status === 'OVERSTAY';

              return (
                <tr
                  key={session.id}
                  className="hover:bg-slate-800/40 transition-colors group"
                >
                  {/* Plate Number */}
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-white tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] group-hover:border-cyan-500/40 transition-colors">
                      {session.plateNumber}
                    </span>
                  </td>

                  {/* Vehicle type */}
                  <td className="py-3 px-4 capitalize text-slate-300 font-medium flex items-center gap-1.5">
                    {session.vehicleType === 'ev' ? (
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    ) : (
                      <Car className="w-3.5 h-3.5 text-slate-400" />
                    )}
                    <span>{session.vehicleType}</span>
                  </td>

                  {/* Zone & Slot */}
                  <td className="py-3 px-4 text-slate-300">
                    <span className="font-mono font-bold text-cyan-300">{session.slot}</span>
                    <span className="text-slate-500 text-[10px] ml-1.5">({session.zone})</span>
                  </td>

                  {/* Entry */}
                  <td className="py-3 px-4 font-mono text-slate-300">
                    {session.entryTime}
                  </td>

                  {/* Exit */}
                  <td className="py-3 px-4 font-mono text-slate-400">
                    {session.exitTime || '—'}
                  </td>

                  {/* Duration */}
                  <td className="py-3 px-4 font-mono text-slate-200 font-medium">
                    {session.duration}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isParked
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : isCompleted
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                      }`}
                    >
                      {session.status}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="py-3 px-4 font-mono font-bold text-white">
                    <div className="flex items-center gap-1.5">
                      <span>₹{session.amount}</span>
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-normal ${
                          session.paymentStatus === 'PAID'
                            ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-500/30'
                            : session.paymentStatus === 'OVERDUE'
                            ? 'text-rose-400 bg-rose-950/60 border border-rose-500/30'
                            : 'text-amber-400 bg-amber-950/60 border border-amber-500/30'
                        }`}
                      >
                        {session.paymentStatus}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}

            {paginatedSessions.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-500">
                  No parking sessions match the query "{search}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/70 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-slate-400 font-mono">
          Showing {paginatedSessions.length} of {filteredSessions.length} total sessions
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
  );
};
