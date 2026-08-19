import React, { useState } from 'react';
import { 
  Video, 
  Maximize2, 
  RotateCcw, 
  Settings, 
  FolderArchive, 
  ShieldAlert, 
  Eye, 
  EyeOff, 
  Scan, 
  Radio, 
  Activity, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Plus, 
  Clock 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { CameraFeed } from '../dashboard/CameraFeed';

export const LiveMonitoringView: React.FC = () => {
  const { 
    cameras, 
    selectedCameraId, 
    setSelectedCameraId, 
    selectedCamera, 
    restartCamera, 
    setIsAddCameraOpen, 
    setActiveView,
    addToast
  } = useParking();

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const handleOpenEvidence = () => {
    setActiveView('evidence');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="glass-panel p-4 lg:p-5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              LIVE COMPUTER VISION MONITORING CONTROL CENTER
            </h2>
            <p className="text-xs text-slate-400">
              Active Edge AI CCTV fleet with real-time YOLOv11 vehicle tracking, ANPR recognition & RTSP streams
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddCameraOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Connect New Camera</span>
        </button>
      </div>

      {/* Main Layout: Left Main Feed & Details Panel / Right Camera Fleet Matrix */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column: Main Focused Camera Stream (8 cols) */}
        <div className="xl:col-span-8 space-y-6">
          <CameraFeed />

          {/* Camera Details Panel (Section 7) */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-cyan-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {selectedCamera.code}
                </span>
                <h3 className="text-sm font-bold text-white">{selectedCamera.name}</h3>
              </div>

              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-950 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {selectedCamera.status}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Location</span>
                <span className="text-slate-200 font-medium truncate block mt-0.5">{selectedCamera.location}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Vehicles Tracked</span>
                <span className="text-white font-mono font-bold text-sm block mt-0.5">{selectedCamera.vehiclesDetected} Vehicles</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Occupancy Rate</span>
                <span className="text-cyan-400 font-mono font-bold text-sm block mt-0.5">{selectedCamera.occupancyPercent}%</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Last Heartbeat</span>
                <span className="text-emerald-400 font-mono text-xs block mt-1">
                  {selectedCamera.lastHeartbeatSeconds || 2} seconds ago
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400 font-mono">
                AI Engine: {selectedCamera.aiModel} &bull; Latency: {selectedCamera.latencyMs}ms
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => restartCamera(selectedCamera.id)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Restart Camera</span>
                </button>

                <button
                  onClick={handleOpenEvidence}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FolderArchive className="w-3.5 h-3.5 text-purple-400" />
                  <span>View Evidence</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Camera Grid / Selector (4 cols) */}
        <div className="xl:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Camera Fleet Matrix ({cameras.length} Feeds)
            </h3>
            <span className="text-[10px] font-mono text-cyan-400">Click to switch</span>
          </div>

          <div className="space-y-3">
            {cameras.map((cam) => {
              const isSelected = cam.id === selectedCameraId;

              return (
                <div
                  key={cam.id}
                  onClick={() => setSelectedCameraId(cam.id)}
                  className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5 group ${
                    isSelected
                      ? 'bg-cyan-950/30 border-cyan-500/60 shadow-lg shadow-cyan-500/10'
                      : 'glass-panel hover:border-slate-700 hover:bg-slate-900/70'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative w-24 h-16 rounded-xl bg-slate-950 overflow-hidden shrink-0 border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                    <img
                      src={
                        cam.id === 'cam-1'
                          ? 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=300&q=80'
                          : cam.id === 'cam-2'
                          ? 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=300&q=80'
                          : cam.id === 'cam-3'
                          ? 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=300&q=80'
                          : 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=300&q=80'
                      }
                      alt={cam.code}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="absolute top-1 left-1 bg-slate-950/90 font-mono text-[9px] font-bold text-white px-1.5 py-0.2 rounded">
                      {cam.code}
                    </span>
                    <span className="absolute bottom-1 right-1 bg-slate-950/90 font-mono text-[9px] text-emerald-400 px-1 py-0.2 rounded">
                      {cam.fps} FPS
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{cam.name}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    </div>

                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{cam.location}</p>

                    <div className="flex items-center gap-3 mt-2 text-[10px] font-mono text-slate-400">
                      <span>Vehicles: <strong className="text-slate-200">{cam.vehiclesDetected}</strong></span>
                      <span>&bull;</span>
                      <span>Occ: <strong className="text-cyan-400">{cam.occupancyPercent}%</strong></span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
