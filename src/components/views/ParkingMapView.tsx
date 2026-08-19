import React from 'react';
import { ParkingMap } from '../dashboard/ParkingMap';
import { SquareParking, ShieldCheck, Zap, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const ParkingMapView: React.FC = () => {
  const { stats, slots } = useParking();

  const counts = {
    total: slots.length,
    available: slots.filter(s => s.status === 'available').length,
    occupied: slots.filter(s => s.status === 'occupied').length,
    reserved: slots.filter(s => s.status === 'reserved').length,
    maintenance: slots.filter(s => s.status === 'maintenance').length,
  };

  const occupancyPct = Math.round((counts.occupied / counts.total) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Metric Cards (Phase 2 Requirement #8) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800">
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">Total Spaces</span>
          <p className="text-xl lg:text-2xl font-mono font-bold text-white mt-1">{counts.total}</p>
          <span className="text-[10px] text-slate-500 font-mono">100% Street Nodes</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/15">
          <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider block">Available</span>
          <p className="text-xl lg:text-2xl font-mono font-bold text-emerald-400 mt-1">{counts.available}</p>
          <span className="text-[10px] text-emerald-500/80 font-mono">Green State</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-rose-500/30 bg-rose-950/15">
          <span className="text-[10px] text-rose-300 font-semibold uppercase tracking-wider block">Occupied</span>
          <p className="text-xl lg:text-2xl font-mono font-bold text-rose-400 mt-1">{counts.occupied}</p>
          <span className="text-[10px] text-rose-500/80 font-mono">Red State</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-950/15">
          <span className="text-[10px] text-amber-300 font-semibold uppercase tracking-wider block">Reserved</span>
          <p className="text-xl lg:text-2xl font-mono font-bold text-amber-400 mt-1">{counts.reserved}</p>
          <span className="text-[10px] text-amber-500/80 font-mono">Yellow State</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-purple-500/30 bg-purple-950/15">
          <span className="text-[10px] text-purple-300 font-semibold uppercase tracking-wider block">Maintenance</span>
          <p className="text-xl lg:text-2xl font-mono font-bold text-purple-400 mt-1">{counts.maintenance}</p>
          <span className="text-[10px] text-purple-500/80 font-mono">Gray/Blocked</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-cyan-950/15">
          <span className="text-[10px] text-cyan-300 font-semibold uppercase tracking-wider block">Occupancy Rate</span>
          <p className="text-xl lg:text-2xl font-mono font-bold text-cyan-400 mt-1">{occupancyPct}%</p>
          <span className="text-[10px] text-cyan-500/80 font-mono">City Utilization</span>
        </div>
      </div>

      {/* Main Interactive Map */}
      <ParkingMap fullHeight />
    </div>
  );
};
