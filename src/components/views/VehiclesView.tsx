import React, { useState } from 'react';
import { 
  Car, 
  Search, 
  Filter, 
  ShieldAlert, 
  Clock, 
  Download, 
  Zap, 
  MapPin, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { VehicleRecord } from '../../types';

export const VehiclesView: React.FC = () => {
  const { vehicles, setSelectedVehicle, setIsReportModalOpen } = useParking();

  const [search, setSearch] = useState<string>('');
  const [filterTab, setFilterTab] = useState<'ALL' | 'PARKED' | 'COMPLETED' | 'FLAGGED'>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Search & Filter
  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch = 
      v.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
      v.makeModel.toLowerCase().includes(search.toLowerCase()) ||
      (v.currentSlot && v.currentSlot.toLowerCase().includes(search.toLowerCase())) ||
      v.vehicleType.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filterTab === 'ALL' || v.status === filterTab;

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage) || 1;
  const paginatedVehicles = filteredVehicles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner & Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Registered Vehicles</span>
          <p className="text-2xl font-mono font-bold text-white mt-1">{vehicles.length} Records</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-cyan-950/15">
          <span className="text-xs font-semibold text-cyan-300 uppercase">Currently Parked</span>
          <p className="text-2xl font-mono font-bold text-cyan-400 mt-1">
            {vehicles.filter(v => v.status === 'PARKED').length} Active
          </p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/15">
          <span className="text-xs font-semibold text-emerald-300 uppercase">Exited Today</span>
          <p className="text-2xl font-mono font-bold text-emerald-400 mt-1">
            {vehicles.filter(v => v.status === 'COMPLETED').length} Departed
          </p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-rose-500/30 bg-rose-950/15">
          <span className="text-xs font-semibold text-rose-300 uppercase">Flagged for Infractions</span>
          <p className="text-2xl font-mono font-bold text-rose-400 mt-1">
            {vehicles.filter(v => v.status === 'FLAGGED' || v.violationHistory.length > 0).length} Flagged
          </p>
        </div>
      </div>

      {/* Main Vehicle Management Panel */}
      <div className="glass-panel rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
        {/* Search & Filter Header */}
        <div className="p-4 lg:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                ANPR VEHICLE DIRECTORY & SESSIONS
              </h2>
              <p className="text-xs text-slate-400">
                Search license plate numbers, dwell duration history, and compliance flags
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search plate (e.g. UP32AB1234) or slot..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 font-mono w-56 sm:w-64"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              {(['ALL', 'PARKED', 'COMPLETED', 'FLAGGED'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setFilterTab(tab);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase transition-all ${
                    filterTab === tab
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsReportModalOpen(true)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Export Registry"
            >
              <Download className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        </div>

        {/* Vehicle Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Plate Number</th>
                <th className="py-3 px-4">Vehicle Model & Type</th>
                <th className="py-3 px-4">Parking Slot</th>
                <th className="py-3 px-4">Entry</th>
                <th className="py-3 px-4">Exit</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {paginatedVehicles.map((veh) => {
                return (
                  <tr
                    key={veh.id}
                    onClick={() => setSelectedVehicle(veh)}
                    className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                  >
                    {/* Plate */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-white tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] group-hover:border-cyan-500/50 transition-colors">
                        {veh.plateNumber}
                      </span>
                    </td>

                    {/* Model */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {veh.vehicleType === 'ev' ? (
                          <Zap className="w-3.5 h-3.5 text-cyan-400" />
                        ) : (
                          <Car className="w-3.5 h-3.5 text-slate-400" />
                        )}
                        <div>
                          <span className="text-slate-200 font-medium block">{veh.makeModel}</span>
                          <span className="text-[10px] text-slate-400 capitalize">{veh.vehicleType}</span>
                        </div>
                      </div>
                    </td>

                    {/* Slot */}
                    <td className="py-3.5 px-4">
                      {veh.currentSlot ? (
                        <span className="font-mono font-bold text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
                          {veh.currentSlot}
                        </span>
                      ) : (
                        <span className="text-slate-500 font-mono">— Departed —</span>
                      )}
                    </td>

                    {/* Entry */}
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {veh.entryTime}
                    </td>

                    {/* Exit */}
                    <td className="py-3.5 px-4 font-mono text-slate-400">
                      {veh.exitTime || '—'}
                    </td>

                    {/* Duration */}
                    <td className="py-3.5 px-4 font-mono text-emerald-400 font-bold">
                      {veh.duration}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          veh.status === 'PARKED'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : veh.status === 'COMPLETED'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : veh.status === 'FLAGGED'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        }`}
                      >
                        {veh.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedVehicle(veh);
                        }}
                        className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-500/40"
                      >
                        Inspect Dossier &rarr;
                      </button>
                    </td>
                  </tr>
                );
              })}

              {paginatedVehicles.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500 text-xs">
                    No vehicles found matching query "{search}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-400 font-mono">
            Showing {paginatedVehicles.length} of {filteredVehicles.length} vehicles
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
