import React from 'react';
import { Camera, Video, Plus, ShieldCheck, Cpu, Radio, Sparkles, Activity } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const CamerasView: React.FC = () => {
  const { cameras, setIsAddCameraOpen, setActiveView, setSelectedCameraId } = useParking();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              SURVEILLANCE FLEET & EDGE AI NODES
            </h2>
            <p className="text-xs text-slate-400">
              Live RTSP endpoints, YOLO model inference speed, frame health & streaming bandwidth
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddCameraOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Register Edge Camera</span>
        </button>
      </div>

      {/* Fleet Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cameras.map((cam) => (
          <div
            key={cam.id}
            className="glass-panel p-5 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 font-mono font-bold text-sm">
                  {cam.code}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{cam.name}</h3>
                  <p className="text-xs text-slate-400">{cam.location}</p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-950 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800/60 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Inference Speed</span>
                <span className="text-cyan-300 font-bold">{cam.fps} FPS ({cam.latencyMs}ms)</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Resolution</span>
                <span className="text-slate-300">{cam.resolution.split(' ')[0]}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Bitrate</span>
                <span className="text-emerald-400 font-bold">{cam.bitrate}</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 font-mono truncate">
              RTSP: <span className="text-slate-300">{cam.rtspUrl}</span>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-cyan-400 font-mono">AI: {cam.aiModel.split(' ')[0]}</span>
              <button
                onClick={() => {
                  setSelectedCameraId(cam.id);
                  setActiveView('monitoring');
                }}
                className="text-xs text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg font-semibold transition-colors"
              >
                Inspect Live Stream &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
