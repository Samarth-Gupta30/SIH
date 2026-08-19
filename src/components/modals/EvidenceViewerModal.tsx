import React from 'react';
import { 
  X, 
  FolderArchive, 
  Download, 
  Camera, 
  Clock, 
  MapPin, 
  Scan, 
  ShieldCheck, 
  FileCode,
  FileCheck2
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const EvidenceViewerModal: React.FC = () => {
  const { selectedEvidence, setSelectedEvidence, addToast } = useParking();

  if (!selectedEvidence) return null;

  const ev = selectedEvidence;

  const handleDownload = () => {
    addToast('Evidence Package Exported', `Forensic bundle ${ev.code} with SHA-256 hash downloaded.`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={() => setSelectedEvidence(null)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/70">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <FolderArchive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  DIGITAL FORENSIC EVIDENCE VIEWER
                </h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold">
                  {ev.code}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                High-resolution raw frame & cryptographically authenticated metadata
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedEvidence(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto max-h-[75vh] space-y-5 text-xs">
          {/* Main Visual Evidence Snapshot with Bounding Box Overlay */}
          <div className="relative h-64 sm:h-80 bg-slate-950 rounded-xl overflow-hidden border border-slate-800 group">
            <img
              src={ev.imageSnapshot}
              alt="Evidence Frame"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 cctv-scanline opacity-30 pointer-events-none" />

            {/* Bounding Box Simulation */}
            <div className="absolute inset-x-1/4 inset-y-1/4 border-2 border-purple-400 bg-purple-500/20 rounded pointer-events-none">
              <span className="absolute -top-6 left-0 bg-purple-600 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded shadow">
                {ev.violationType} &bull; {Math.round(ev.confidence * 100)}% CONF
              </span>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-950 font-mono text-[10px] font-bold text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/40">
                {ev.vehiclePlate}
              </span>
            </div>

            {/* Telemetry Overlay */}
            <div className="absolute bottom-3 left-3 bg-slate-950/90 font-mono text-xs text-cyan-300 px-3 py-1 rounded border border-slate-700 flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span>Camera {ev.camera}</span>
              <span>&bull;</span>
              <span>{ev.timestamp}</span>
            </div>

            <div className="absolute bottom-3 right-3 bg-slate-950/90 font-mono text-xs text-emerald-400 px-3 py-1 rounded border border-slate-700">
              {ev.fileSizeBytes}
            </div>
          </div>

          {/* Evidence Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Vehicle Information</span>
              <div className="font-mono text-base font-bold text-white">{ev.vehiclePlate}</div>
              <p className="text-slate-400 capitalize">{ev.vehicleType}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Infraction Category</span>
              <div className="font-bold text-rose-400 text-sm">{ev.violationType}</div>
              <p className="text-slate-400">Zone: {ev.zone}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Audit Status</span>
              <div className="font-bold text-emerald-400 uppercase text-sm">{ev.status}</div>
              <p className="text-slate-400">Camera Source: {ev.camera}</p>
            </div>
          </div>

          {/* Cryptographic SHA-256 Hash */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1 text-slate-300 font-semibold">
                <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                SHA-256 Digital Verification Hash
              </span>
              <span className="text-emerald-400 flex items-center gap-1 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                TAMPERPROOF VERIFIED
              </span>
            </div>
            <p className="font-mono text-[11px] text-cyan-300 break-all bg-slate-900/80 p-2 rounded border border-slate-800">
              {ev.sha256Hash}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <span className="text-slate-400 text-xs">
            Stored in municipal CCTV evidentiary vault (Retention: 90 days)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedEvidence(null)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/20 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Evidence Package</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
