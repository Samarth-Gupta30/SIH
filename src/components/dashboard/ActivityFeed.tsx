import React, { useState } from 'react';
import { 
  Activity, 
  Car, 
  LogIn, 
  LogOut, 
  AlertTriangle, 
  SquareParking, 
  CreditCard, 
  Zap, 
  ArrowUpRight 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { ActivityEvent } from '../../types';

export const ActivityFeed: React.FC = () => {
  const { activityEvents, setActiveView, setEvidenceModalViolation, violations } = useParking();
  const [filterType, setFilterType] = useState<string>('all');

  const filteredEvents = filterType === 'all'
    ? activityEvents
    : activityEvents.filter(e => e.type === filterType);

  const getEventIcon = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'entry':
        return <LogIn className="w-3.5 h-3.5 text-cyan-400" />;
      case 'exit':
        return <LogOut className="w-3.5 h-3.5 text-slate-400" />;
      case 'parked':
        return <SquareParking className="w-3.5 h-3.5 text-emerald-400" />;
      case 'violation':
        return <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-pulse" />;
      case 'payment':
        return <CreditCard className="w-3.5 h-3.5 text-emerald-400" />;
      case 'ev_charging':
        return <Zap className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return <Car className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const handleEventClick = (event: ActivityEvent) => {
    if (event.type === 'violation') {
      const match = violations.find(v => v.vehiclePlate === event.vehiclePlate);
      if (match) {
        setEvidenceModalViolation(match);
      } else {
        setActiveView('violations');
      }
    }
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-800/90 shadow-xl flex flex-col h-full">
      {/* Header */}
      <div className="p-4 lg:p-5 border-b border-slate-800/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide uppercase">
              LIVE PARKING ACTIVITY
            </h2>
            <p className="text-xs text-slate-400">Continuous event stream & ANPR telemetry</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800 text-xs">
          {['all', 'violation', 'entry', 'exit'].map((filter) => (
            <button
              key={filter}
              onClick={() => setFilterType(filter)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold uppercase transition-colors ${
                filterType === filter
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Event List */}
      <div className="p-3 lg:p-4 flex-1 overflow-y-auto space-y-2.5 max-h-[380px]">
        {filteredEvents.map((evt) => {
          const isViolation = evt.type === 'violation';

          return (
            <div
              key={evt.id}
              onClick={() => handleEventClick(evt)}
              className={`p-3 rounded-xl border transition-all duration-200 flex items-start gap-3 group ${
                isViolation
                  ? 'bg-rose-950/20 border-rose-500/30 hover:border-rose-500/60 cursor-pointer shadow-sm shadow-rose-500/10'
                  : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700/80 hover:bg-slate-900/80'
              }`}
            >
              <div
                className={`p-2 rounded-lg border mt-0.5 ${
                  isViolation
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                    : 'bg-slate-800/80 border-slate-700/60 text-slate-300'
                }`}
              >
                {getEventIcon(evt.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white font-mono tracking-wider">
                    {evt.vehiclePlate}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {evt.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-300 mt-1 leading-snug">
                  {evt.message}
                </p>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-[10px] font-medium">
                    {evt.zone} {evt.slotCode ? `• Slot ${evt.slotCode}` : ''}
                  </span>

                  {evt.amount && (
                    <span className="font-mono text-emerald-400 font-bold">
                      +₹{evt.amount}
                    </span>
                  )}

                  {isViolation && (
                    <span className="text-rose-400 font-medium flex items-center gap-0.5 group-hover:underline">
                      Inspect <ArrowUpRight className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/50 text-center">
        <button
          onClick={() => setActiveView('vehicles')}
          className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
        >
          View Complete Vehicle Audit Registry &#8594;
        </button>
      </div>
    </div>
  );
};
