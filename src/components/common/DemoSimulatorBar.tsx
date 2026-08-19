import React, { useState } from 'react';
import { 
  Sparkles, 
  Play, 
  LogIn, 
  LogOut, 
  ShieldAlert, 
  Radio, 
  TrendingUp, 
  ChevronDown, 
  ChevronUp, 
  X,
  Zap
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const DemoSimulatorBar: React.FC = () => {
  const { 
    triggerDemoIngress, 
    triggerDemoEgress, 
    triggerDemoViolation, 
    triggerDemoCameraJitter, 
    triggerDemoCongestionSpike,
    isLiveSimulating,
    setIsLiveSimulating
  } = useParking();

  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-lg w-full transition-all duration-300">
      <div className="glass-panel border border-cyan-500/40 rounded-2xl shadow-2xl shadow-black/90 p-3 bg-slate-950/95 backdrop-blur-xl">
        {/* Title Bar */}
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-md bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  SIH Presentation Demo Simulator
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500 text-slate-950 font-extrabold">
                  PHASE 3
                </span>
              </div>
              <p className="text-[10px] text-slate-400">Trigger live real-time computer vision & slot events</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title={isExpanded ? 'Minimize simulator' : 'Expand simulator'}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title="Close demo bar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Action Triggers */}
        {isExpanded && (
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => triggerDemoIngress()}
                className="p-2 rounded-xl bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/30 text-cyan-300 flex items-center gap-2 text-[11px] font-semibold transition-all active:scale-95 text-left"
              >
                <LogIn className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">Simulate Ingress (Dock P-03)</span>
              </button>

              <button
                onClick={() => triggerDemoEgress()}
                className="p-2 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 text-[11px] font-semibold transition-all active:scale-95 text-left"
              >
                <LogOut className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">Simulate Egress (Free P-01)</span>
              </button>

              <button
                onClick={() => triggerDemoViolation()}
                className="p-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 flex items-center gap-2 text-[11px] font-semibold transition-all active:scale-95 text-left"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span className="truncate">AI Violation (No-Parking)</span>
              </button>

              <button
                onClick={() => triggerDemoCameraJitter()}
                className="p-2 rounded-xl bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/30 text-amber-300 flex items-center gap-2 text-[11px] font-semibold transition-all active:scale-95 text-left"
              >
                <Radio className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">Camera C-02 Packet Jitter</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Pub/Sub Bus Connected
              </span>
              <button
                onClick={() => triggerDemoCongestionSpike()}
                className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <Zap className="w-3 h-3 text-amber-400" />
                <span>Trigger Surge Pricing (+1.5x)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
