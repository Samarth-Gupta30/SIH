import React, { useState } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Clock, 
  Camera, 
  Search, 
  Filter, 
  FileText, 
  Download,
  AlertTriangle,
  FileCheck2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { Violation } from '../../types';

export const ViolationsView: React.FC = () => {
  const { violations, setEvidenceModalViolation, verifyViolation, dismissViolation, setIsReportModalOpen } = useParking();

  const [search, setSearch] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const newViolations = violations.filter(v => v.status === 'Needs Verification');
  const verifiedViolations = violations.filter(v => v.status === 'Verified');
  const dismissedViolations = violations.filter(v => v.status === 'Dismissed');

  const filteredViolations = violations.filter((v) => {
    const matchesSearch = 
      v.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
      v.code.toLowerCase().includes(search.toLowerCase()) ||
      v.type.toLowerCase().includes(search.toLowerCase()) ||
      v.location.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = filterStatus === 'ALL' || v.status === filterStatus;
    const matchesType = filterType === 'ALL' || v.type === filterType;

    return matchesSearch && matchesStatus && matchesType;
  });

  const totalPages = Math.ceil(filteredViolations.length / itemsPerPage) || 1;
  const paginatedViolations = filteredViolations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top 4 Summary KPI Cards (Section 11) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase">Total Flagged Today</span>
              <p className="text-2xl font-mono font-bold text-white mt-1">{violations.length}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-800">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <span className="text-[11px] text-slate-500 font-mono mt-2 block">CCTV & ANPR Infractions</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-amber-500/40 bg-amber-950/20 shadow-lg shadow-amber-500/5">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-amber-300 uppercase">Under Review (Pending)</span>
              <p className="text-2xl font-mono font-bold text-amber-400 mt-1">{newViolations.length}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <span className="text-[11px] text-amber-400/90 font-mono mt-2 block">Requires Operator Review</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-emerald-500/40 bg-emerald-950/20 shadow-lg shadow-emerald-500/5">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-emerald-300 uppercase">Verified Challans</span>
              <p className="text-2xl font-mono font-bold text-emerald-400 mt-1">{verifiedViolations.length}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <span className="text-[11px] text-emerald-400/90 font-mono mt-2 block">Escalated to Enforcement</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase">Dismissed / Override</span>
              <p className="text-2xl font-mono font-bold text-slate-400 mt-1">{dismissedViolations.length}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 text-slate-400 border border-slate-800">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <span className="text-[11px] text-slate-500 font-mono mt-2 block">Operator Overrides</span>
        </div>
      </div>

      {/* Main Violation Audit Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
        {/* Controls Bar */}
        <div className="p-4 lg:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                AI VIOLATION AUDIT WORKSPACE
              </h2>
              <p className="text-xs text-slate-400">
                Automated computer-vision detection queue awaiting operator sign-off
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by plate, code..."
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
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="ALL">All Statuses</option>
              <option value="Needs Verification">Needs Verification</option>
              <option value="Verified">Verified</option>
              <option value="Dismissed">Dismissed</option>
            </select>

            {/* Type Filter */}
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="ALL">All Infraction Types</option>
              <option value="No Parking">No Parking</option>
              <option value="Double Parking">Double Parking</option>
              <option value="Overstay">Overstay</option>
              <option value="EV Stall Abuse">EV Stall Abuse</option>
              <option value="Blocked Emergency Lane">Blocked Emergency Lane</option>
            </select>

            <button
              onClick={() => setIsReportModalOpen(true)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Export Violations Report"
            >
              <Download className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        </div>

        {/* Violations Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Violation ID</th>
                <th className="py-3 px-4">Vehicle Plate</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Camera & Location</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">AI Confidence</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Review Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {paginatedViolations.map((v) => {
                const isPending = v.status === 'Needs Verification';
                const isVerified = v.status === 'Verified';

                return (
                  <tr
                    key={v.id}
                    className="hover:bg-slate-800/40 transition-colors group"
                  >
                    {/* ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-200">
                      {v.code}
                    </td>

                    {/* Plate */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-white tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] group-hover:border-cyan-500/50 transition-colors">
                        {v.vehiclePlate}
                      </span>
                    </td>

                    {/* Type */}
                    <td className="py-3.5 px-4 font-semibold text-rose-400">
                      {v.type}
                    </td>

                    {/* Camera */}
                    <td className="py-3.5 px-4 text-slate-300">
                      <span className="font-mono text-cyan-300 font-bold">Cam {v.camera}</span>
                      <span className="text-slate-500 text-[10px] block truncate max-w-[180px]">{v.location}</span>
                    </td>

                    {/* Time */}
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {v.time}
                    </td>

                    {/* Confidence */}
                    <td className="py-3.5 px-4 font-mono text-cyan-400 font-bold">
                      {Math.round(v.confidence * 100)}%
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isPending
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                            : isVerified
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>

                    {/* Action Button: Review (Section 12) */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setEvidenceModalViolation(v)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-sm flex items-center gap-1.5 ml-auto ${
                          isPending
                            ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 active:scale-95'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Review</span>
                      </button>
                    </td>
                  </tr>
                );
              })}

              {paginatedViolations.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500 text-xs">
                    No violations found matching query filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-400 font-mono">
            Showing {paginatedViolations.length} of {filteredViolations.length} records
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
    </div>
  );
};
