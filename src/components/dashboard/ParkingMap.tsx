import React, { useState } from 'react';
import { 
  SquareParking, 
  Car, 
  Zap, 
  Accessibility, 
  Info, 
  ArrowRight, 
  Filter, 
  Layers, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { ParkingSlot, SlotStatus } from '../../types';

interface ParkingMapProps {
  fullHeight?: boolean;
}

export const ParkingMap: React.FC<ParkingMapProps> = ({ fullHeight = false }) => {
  const { slots, selectedSlot, setSelectedSlot } = useParking();
  const [activeZone, setActiveZone] = useState<string>('All');
  const [hoveredSlot, setHoveredSlot] = useState<ParkingSlot | null>(null);

  const zones = ['All', 'Zone A', 'Zone B', 'Zone C', 'EV Zone'];

  const filteredSlots = activeZone === 'All' 
    ? slots 
    : slots.filter(s => s.zone.toLowerCase().includes(activeZone.toLowerCase()));

  const counts = {
    available: slots.filter(s => s.status === 'available').length,
    occupied: slots.filter(s => s.status === 'occupied').length,
    reserved: slots.filter(s => s.status === 'reserved').length,
    ev: slots.filter(s => s.type === 'ev').length,
  };

  const getSlotColor = (slot: ParkingSlot, isSelected: boolean) => {
    if (isSelected) {
      return 'bg-blue-500/20 border-blue-400 text-blue-300 ring-2 ring-blue-400/50 shadow-lg shadow-blue-500/30';
    }

    switch (slot.status) {
      case 'available':
        return 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20';
      case 'occupied':
        return 'bg-rose-500/15 border-rose-500/50 text-rose-400 hover:bg-rose-500/25 hover:border-rose-400 hover:shadow-lg hover:shadow-rose-500/20';
      case 'reserved':
        return 'bg-amber-500/15 border-amber-500/50 text-amber-400 hover:bg-amber-500/25 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/20';
      case 'maintenance':
        return 'bg-purple-500/15 border-purple-500/50 text-purple-400';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-400';
    }
  };

  const activeInspectionSlot = hoveredSlot || selectedSlot || slots.find(s => s.code === 'P-17') || slots[0];

  return (
    <div className={`glass-panel rounded-2xl border border-slate-800/90 shadow-xl flex flex-col ${fullHeight ? 'h-full' : ''}`}>
      {/* Header with Title and Zone Filters */}
      <div className="p-4 lg:p-5 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <SquareParking className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                SMART PARKING MAP
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 rounded">
                LIVE SENSORS
              </span>
            </div>
            <p className="text-xs text-slate-400">Interactive street grid & slot status telemetry</p>
          </div>
        </div>

        {/* Zone Filter Tabs */}
        <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
          {zones.map((zone) => (
            <button
              key={zone}
              onClick={() => setActiveZone(zone)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                activeZone === zone
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {zone}
            </button>
          ))}
        </div>
      </div>

      {/* Legend & Summary Counter */}
      <div className="px-4 py-2.5 bg-slate-950/40 border-b border-slate-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="text-slate-300">Available ({counts.available})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_#f43f5e]" />
            <span className="text-slate-300">Occupied ({counts.occupied})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="text-slate-300">Reserved ({counts.reserved})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span className="text-slate-300">EV Station ({counts.ev})</span>
          </div>
        </div>

        <span className="text-[11px] text-slate-500 hidden sm:inline">
          Click slot for real-time audit & billing details
        </span>
      </div>

      {/* Main Map Body: Left Interactive Grid / Right Slot Inspector */}
      <div className="p-4 lg:p-5 flex-1 grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Visual Street Parking Grid */}
        <div className="xl:col-span-8 bg-[#060911] p-4 lg:p-6 rounded-xl border border-slate-800/80 relative flex flex-col justify-between overflow-hidden">
          {/* Street Driveway Markings */}
          <div className="absolute inset-0 flex flex-col justify-around pointer-events-none opacity-20">
            <div className="w-full border-b-2 border-dashed border-cyan-400/40" />
            <div className="w-full border-b-2 border-dashed border-cyan-400/40" />
            <div className="w-full border-b-2 border-dashed border-cyan-400/40" />
          </div>

          {/* Road Label */}
          <div className="absolute top-2 left-4 text-[10px] font-mono uppercase tracking-widest text-slate-600 pointer-events-none">
            &#8594; ONE-WAY INGRESS LANE (WEST TO EAST)
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 z-10 my-auto py-2">
            {filteredSlots.map((slot) => {
              const isSelected = selectedSlot?.id === slot.id;
              const slotStyle = getSlotColor(slot, isSelected);

              return (
                <div
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot)}
                  onMouseEnter={() => setHoveredSlot(slot)}
                  onMouseLeave={() => setHoveredSlot(null)}
                  className={`relative p-3 rounded-xl border flex flex-col items-center justify-between min-h-[95px] cursor-pointer transition-all duration-200 group ${slotStyle}`}
                >
                  {/* Slot Code Header */}
                  <div className="w-full flex items-center justify-between text-[11px] font-bold font-mono">
                    <span>{slot.code}</span>
                    {slot.type === 'ev' && <Zap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                    {slot.type === 'handicap' && <Accessibility className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
                  </div>

                  {/* Slot Center Graphic / Vehicle indicator */}
                  <div className="my-1 flex flex-col items-center">
                    {slot.status === 'occupied' ? (
                      <div className="relative">
                        <Car className="w-6 h-6 text-rose-400 group-hover:scale-110 transition-transform" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                      </div>
                    ) : slot.status === 'reserved' ? (
                      <Clock className="w-5 h-5 text-amber-400" />
                    ) : slot.status === 'maintenance' ? (
                      <AlertCircle className="w-5 h-5 text-purple-400" />
                    ) : (
                      <div className="w-6 h-6 rounded border-2 border-dashed border-emerald-500/40 flex items-center justify-center">
                        <span className="text-[9px] font-bold text-emerald-400">FREE</span>
                      </div>
                    )}
                  </div>

                  {/* Slot Footer Plate or Status */}
                  <div className="w-full text-center">
                    {slot.vehiclePlate ? (
                      <span className="text-[10px] font-mono font-bold tracking-tight text-slate-200 block truncate max-w-full">
                        {slot.vehiclePlate}
                      </span>
                    ) : (
                      <span className="text-[9px] font-medium uppercase text-slate-400 block truncate">
                        {slot.status}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-mono">Sensor Polling Rate: 200ms</span>
            <span className="text-cyan-400">Sector 14 Smart Grid</span>
          </div>
        </div>

        {/* Right Detail Panel: Active Slot Details (As specified in requirement #7) */}
        <div className="xl:col-span-4 bg-slate-900/60 p-4 lg:p-5 rounded-xl border border-slate-800/90 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Slot Inspection Panel
              </span>
              <span
                className={`px-2 py-0.5 text-xs font-bold font-mono rounded uppercase ${
                  activeInspectionSlot.status === 'available'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : activeInspectionSlot.status === 'occupied'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                {activeInspectionSlot.status}
              </span>
            </div>

            <div className="mt-4 space-y-3.5 text-xs">
              <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 font-medium">Parking Slot:</span>
                <span className="text-base font-extrabold text-white font-mono">
                  {activeInspectionSlot.code}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Assigned Zone:</span>
                <span className="text-slate-200 font-semibold">{activeInspectionSlot.zone}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Vehicle Type:</span>
                <span className="text-slate-200 font-semibold uppercase">{activeInspectionSlot.vehicleType || activeInspectionSlot.type}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Registered Plate:</span>
                <span className="text-cyan-300 font-mono font-bold">
                  {activeInspectionSlot.vehiclePlate || '— No Vehicle —'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Occupied Since:</span>
                <span className="text-slate-200 font-mono">
                  {activeInspectionSlot.parkedSince || '—'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Current Duration:</span>
                <span className="text-slate-200 font-mono">
                  {activeInspectionSlot.durationFormatted || '0h 00m'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Tariff Rate:</span>
                <span className="text-emerald-400 font-bold font-mono">
                  ₹{activeInspectionSlot.tariffPerHour}/hr
                </span>
              </div>

              {activeInspectionSlot.evChargingStatus && (
                <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-[11px] space-y-1">
                  <div className="flex justify-between text-cyan-300 font-semibold">
                    <span>EV Fast Charger</span>
                    <span className="uppercase">{activeInspectionSlot.evChargingStatus}</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-cyan-400 h-full rounded-full" 
                      style={{ width: `${activeInspectionSlot.evBatteryLevel || 0}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{activeInspectionSlot.evBatteryLevel}% Battery Charged</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <button
              onClick={() => setSelectedSlot(activeInspectionSlot)}
              className="w-full py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-500/20 active:scale-98"
            >
              <span>Inspect Full Session Record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
