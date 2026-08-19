import React, { useState } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Clock, 
  Camera, 
  AlertTriangle, 
  FileSearch, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { Violation } from '../../types';

export const ViolationCenter: React.FC = () => {
  const { violations, verifyViolation, dismissViolation, setEvidenceModalViolation, setActiveView } = useParking();
  const [filterTab, setFilterTab] = useState<'pending' | 'verified' | 'dismissed'>('pending');

  const pendingViolations = violations.filter(v => v.status === 'Needs Verification');
  const verifiedViolations = violations.filter(v => v.status === 'Verified');
  const dismissedViolations = violations.filter(v => v.status === 'Dismissed');

  const activeList = filterTab === 'pending' 
    ? pendingViolations 
    : filterTab === 'verified' 
    ? verifiedViolations 
    : dismissedViolations;

  return (
    <div className="glass-panel rounded-2xl border border-slate-800/90 shadow-xl flex flex-col">
      {/* Header */}
      <div className="p-4 lg:p-5 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">
                AI VIOLATION CENTER
              </h2>
              {pendingViolations.length > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                  {pendingViolations.length} Pending Review
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              Computer vision violation detection with manual operator authorization workflow
            </p>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setFilterTab('pending')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              filterTab === 'pending'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Needs Verification ({pendingViolations.length})
          </button>
          <button
            onClick={() => setFilterTab('verified')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              filterTab === 'verified'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Verified ({verifiedViolations.length})
          </button>
          <button
            onClick={() => setFilterTab('dismissed')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              filterTab === 'dismissed'
                ? 'bg-slate-800 text-slate-200 border border-slate-700 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Dismissed ({dismissedViolations.length})
          </button>
        </div>
      </div>

      {/* Violation Cards Grid */}
      <div className="p-4 lg:p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {activeList.map((violation) => {
          const isPending = violation.status === 'Needs Verification';
          const isVerified = violation.status === 'Verified';

          return (
            <div
              key={violation.id}
              className={`rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative group ${
                isPending
                  ? 'bg-slate-900/70 border-amber-500/30 hover:border-amber-500/60 shadow-lg shadow-amber-500/5'
                  : isVerified
                  ? 'bg-slate-900/50 border-emerald-500/30'
                  : 'bg-slate-900/30 border-slate-800 opacity-75'
              }`}
            >
              {/* Snapshot thumbnail with overlay */}
              <div className="relative h-36 bg-slate-950 overflow-hidden cursor-pointer" onClick={() => setEvidenceModalViolation(violation)}>
                <img
                  src={violation.evidenceSnapshot}
                  alt={violation.vehiclePlate}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Badge overlay on top-left */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-slate-950/90 text-white font-mono text-[10px] font-bold border border-slate-700">
                    Cam {violation.camera}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-rose-500/90 text-white text-[10px] font-bold uppercase">
                    {violation.type}
                  </span>
                </div>

                {/* AI Confidence tag on top-right */}
                <div className="absolute top-2.5 right-2.5 bg-slate-950/90 text-cyan-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border border-cyan-500/30">
                  {Math.round(violation.confidence * 100)}% AI Conf
                </div>

                {/* Plate label badge at bottom left */}
                <div className="absolute bottom-2 left-3 flex items-center gap-2">
                  <span className="text-sm font-extrabold text-white font-mono tracking-wider bg-slate-900/90 px-2.5 py-0.5 rounded border border-slate-700">
                    {violation.vehiclePlate}
                  </span>
                  <span className="text-[11px] text-slate-300 capitalize">{violation.vehicleType}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Incident Time:</span>
                    <span className="text-slate-200 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      {violation.time}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-slate-400">
                    <span>Location:</span>
                    <span className="text-slate-300 truncate max-w-[180px]">{violation.location}</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-400">
                    <span>Audit Status:</span>
                    <span
                      className={`font-semibold uppercase text-[10px] px-2 py-0.5 rounded ${
                        isPending
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : isVerified
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {violation.status}
                    </span>
                  </div>

                  {violation.operatorNotes && (
                    <p className="text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80 italic line-clamp-2">
                      "{violation.operatorNotes}"
                    </p>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
                  <button
                    onClick={() => setEvidenceModalViolation(violation)}
                    className="flex-1 py-1.5 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                  >
                    <Eye className="w-3.5 h-3.5 text-cyan-400" />
                    <span>View Evidence</span>
                  </button>

                  {isPending && (
                    <>
                      <button
                        onClick={() => verifyViolation(violation.id)}
                        className="py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-600/20 active:scale-95 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verify</span>
                      </button>

                      <button
                        onClick={() => dismissViolation(violation.id)}
                        className="py-1.5 px-2.5 rounded-xl bg-slate-900 hover:bg-rose-950/50 text-slate-400 hover:text-rose-300 text-xs font-semibold transition-colors border border-slate-800 hover:border-rose-500/40"
                        title="Dismiss Violation"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {activeList.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            <ShieldCheck className="w-10 h-10 mx-auto text-slate-600 mb-2" />
            <p className="text-sm font-semibold text-slate-400">No violations under this tab</p>
            <p className="text-xs text-slate-600">All AI detections have been addressed by the operator</p>
          </div>
        )}
      </div>

      {/* Footer link */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/50 flex items-center justify-between text-xs px-5">
        <span className="text-slate-400">
          Smart Enforcement Policy: Operator sign-off required prior to automated challan dispatch.
        </span>
        <button
          onClick={() => setActiveView('violations')}
          className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
        >
          <span>Open Full Violations Registry</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
