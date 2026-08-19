import React, { useState } from 'react';
import { X, Camera, Video, Plus, ShieldCheck, Cpu, Radio, Sparkles } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const AddCameraModal: React.FC = () => {
  const { isAddCameraOpen, setIsAddCameraOpen, addCamera } = useParking();

  const [name, setName] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [zone, setZone] = useState<string>('Zone A');
  const [rtspUrl, setRtspUrl] = useState<string>('');
  const [aiModel, setAiModel] = useState<string>('YOLOv11x-Urban-Park + PaddleOCR v4');
  const [resolution, setResolution] = useState<string>('4K Ultra HD (3840x2160)');

  if (!isAddCameraOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addCamera({
      name,
      location: location || 'Sector 14 - Automated Checkpost',
      zone,
      rtspUrl: rtspUrl || 'rtsp://edge-ai-node-05.smartpark.city/live/feed5',
      aiModel,
      resolution,
    });

    setIsAddCameraOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={() => setIsAddCameraOpen(false)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">
                REGISTER EDGE AI CCTV STREAM
              </h3>
              <p className="text-xs text-slate-400">
                Connect RTSP/ONVIF surveillance camera with live computer vision
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAddCameraOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
              Camera Name / Label
            </label>
            <input
              type="text"
              required
              placeholder="e.g. East Boulevard Ingress Camera"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
                Assigned Zone
              </label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
              >
                <option value="Zone A">Zone A (North)</option>
                <option value="Zone B">Zone B (Central)</option>
                <option value="Zone C">Zone C (South)</option>
                <option value="EV Zone">EV Charging Hub</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
                Stream Resolution
              </label>
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
              >
                <option value="4K Ultra HD (3840x2160)">4K Ultra HD</option>
                <option value="1080p FHD (1920x1080)">1080p FHD</option>
                <option value="720p HD (1280x720)">720p HD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
              Physical Location / Mounting
            </label>
            <input
              type="text"
              placeholder="e.g. Sector 14 - Pole #34 East"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
              RTSP / Video Stream URL
            </label>
            <input
              type="text"
              placeholder="rtsp://admin:pass@192.168.1.120:554/live"
              value={rtspUrl}
              onChange={(e) => setRtspUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
              Computer Vision Pipeline
            </label>
            <select
              value={aiModel}
              onChange={(e) => setAiModel(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="YOLOv11x-Urban-Park + PaddleOCR v4">YOLOv11x Urban Park + PaddleOCR v4 (Highest Precision)</option>
              <option value="YOLOv11m-ANPR + TensorRT">YOLOv11m ANPR + TensorRT (Balanced Speed)</option>
              <option value="YOLOv11n-Edge-Fast">YOLOv11n Lightweight (Low Latency 60 FPS)</option>
            </select>
          </div>

          {/* AI Pre-check note */}
          <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex items-start gap-2.5 text-[11px] text-slate-300">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>
              Stream will automatically initialize bounding box tracking, number plate OCR extraction, and occupancy sensor triangulation.
            </span>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsAddCameraOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-cyan-500/20 active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Initialize Feed</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
