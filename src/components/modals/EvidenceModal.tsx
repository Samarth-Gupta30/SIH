import React, { useState } from 'react';
import { 
  X, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Camera, 
  Clock, 
  MapPin, 
  Scan, 
  FileText, 
  Download,
  Share2,
  Cpu
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const EvidenceModal: React.FC = () => {
  const { evidenceModalViolation, setEvidenceModalViolation, verifyViolation, dismissViolation, addToast } = useParking();
  const [operatorNotes, setOperatorNotes] = useState<string>('');

  if (!evidenceModalViolation) return null;

  const v = evidenceModalViolation;
  const isPending = v.status === 'Needs Verification';

  const handleVerify = () => {
    verifyViolation(v.id, operatorNotes);
    setEvidenceModalViolation(null);
  };

  const handleDismiss = () => {
    dismissViolation(v.id, operatorNotes);
    setEvidenceModalViolation(null);
  };

  const handleExportEvidence = () => {
    addToast('Evidence Exported', `Digital evidence package for ${v.code} packaged with SHA-256 integrity hash.`, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={() => setEvidenceModalViolation(null)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  AI VIOLATION EVIDENCE AUDIT
                </h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                  {v.code}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Tamperproof computer vision capture & ANPR telemetry
              </p>
            </div>
          </div>

          <button
            onClick={() => setEvidenceModalViolation(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto max-h-[75vh] space-y-5">
          {/* Main Visual Evidence Snapshot */}
          <div className="relative h-64 sm:h-80 bg-slate-950 rounded-xl overflow-hidden border border-slate-700/80 group">
            <img
              src={v.evidenceSnapshot}
              alt="Violation Frame"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 cctv-scanline opacity-30 pointer-events-none" />

            {/* Bounding box simulation over vehicle */}
            <div className="absolute inset-x-1/4 inset-y-1/4 border-2 border-rose-500 bg-rose-500/20 rounded pointer-events-none animate-pulse">
              <span className="absolute -top-6 left-0 bg-rose-600 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded shadow">
                {v.type} &bull; {Math.round(v.confidence * 100)}% CONF
              </span>
            </div>

            {/* Timecode overlay */}
            <div className="absolute bottom-3 left-3 bg-slate-950/90 font-mono text-xs text-cyan-300 px-3 py-1 rounded border border-slate-700 flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span>Camera {v.camera}</span>
              <span>&bull;</span>
              <span>{v.time}</span>
            </div>

            <div className="absolute bottom-3 right-3 bg-slate-950/90 font-mono text-xs text-emerald-400 px-3 py-1 rounded border border-slate-700">
              FRAME #849,102 (4K RAW)
            </div>
          </div>

          {/* ANPR OCR Deep Zoom & Telemetry */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* ANPR Plate Crop */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold uppercase mb-2">
                <Scan className="w-3.5 h-3.5 text-cyan-400" />
                <span>OCR Plate Extraction</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950 border border-cyan-500/40 text-center font-mono font-extrabold text-lg text-white tracking-widest my-auto shadow-inner">
                {v.vehiclePlate}
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2">
                <span>Confidence:</span>
                <span className="text-cyan-400 font-mono font-bold">98.4% ANPR OCR</span>
              </div>
            </div>

            {/* Violation Specifics */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
              <span className="text-slate-400 font-semibold uppercase block text-[11px]">
                Infraction Metadata
              </span>
              <div className="flex justify-between">
                <span className="text-slate-400">Classification:</span>
                <span className="text-rose-400 font-bold">{v.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Duration:</span>
                <span className="text-slate-200 font-mono">{v.durationMinutes} mins overstay</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fine Tariff:</span>
                <span className="text-emerald-400 font-bold font-mono">₹{v.fineEstimate}</span>
              </div>
            </div>

            {/* Location & AI Node */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
              <span className="text-slate-400 font-semibold uppercase block text-[11px]">
                Camera Location
              </span>
              <div className="flex items-start gap-1.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{v.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 pt-1">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>Edge Node C-04 (YOLOv11x)</span>
              </div>
            </div>
          </div>

          {/* Audit Notes Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 flex items-center justify-between">
              <span>Authorized Operator Audit Log / Notes</span>
              <span className="text-[10px] text-slate-500 font-normal">Required for official challan issuance</span>
            </label>
            <textarea
              rows={2}
              value={operatorNotes}
              onChange={(e) => setOperatorNotes(e.target.value)}
              placeholder="e.g. Verified CCTV playback: Vehicle parked for >15 mins in red zone. Plate clearly legible."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 font-sans"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleExportEvidence}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Download Evidence Bundle</span>
          </button>

          <div className="flex items-center gap-2">
            {isPending ? (
              <>
                <button
                  onClick={handleDismiss}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-300 hover:text-rose-300 border border-slate-800 hover:border-rose-500/40 text-xs font-semibold transition-colors"
                >
                  Dismiss / False Positive
                </button>

                <button
                  onClick={handleVerify}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all active:scale-95 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Escalate Challan</span>
                </button>
              </>
            ) : (
              <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-xs font-semibold text-slate-400 border border-slate-800">
                Audited as <strong className="text-white uppercase">{v.status}</strong> by {v.reviewedBy || 'Operator'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
