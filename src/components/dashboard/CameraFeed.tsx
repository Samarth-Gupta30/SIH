import React, { useState, useEffect } from 'react';
import { 
  Video, 
  Maximize2, 
  Minimize2, 
  Play, 
  Pause, 
  Eye, 
  EyeOff, 
  Sliders, 
  Sparkles, 
  ShieldAlert, 
  Radio, 
  RefreshCw,
  Camera,
  CheckCircle,
  Scan
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { BoundingBox } from '../../types';

interface CameraFeedProps {
  compact?: boolean;
}

export const CameraFeed: React.FC<CameraFeedProps> = ({ compact = false }) => {
  const { 
    cameras, 
    selectedCameraId, 
    setSelectedCameraId, 
    selectedCamera, 
    isLiveSimulating, 
    setIsLiveSimulating,
    setEvidenceModalViolation,
    violations
  } = useParking();

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showBBoxes, setShowBBoxes] = useState<boolean>(true);
  const [showPlates, setShowPlates] = useState<boolean>(true);
  const [timestamp, setTimestamp] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimestamp(
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${now.toTimeString().split(' ')[0]}.${String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0')}`
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 50);
    return () => clearInterval(interval);
  }, []);

  const handleSelectDetection = (det: BoundingBox) => {
    if (det.state === 'violating') {
      const match = violations.find(v => v.vehiclePlate === det.plateNumber);
      if (match) {
        setEvidenceModalViolation(match);
      }
    }
  };

  return (
    <div
      className={`glass-panel rounded-2xl border border-slate-800/90 shadow-xl overflow-hidden flex flex-col transition-all duration-300 ${
        isFullscreen ? 'fixed inset-4 z-50 bg-slate-950/98' : ''
      }`}
    >
      {/* Header bar */}
      <div className="p-4 bg-slate-900/80 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Video className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                LIVE AI MONITORING
              </h2>
              <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-rose-950/70 text-rose-400 border border-rose-500/40">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                LIVE FEED
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {selectedCamera.code} &bull; {selectedCamera.name} ({selectedCamera.location})
            </p>
          </div>
        </div>

        {/* Camera Selector Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
          {cameras.map((cam) => {
            const isSelected = cam.id === selectedCameraId;
            return (
              <button
                key={cam.id}
                onClick={() => setSelectedCameraId(cam.id)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {cam.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Camera Video / Visual Canvas Feed */}
      <div className="relative flex-1 min-h-[320px] lg:min-h-[420px] bg-[#05070d] overflow-hidden flex items-center justify-center select-none group">
        {/* Realistic CCTV Background Stream Simulation with Indian street scene background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70 transition-transform duration-700 group-hover:scale-[1.01]"
          style={{
            backgroundImage: selectedCamera.id === 'cam-1'
              ? `url('https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1600&q=80')`
              : selectedCamera.id === 'cam-2'
              ? `url('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80')`
              : selectedCamera.id === 'cam-3'
              ? `url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1600&q=80')`
              : `url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80')`,
          }}
        />

        {/* Futuristic CCTV scanline & grid effects */}
        <div className="absolute inset-0 cctv-scanline pointer-events-none opacity-40" />
        <div className="absolute inset-0 cctv-grid-overlay pointer-events-none opacity-25" />

        {/* Animated vertical scan line */}
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none animate-scan-line shadow-[0_0_8px_#38bdf8]" />

        {/* Top-Left Telemetry Overlay */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-1 pointer-events-none">
          <div className="flex items-center gap-2 bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60 text-xs font-mono text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="font-bold text-white tracking-widest">{selectedCamera.code}</span>
            <span className="text-slate-400">|</span>
            <span>{selectedCamera.zone}</span>
          </div>

          <div className="bg-slate-950/75 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-mono text-slate-300 flex items-center gap-2">
            <span className="text-emerald-400 font-bold">{selectedCamera.fps} FPS</span>
            <span>&bull;</span>
            <span className="text-slate-400">{selectedCamera.latencyMs}ms latency</span>
            <span>&bull;</span>
            <span>{selectedCamera.bitrate}</span>
          </div>
        </div>

        {/* Top-Right Telemetry & Timecode Overlay */}
        <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-1 pointer-events-none">
          <div className="bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60 font-mono text-xs text-emerald-400 font-bold tracking-wider">
            {timestamp || '2026-08-18 11:45:00.22'}
          </div>

          <div className="bg-slate-950/75 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-mono text-cyan-300">
            AI ENGINE: {selectedCamera.aiModel}
          </div>
        </div>

        {/* Center reticle / crosshairs */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-48 h-48 border border-cyan-500/40 rounded-full flex items-center justify-center">
            <div className="w-24 h-24 border border-cyan-500/60 rounded-full" />
            <div className="w-2 h-2 bg-cyan-400 rounded-full" />
          </div>
        </div>

        {/* YOLO Vehicle Bounding Boxes & OCR Placeholders */}
        {showBBoxes && selectedCamera.activeDetections.map((det) => {
          const isViolating = det.state === 'violating';
          const isMoving = det.state === 'moving';

          let boxColor = 'border-cyan-400 bg-cyan-500/10 text-cyan-300';
          let tagColor = 'bg-cyan-500 text-slate-950';

          if (isViolating) {
            boxColor = 'border-rose-500 bg-rose-500/20 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.4)] animate-pulse';
            tagColor = 'bg-rose-600 text-white font-bold';
          } else if (isMoving) {
            boxColor = 'border-emerald-400 bg-emerald-500/10 text-emerald-300';
            tagColor = 'bg-emerald-500 text-slate-950';
          }

          return (
            <div
              key={det.id}
              onClick={() => handleSelectDetection(det)}
              style={{
                left: `${det.x}%`,
                top: `${det.y}%`,
                width: `${det.w}%`,
                height: `${det.h}%`,
              }}
              className={`absolute border-2 rounded-md transition-all duration-300 cursor-pointer group/bbox ${boxColor}`}
            >
              {/* Corner brackets */}
              <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white" />
              <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-white" />
              <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-white" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white" />

              {/* Tag Label at top of box */}
              <div className="absolute -top-7 left-0 flex items-center gap-1 z-30 pointer-events-auto">
                <div className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold tracking-tight shadow-md ${tagColor}`}>
                  {det.vehicleType} • #{det.trackId}
                </div>
                {isViolating && (
                  <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[9px] font-bold uppercase tracking-wider animate-bounce">
                    VIOLATION
                  </span>
                )}
              </div>

              {/* ANPR / Plate Label at bottom of box */}
              {showPlates && (
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-950/95 border border-cyan-500/60 px-2 py-0.5 rounded text-[10px] font-mono font-bold text-white shadow-lg whitespace-nowrap flex items-center gap-1">
                  <Scan className="w-3 h-3 text-cyan-400" />
                  <span className="tracking-wider">{det.plateNumber}</span>
                  <span className="text-[9px] text-cyan-400 font-normal">({Math.round(det.confidence * 100)}%)</span>
                </div>
              )}
            </div>
          );
        })}

        {/* Bottom Overlay Info Banner */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-3 bg-slate-950/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/80 pointer-events-auto">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Detections</span>
              <p className="text-sm font-bold text-white font-mono">{selectedCamera.vehiclesDetected} Vehicles</p>
            </div>
            <div className="w-[1px] h-6 bg-slate-700" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Occupancy</span>
              <p className="text-sm font-bold text-cyan-400 font-mono">{selectedCamera.occupancyPercent}%</p>
            </div>
            <div className="w-[1px] h-6 bg-slate-700" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">ANPR Status</span>
              <p className="text-sm font-bold text-emerald-400 font-mono">ACTIVE (OCR v4)</p>
            </div>
          </div>

          {/* Player controls */}
          <div className="flex items-center gap-1.5 bg-slate-950/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-700/80 pointer-events-auto">
            <button
              onClick={() => setIsLiveSimulating(!isLiveSimulating)}
              title={isLiveSimulating ? 'Pause feed' : 'Resume live feed'}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isLiveSimulating ? <Pause className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={() => setShowBBoxes(!showBBoxes)}
              title="Toggle AI Bounding Boxes"
              className={`p-1.5 rounded-lg transition-colors ${
                showBBoxes ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {showBBoxes ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowPlates(!showPlates)}
              title="Toggle OCR Plate Tags"
              className={`p-1.5 rounded-lg transition-colors ${
                showPlates ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Scan className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
