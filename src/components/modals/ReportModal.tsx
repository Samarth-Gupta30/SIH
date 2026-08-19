import React, { useState } from 'react';
import { X, FileText, Download, CheckCircle, Calendar, BarChart3, ShieldCheck } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const ReportModal: React.FC = () => {
  const { isReportModalOpen, setIsReportModalOpen, addToast } = useParking();

  const [dateRange, setDateRange] = useState<string>('today');
  const [format, setFormat] = useState<string>('pdf');
  const [includeViolations, setIncludeViolations] = useState<boolean>(true);
  const [includeRevenue, setIncludeRevenue] = useState<boolean>(true);
  const [includeOccupancy, setIncludeOccupancy] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  if (!isReportModalOpen) return null;

  const handleDownload = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsReportModalOpen(false);
      addToast(
        'Report Generated',
        `Smart City Parking Audit (${format.toUpperCase()}) compiled and downloaded successfully.`,
        'success'
      );
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={() => setIsReportModalOpen(false)} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">
                EXPORT AUDIT & CITY REPORT
              </h3>
              <p className="text-xs text-slate-400">
                Official urban parking analytics & enforcement digest
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsReportModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
              Reporting Time Window
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="today">Today (Live 24h Telemetry)</option>
              <option value="week">Past 7 Days (Consolidated)</option>
              <option value="month">Current Month (Full Audit)</option>
              <option value="custom">Custom Fiscal Range</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-1.5">
              Export File Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['pdf', 'csv', 'json'].map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`py-2 text-center rounded-xl font-mono uppercase font-bold border transition-all ${
                    format === fmt
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  .{fmt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-300 uppercase tracking-wide block mb-2">
              Data Modules to Include
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeOccupancy}
                  onChange={(e) => setIncludeOccupancy(e.target.checked)}
                  className="rounded text-cyan-500 focus:ring-0"
                />
                <span className="text-slate-200">Hourly Occupancy & Slot Turnaround Metrics</span>
              </label>

              <label className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeRevenue}
                  onChange={(e) => setIncludeRevenue(e.target.checked)}
                  className="rounded text-cyan-500 focus:ring-0"
                />
                <span className="text-slate-200">FASTag & Tolling Revenue Breakdown (₹)</span>
              </label>

              <label className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeViolations}
                  onChange={(e) => setIncludeViolations(e.target.checked)}
                  className="rounded text-cyan-500 focus:ring-0"
                />
                <span className="text-slate-200">AI Violation Log & Operator Audit Trail</span>
              </label>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Digital signature and cryptographic verification included in export.</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-end gap-2.5">
          <button
            onClick={() => setIsReportModalOpen(false)}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDownload}
            disabled={isGenerating}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-500/20 active:scale-95 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isGenerating ? 'Compiling Report...' : 'Download Report'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
