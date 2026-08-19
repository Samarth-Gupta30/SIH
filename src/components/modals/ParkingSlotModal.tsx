import React from 'react';
import { 
  X, 
  SquareParking, 
  Car, 
  Clock, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  IndianRupee,
  RefreshCw,
  QrCode,
  ShieldCheck
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { SlotStatus } from '../../types';

export const ParkingSlotModal: React.FC = () => {
  const { selectedSlot, setSelectedSlot, updateSlotStatus, addToast } = useParking();

  if (!selectedSlot) return null;

  const slot = selectedSlot;

  const handleStatusChange = (newStatus: SlotStatus) => {
    updateSlotStatus(slot.id, newStatus);
    addToast('Slot Updated', `Slot ${slot.code} status changed to ${newStatus.toUpperCase()}`, 'info');
    setSelectedSlot({ ...slot, status: newStatus });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={() => setSelectedSlot(null)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <SquareParking className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  SLOT TELEMETRY & CONTROLS
                </h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                  {slot.code}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {slot.zone} &bull; Sensor Node #SN-{slot.code.replace('-', '')}
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedSlot(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Main Status Callout */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Sensor Status</span>
              <p className="text-lg font-bold text-white capitalize">{slot.status}</p>
            </div>
            <span
              className={`px-3 py-1 text-xs font-bold font-mono rounded-full uppercase ${
                slot.status === 'available'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : slot.status === 'occupied'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}
            >
              {slot.status}
            </span>
          </div>

          {/* Vehicle Info if Occupied */}
          {slot.status === 'occupied' && (
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
                <span className="text-slate-300 font-semibold">Registered Vehicle:</span>
                <span className="font-mono font-extrabold text-sm text-cyan-300 bg-slate-950 px-2 py-0.5 rounded border border-cyan-500/40">
                  {slot.vehiclePlate || 'UNKNOWN'}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Vehicle Type:</span>
                <span className="text-slate-200 capitalize font-medium">{slot.vehicleType}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Docked Since:</span>
                <span className="text-slate-200 font-mono">{slot.parkedSince}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Duration Elapsed:</span>
                <span className="text-slate-200 font-mono">{slot.durationFormatted || '1h 28m'}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Accrued Tariff:</span>
                <span className="text-emerald-400 font-bold font-mono">₹{slot.tariffPerHour * 2}</span>
              </div>
            </div>
          )}

          {/* EV Charging Widget if EV */}
          {slot.type === 'ev' && (
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-cyan-300 font-semibold">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span>EV DC Fast-Charger (60 kW)</span>
                </span>
                <span className="capitalize">{slot.evChargingStatus || 'idle'}</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className="bg-cyan-400 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${slot.evBatteryLevel || 0}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>Charge State: {slot.evBatteryLevel || 0}%</span>
                <span>Power Flow: {slot.evChargingStatus === 'charging' ? '48.2 kW' : '0.0 kW'}</span>
              </div>
            </div>
          )}

          {/* Operator Manual Override */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase text-slate-400 block">
              Operator Manual Status Override
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleStatusChange('available')}
                className={`py-2 px-2 text-xs font-semibold rounded-xl border transition-all ${
                  slot.status === 'available'
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Mark Free
              </button>
              <button
                onClick={() => handleStatusChange('occupied')}
                className={`py-2 px-2 text-xs font-semibold rounded-xl border transition-all ${
                  slot.status === 'occupied'
                    ? 'bg-rose-500 text-white border-rose-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Mark Occupied
              </button>
              <button
                onClick={() => handleStatusChange('reserved')}
                className={`py-2 px-2 text-xs font-semibold rounded-xl border transition-all ${
                  slot.status === 'reserved'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Reserve Slot
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex justify-end">
          <button
            onClick={() => setSelectedSlot(null)}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
