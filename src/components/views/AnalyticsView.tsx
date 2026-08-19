import React, { useState } from 'react';
import { AnalyticsSection } from '../dashboard/AnalyticsSection';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar, 
  Download, 
  Sparkles, 
  MapPin, 
  Car, 
  ShieldAlert, 
  IndianRupee,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const AnalyticsView: React.FC = () => {
  const { analytics, setIsReportModalOpen } = useParking();
  const [selectedZone, setSelectedZone] = useState<string>('All');

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              URBAN MOBILITY & PREDICTIVE LOAD INTELLIGENCE
            </h2>
            <p className="text-xs text-slate-400">
              Multi-zone space turnover rate, hourly traffic flow, and dynamic revenue forecasts
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsReportModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20 active:scale-95 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics Digest</span>
        </button>
      </div>

      {/* Main Core Analytics Charts */}
      <AnalyticsSection />

      {/* Zone-by-Zone Comparative Performance Grid (Phase 2 Requirement #15) */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Zone Comparative Performance Matrix (Zone A, B, C, D)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Aggregated Today</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {analytics.zoneComparison.map((z, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-3 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{z.zone}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">Turnaround: {z.avgDwellMin} mins</span>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                  {z.occupancyPct}% Occ
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    z.occupancyPct > 80 ? 'bg-amber-400' : 'bg-cyan-400'
                  }`}
                  style={{ width: `${z.occupancyPct}%` }}
                />
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-[11px] font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 block">Traffic</span>
                  <span className="text-slate-200 font-bold">{z.hourlyTraffic}/hr</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Revenue</span>
                  <span className="text-emerald-400 font-bold">₹{z.revenueToday}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Violations</span>
                  <span className="text-rose-400 font-bold">{z.violationCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
