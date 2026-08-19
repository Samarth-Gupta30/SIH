import React, { useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Car, 
  SquareParking, 
  Video, 
  ShieldAlert, 
  FolderArchive, 
  ArrowRight,
  Command
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isGlobalSearchOpen, 
    setIsGlobalSearchOpen, 
    globalSearchQuery, 
    setGlobalSearchQuery,
    vehicles,
    slots,
    cameras,
    violations,
    evidenceRecords,
    setSelectedVehicle,
    setSelectedSlot,
    setSelectedCameraId,
    setEvidenceModalViolation,
    setSelectedEvidence,
    setActiveView 
  } = useParking();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isGlobalSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isGlobalSearchOpen]);

  // Keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen(true);
      } else if (e.key === 'Escape' && isGlobalSearchOpen) {
        setIsGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGlobalSearchOpen, setIsGlobalSearchOpen]);

  if (!isGlobalSearchOpen) return null;

  const query = globalSearchQuery.trim().toLowerCase();

  const matchedVehicles = query 
    ? vehicles.filter(v => v.plateNumber.toLowerCase().includes(query) || v.makeModel.toLowerCase().includes(query))
    : [];

  const matchedSlots = query
    ? slots.filter(s => s.code.toLowerCase().includes(query) || s.zone.toLowerCase().includes(query) || (s.vehiclePlate && s.vehiclePlate.toLowerCase().includes(query)))
    : [];

  const matchedCameras = query
    ? cameras.filter(c => c.code.toLowerCase().includes(query) || c.name.toLowerCase().includes(query) || c.location.toLowerCase().includes(query))
    : [];

  const matchedViolations = query
    ? violations.filter(v => v.code.toLowerCase().includes(query) || v.vehiclePlate.toLowerCase().includes(query) || v.type.toLowerCase().includes(query))
    : [];

  const matchedEvidence = query
    ? evidenceRecords.filter(e => e.code.toLowerCase().includes(query) || e.vehiclePlate.toLowerCase().includes(query) || e.violationType.toLowerCase().includes(query))
    : [];

  const totalResults = matchedVehicles.length + matchedSlots.length + matchedCameras.length + matchedViolations.length + matchedEvidence.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-20 p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={() => setIsGlobalSearchOpen(false)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-900/80">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search license plate, slot ID (P-17), camera (C-04), violation code..."
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            className="flex-1 bg-transparent border-none text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
          />
          {globalSearchQuery && (
            <button
              onClick={() => setGlobalSearchQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-400">
            ESC
          </kbd>
        </div>

        {/* Quick query chips if empty */}
        {!query && (
          <div className="p-6 text-center text-xs text-slate-400 space-y-3">
            <p className="text-slate-300 font-medium">Try searching across the smart parking platform:</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {['UP32AB1234', 'P-17', 'C-04', 'VIO-1042', 'EV-2091', 'Zone B'].map((chip) => (
                <button
                  key={chip}
                  onClick={() => setGlobalSearchQuery(chip)}
                  className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-cyan-300 font-mono transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Container */}
        {query && (
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
            {totalResults === 0 && (
              <div className="py-8 text-center text-xs text-slate-500">
                No matching results found for <span className="font-mono text-slate-300">"{query}"</span>
              </div>
            )}

            {/* Vehicles Group */}
            {matchedVehicles.length > 0 && (
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                  <Car className="w-3.5 h-3.5 text-cyan-400" />
                  Vehicles ({matchedVehicles.length})
                </span>
                <div className="space-y-1.5">
                  {matchedVehicles.map((veh) => (
                    <div
                      key={veh.id}
                      onClick={() => {
                        setSelectedVehicle(veh);
                        setActiveView('vehicles');
                        setIsGlobalSearchOpen(false);
                      }}
                      className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-bold text-white text-xs bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {veh.plateNumber}
                        </span>
                        <span className="text-xs text-slate-300">{veh.makeModel}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[11px] text-cyan-400 font-mono">Slot {veh.currentSlot || 'Departed'}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Parking Slots Group */}
            {matchedSlots.length > 0 && (
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                  <SquareParking className="w-3.5 h-3.5 text-emerald-400" />
                  Parking Slots ({matchedSlots.length})
                </span>
                <div className="space-y-1.5">
                  {matchedSlots.map((slot) => (
                    <div
                      key={slot.id}
                      onClick={() => {
                        setSelectedSlot(slot);
                        setActiveView('parking');
                        setIsGlobalSearchOpen(false);
                      }}
                      className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-bold text-emerald-300 text-xs bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {slot.code}
                        </span>
                        <span className="text-xs text-slate-300">{slot.zone} &bull; <strong className="capitalize">{slot.status}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        {slot.vehiclePlate && <span className="font-mono text-cyan-300">{slot.vehiclePlate}</span>}
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cameras Group */}
            {matchedCameras.length > 0 && (
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                  <Video className="w-3.5 h-3.5 text-blue-400" />
                  CCTV Feeds ({matchedCameras.length})
                </span>
                <div className="space-y-1.5">
                  {matchedCameras.map((cam) => (
                    <div
                      key={cam.id}
                      onClick={() => {
                        setSelectedCameraId(cam.id);
                        setActiveView('monitoring');
                        setIsGlobalSearchOpen(false);
                      }}
                      className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-bold text-blue-300 text-xs bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {cam.code}
                        </span>
                        <span className="text-xs text-slate-300">{cam.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-emerald-400 font-mono">{cam.fps} FPS</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Violations Group */}
            {matchedViolations.length > 0 && (
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  AI Violations ({matchedViolations.length})
                </span>
                <div className="space-y-1.5">
                  {matchedViolations.map((v) => (
                    <div
                      key={v.id}
                      onClick={() => {
                        setEvidenceModalViolation(v);
                        setActiveView('violations');
                        setIsGlobalSearchOpen(false);
                      }}
                      className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-bold text-amber-300 text-xs bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {v.code}
                        </span>
                        <span className="text-xs text-white font-mono">{v.vehiclePlate}</span>
                        <span className="text-xs text-slate-400">&bull; {v.type}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-amber-400 uppercase text-[10px]">{v.status}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Evidence Group */}
            {matchedEvidence.length > 0 && (
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                  <FolderArchive className="w-3.5 h-3.5 text-purple-400" />
                  Evidence Archive ({matchedEvidence.length})
                </span>
                <div className="space-y-1.5">
                  {matchedEvidence.map((e) => (
                    <div
                      key={e.id}
                      onClick={() => {
                        setSelectedEvidence(e);
                        setActiveView('evidence');
                        setIsGlobalSearchOpen(false);
                      }}
                      className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-bold text-purple-300 text-xs bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {e.code}
                        </span>
                        <span className="text-xs text-white font-mono">{e.vehiclePlate}</span>
                        <span className="text-xs text-slate-400">&bull; {e.violationType}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
