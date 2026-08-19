import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar, 
  ArrowUpRight, 
  Clock, 
  DollarSign, 
  Car, 
  ShieldAlert, 
  Layers 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const AnalyticsSection: React.FC = () => {
  const { analytics, stats, setActiveView } = useParking();
  const [activeChartTab, setActiveChartTab] = useState<'occupancy' | 'revenue' | 'traffic' | 'violations'>('occupancy');

  // Chart 1: Hourly Occupancy Area Curve (Max 200 capacity)
  const maxCapacity = 200;
  const maxRevenue = Math.max(...analytics.dailyRevenue.map(d => d.amount));
  const maxTraffic = Math.max(...analytics.vehicleTraffic.map(t => Math.max(t.entries, t.exits)));
  const totalViolations = analytics.violationsByType.reduce((acc, v) => acc + v.count, 0);

  return (
    <div className="glass-panel rounded-2xl border border-slate-800/90 shadow-xl flex flex-col">
      {/* Header */}
      <div className="p-4 lg:p-5 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                SMART MOBILITY ANALYTICS
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 rounded">
                CITY METRICS
              </span>
            </div>
            <p className="text-xs text-slate-400">Aggregated urban parking performance & revenue trends</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveChartTab('occupancy')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              activeChartTab === 'occupancy'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Occupancy
          </button>
          <button
            onClick={() => setActiveChartTab('revenue')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              activeChartTab === 'revenue'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Revenue
          </button>
          <button
            onClick={() => setActiveChartTab('traffic')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              activeChartTab === 'traffic'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Traffic Flow
          </button>
          <button
            onClick={() => setActiveChartTab('violations')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              activeChartTab === 'violations'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Violations
          </button>
        </div>
      </div>

      {/* Main Chart Canvas Area */}
      <div className="p-5 flex-1 min-h-[300px] flex flex-col justify-between">
        {/* Occupancy Tab */}
        {activeChartTab === 'occupancy' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-4">
                <span className="text-slate-400">Peak Occupancy: <strong className="text-white font-mono">191 Slots (95.5%) @ 16:00</strong></span>
                <span className="text-slate-400">Current Occupancy: <strong className="text-cyan-400 font-mono">{stats.currentlyParked} Slots ({stats.occupancyRate}%)</strong></span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded bg-cyan-400 inline-block" /> Occupancy (Vehicles)
                <span className="w-2.5 h-2.5 rounded bg-slate-700 inline-block ml-2" /> Total Capacity (200)
              </div>
            </div>

            {/* Visual Bar/Curve Graph */}
            <div className="h-52 flex items-end justify-between gap-2 pt-4 px-2">
              {analytics.hourlyOccupancy.map((item, idx) => {
                const heightPercent = (item.occupied / maxCapacity) * 100;
                const isPeak = item.occupied > 180;

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                    {/* Tooltip on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 text-[10px] font-mono text-cyan-300 px-2 py-1 rounded shadow-lg -translate-y-1 pointer-events-none whitespace-nowrap z-10">
                      {item.occupied} / {item.capacity} ({Math.round(heightPercent)}%)
                    </div>

                    <div className="w-full max-w-[38px] bg-slate-800/80 rounded-t-lg relative h-full flex items-end overflow-hidden">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          isPeak
                            ? 'bg-gradient-to-t from-rose-600 to-amber-400'
                            : 'bg-gradient-to-t from-cyan-600 to-cyan-400 group-hover:from-cyan-500 group-hover:to-cyan-300'
                        }`}
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>

                    <span className="text-[11px] font-mono text-slate-400 group-hover:text-cyan-300">
                      {item.hour}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Revenue Tab */}
        {activeChartTab === 'revenue' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">
                Weekly Revenue: <strong className="text-emerald-400 font-mono">₹1,88,850</strong> &bull; Avg Daily: <strong className="text-white font-mono">₹26,978</strong>
              </span>
              <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded bg-emerald-400 inline-block" /> Realized Revenue (₹)
                <span className="w-2.5 h-2.5 rounded bg-slate-700 inline-block" /> City Target (₹20,000)
              </div>
            </div>

            <div className="h-52 flex items-end justify-between gap-3 pt-4 px-2">
              {analytics.dailyRevenue.map((item, idx) => {
                const heightPercent = (item.amount / maxRevenue) * 100;
                const isTargetExceeded = item.amount >= item.target;

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 text-[10px] font-mono text-emerald-400 px-2 py-1 rounded shadow-lg -translate-y-1 pointer-events-none whitespace-nowrap z-10">
                      ₹{item.amount.toLocaleString()} (+{Math.round(((item.amount - item.target) / item.target) * 100)}%)
                    </div>

                    <div className="w-full max-w-[42px] bg-slate-800/80 rounded-t-lg relative h-full flex items-end overflow-hidden">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-500 group-hover:from-emerald-500 group-hover:to-emerald-300"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>

                    <span className="text-[11px] font-mono text-slate-400 group-hover:text-emerald-300">
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Traffic Flow Tab */}
        {activeChartTab === 'traffic' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">
                Peak Ingress: <strong className="text-cyan-400 font-mono">84 Vehicles/hr @ 09:00</strong> &bull; Peak Egress: <strong className="text-amber-400 font-mono">89 Vehicles/hr @ 19:00</strong>
              </span>
              <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded bg-cyan-400 inline-block" /> Ingress / Entries
                <span className="w-2.5 h-2.5 rounded bg-amber-400 inline-block" /> Egress / Exits
              </div>
            </div>

            <div className="h-52 flex items-end justify-between gap-3 pt-4 px-2">
              {analytics.vehicleTraffic.map((item, idx) => {
                const entryPercent = (item.entries / maxTraffic) * 100;
                const exitPercent = (item.exits / maxTraffic) * 100;

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 text-[10px] font-mono text-slate-200 px-2 py-1 rounded shadow-lg -translate-y-1 pointer-events-none whitespace-nowrap z-10">
                      In: {item.entries} | Out: {item.exits}
                    </div>

                    <div className="w-full flex items-end justify-center gap-1.5 h-full">
                      <div className="w-1/2 max-w-[18px] bg-slate-800/80 rounded-t-md h-full flex items-end">
                        <div
                          className="w-full bg-cyan-400 rounded-t-md transition-all duration-500"
                          style={{ height: `${entryPercent}%` }}
                        />
                      </div>
                      <div className="w-1/2 max-w-[18px] bg-slate-800/80 rounded-t-md h-full flex items-end">
                        <div
                          className="w-full bg-amber-400 rounded-t-md transition-all duration-500"
                          style={{ height: `${exitPercent}%` }}
                        />
                      </div>
                    </div>

                    <span className="text-[11px] font-mono text-slate-400">
                      {item.hour}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Violations Tab */}
        {activeChartTab === 'violations' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">
                Total Flagged Today: <strong className="text-rose-400 font-mono">{totalViolations} Infractions</strong>
              </span>
              <span className="text-slate-400 text-xs font-mono">
                AI Detection Accuracy: <strong className="text-emerald-400">97.8%</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {analytics.violationsByType.map((item, idx) => {
                const percent = Math.round((item.count / totalViolations) * 100);

                return (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="font-semibold text-slate-200">{item.type}</span>
                      </div>
                      <span className="font-mono text-white font-bold">{item.count} ({percent}%)</span>
                    </div>

                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Zone Utilization Bar */}
        <div className="mt-5 pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {analytics.zoneUtilization.map((zone, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1">
                <span className="truncate">{zone.zone}</span>
                <span className="font-mono text-cyan-300 font-bold">{zone.percentage}%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    zone.percentage > 75 ? 'bg-amber-400' : 'bg-cyan-400'
                  }`}
                  style={{ width: `${zone.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer link */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/50 flex justify-between items-center text-xs px-5">
        <span className="text-slate-400">Data synthesized from Edge AI nodes, ANPR checkposts, and Fastag gateways.</span>
        <button
          onClick={() => setActiveView('analytics')}
          className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
        >
          <span>Deep Analytics Portal</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
