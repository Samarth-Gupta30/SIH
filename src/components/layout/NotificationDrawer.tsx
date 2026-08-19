import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  ShieldAlert, 
  X, 
  ExternalLink,
  CheckCheck,
  Zap,
  Radio,
  SquareParking
} from 'lucide-react';
import { SmartAlert } from '../../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const { 
    violations, 
    alerts, 
    markAlertAsRead, 
    clearAllAlerts, 
    setEvidenceModalViolation, 
    setActiveView 
  } = useParking();

  if (!isOpen) return null;

  const urgentViolations = violations.filter(v => v.status === 'Needs Verification');

  const getAlertBadge = (type: SmartAlert['type']) => {
    switch (type) {
      case 'violation':
        return (
          <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/40">
            <ShieldAlert className="w-4 h-4" />
          </span>
        );
      case 'warning':
        return (
          <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <AlertTriangle className="w-4 h-4" />
          </span>
        );
      case 'parking':
        return (
          <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <SquareParking className="w-4 h-4" />
          </span>
        );
      case 'system':
      default:
        return (
          <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <CheckCircle className="w-4 h-4" />
          </span>
        );
    }
  };

  const handleAlertClick = (alert: SmartAlert) => {
    markAlertAsRead(alert.id);
    if (alert.linkView) {
      setActiveView(alert.linkView);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#090d16] border-l border-slate-800 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Smart Alert & Operations Center</h3>
                <p className="text-xs text-slate-400">Live AI telemetry & municipal alerts</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearAllAlerts}
                title="Mark all as read"
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition-colors text-xs flex items-center gap-1"
              >
                <CheckCheck className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Urgent AI Violations */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Needs Verification ({urgentViolations.length})
                </span>
                <button
                  onClick={() => {
                    setActiveView('violations');
                    onClose();
                  }}
                  className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1"
                >
                  View All <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-2.5">
                {urgentViolations.map((v) => (
                  <div
                    key={v.id}
                    className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 hover:border-rose-500/60 transition-all cursor-pointer group"
                    onClick={() => {
                      setEvidenceModalViolation(v);
                      onClose();
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-bold text-white tracking-wide font-mono">
                          {v.vehiclePlate}
                        </span>
                        <p className="text-xs font-medium text-rose-300 mt-0.5">{v.type}</p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                        {Math.round(v.confidence * 100)}% AI Conf
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">
                      {v.location} &bull; Cam {v.camera} &bull; {v.time}
                    </p>

                    <div className="mt-2.5 pt-2 border-t border-rose-500/20 flex justify-between items-center text-[11px]">
                      <span className="text-rose-400 font-medium group-hover:underline">Click to review violation &rarr;</span>
                      <span className="text-slate-400">{v.durationMinutes}m duration</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Alerts Feed */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Operational Alerts ({alerts.length})
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Real-time Bus</span>
              </div>

              <div className="space-y-2">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    onClick={() => handleAlertClick(alert)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      !alert.isRead
                        ? 'bg-slate-900/90 border-slate-700 shadow-md'
                        : 'bg-slate-900/40 border-slate-800/80 opacity-70'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {getAlertBadge(alert.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold text-slate-200">{alert.title}</h4>
                        <span className="text-[10px] font-mono text-slate-500">{alert.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{alert.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 text-center">
            <button
              onClick={() => {
                setActiveView('monitoring');
                onClose();
              }}
              className="w-full py-2 px-3 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30 transition-colors"
            >
              Open Live Multi-Camera Monitor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
