import React from 'react';
import { 
  X, 
  Car, 
  Clock, 
  SquareParking, 
  ShieldAlert, 
  History, 
  CreditCard, 
  CheckCircle2, 
  AlertTriangle,
  Zap,
  MapPin
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const VehicleDetailsModal: React.FC = () => {
  const { selectedVehicle, setSelectedVehicle, setEvidenceModalViolation, violations, setActiveView } = useParking();

  if (!selectedVehicle) return null;

  const v = selectedVehicle;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={() => setSelectedVehicle(null)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/70">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white font-mono tracking-wider">
                  {v.plateNumber}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    v.status === 'PARKED'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : v.status === 'COMPLETED'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : v.status === 'FLAGGED'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {v.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">{v.makeModel} &bull; {v.color}</p>
            </div>
          </div>

          <button
            onClick={() => setSelectedVehicle(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto max-h-[75vh] space-y-5 text-xs">
          {/* Top Quick Telemetry */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Current Slot</span>
              <span className="text-sm font-bold text-cyan-300 font-mono">{v.currentSlot || 'Departed'}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Entry Time</span>
              <span className="text-sm font-bold text-white font-mono">{v.entryTime}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Duration</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">{v.duration}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Total Lifetime Visits</span>
              <span className="text-sm font-bold text-white font-mono">{v.totalVisits} sessions</span>
            </div>
          </div>

          {/* Identification Details */}
          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-300 block">
              Vehicle Identity & FASTag Telemetry
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-400">
              <div>FASTag Tag ID: <span className="font-mono text-slate-200 font-medium">{v.fastagTagId}</span></div>
              <div>First Registered in System: <span className="font-mono text-slate-200">{v.firstDetected}</span></div>
              <div>Assigned Zone: <span className="text-slate-200">{v.currentZone || 'Zone C (South)'}</span></div>
              <div>Vehicle Class: <span className="text-slate-200 capitalize">{v.vehicleType}</span></div>
            </div>
          </div>

          {/* Violation History Records */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                AI Violation History ({v.violationHistory.length})
              </span>
            </div>

            {v.violationHistory.length === 0 ? (
              <div className="p-3 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-500 text-center">
                Clean Record: No AI infractions recorded for this vehicle.
              </div>
            ) : (
              <div className="space-y-2">
                {v.violationHistory.map((vh) => (
                  <div
                    key={vh.id}
                    className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-amber-400">{vh.code}</span>
                        <span className="font-semibold text-white">{vh.type}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {vh.date} &bull; Cam {vh.camera} &bull; Fine: ₹{vh.fine}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        {vh.status}
                      </span>
                      <button
                        onClick={() => {
                          const match = violations.find(item => item.code === vh.code || item.vehiclePlate === v.plateNumber);
                          if (match) {
                            setEvidenceModalViolation(match);
                          }
                          setSelectedVehicle(null);
                        }}
                        className="text-xs text-cyan-400 hover:underline font-medium"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Parking History Timeline */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
              <History className="w-3.5 h-3.5 text-cyan-400" />
              Recent Parking Sessions ({v.parkingHistory.length})
            </span>

            <div className="space-y-2">
              {v.parkingHistory.map((ph) => (
                <div
                  key={ph.id}
                  className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-cyan-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {ph.slot}
                    </span>
                    <div>
                      <span className="text-slate-200 font-medium">{ph.zone}</span>
                      <p className="text-[10px] text-slate-400 font-mono">{ph.date} &bull; {ph.duration}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-mono font-bold text-emerald-400">₹{ph.fee}</span>
                    <span className="block text-[10px] text-slate-500 uppercase">{ph.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex justify-end">
          <button
            onClick={() => setSelectedVehicle(null)}
            className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
          >
            Close Vehicle Profile
          </button>
        </div>
      </div>
    </div>
  );
};
