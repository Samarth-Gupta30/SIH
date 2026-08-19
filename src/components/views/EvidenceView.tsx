import React, { useState } from 'react';
import { 
  FolderArchive, 
  Search, 
  Filter, 
  ShieldAlert, 
  Eye, 
  Download, 
  FileCheck, 
  Camera, 
  Clock, 
  MapPin, 
  Grid, 
  Table,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { EvidenceRecord } from '../../types';

export const EvidenceView: React.FC = () => {
  const { evidenceRecords, setSelectedEvidence, addToast } = useParking();

  const [search, setSearch] = useState<string>('');
  const [filterViolation, setFilterViolation] = useState<string>('ALL');
  const [filterCamera, setFilterCamera] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const filtered = evidenceRecords.filter(e => {
    const matchesSearch = 
      e.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
      e.code.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());

    const matchesViolation = filterViolation === 'ALL' || e.violationType === filterViolation;
    const matchesCamera = filterCamera === 'ALL' || e.camera === filterCamera;

    return matchesSearch && matchesViolation && matchesCamera;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginatedEvidence = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header & Search Bar */}
      <div className="glass-panel p-4 lg:p-5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <FolderArchive className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              MUNICIPAL EVIDENCE LOCKER & FORENSIC VAULT
            </h2>
            <p className="text-xs text-slate-400">
              Cryptographically timestamped 4K raw frames, bounding box detections & OCR license plate snapshots
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search evidence by plate / code..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 font-mono w-56"
            />
          </div>

          {/* Violation Type Filter */}
          <select
            value={filterViolation}
            onChange={(e) => {
              setFilterViolation(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500/60"
          >
            <option value="ALL">All Infractions</option>
            <option value="No Parking">No Parking</option>
            <option value="Double Parking">Double Parking</option>
            <option value="Overstay">Overstay</option>
            <option value="EV Stall Abuse">EV Stall Abuse</option>
          </select>

          {/* Camera Filter */}
          <select
            value={filterCamera}
            onChange={(e) => {
              setFilterCamera(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500/60"
          >
            <option value="ALL">All Cameras</option>
            <option value="C-01">Camera C-01</option>
            <option value="C-02">Camera C-02</option>
            <option value="C-03">Camera C-03</option>
            <option value="C-04">Camera C-04</option>
          </select>

          {/* View Mode */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Table className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginatedEvidence.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedEvidence(item)}
              className="glass-panel rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between group shadow-xl hover:border-purple-500/50 cursor-pointer transition-all"
            >
              {/* Snapshot Frame */}
              <div className="relative h-48 bg-slate-950 overflow-hidden">
                <img
                  src={item.imageSnapshot}
                  alt={item.vehiclePlate}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 cctv-scanline opacity-25" />

                <div className="absolute top-2.5 left-2.5 bg-slate-950/90 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-slate-700">
                  {item.code}
                </div>

                <div className="absolute top-2.5 right-2.5 bg-purple-950/90 text-purple-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-purple-500/30">
                  {item.fileSizeBytes.split(' ')[0]}
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-between items-center bg-slate-950/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-white font-mono font-bold text-xs">{item.vehiclePlate}</span>
                  <span className="text-[10px] text-cyan-300 font-mono">Cam {item.camera}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Infraction:</span>
                  <span className="text-rose-400 font-bold">{item.violationType}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Timestamp:</span>
                  <span className="text-slate-200 font-mono">{item.timestamp.split(' ')[1]} {item.timestamp.split(' ')[2]}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Status:</span>
                  <span className="text-white font-semibold uppercase">{item.status}</span>
                </div>
              </div>

              {/* Action */}
              <div className="p-3 border-t border-slate-800 bg-slate-950/50 flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedEvidence(item);
                  }}
                  className="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Forensic Frame &rarr;</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="glass-panel rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Evidence ID</th>
                <th className="py-3 px-4">Vehicle Plate</th>
                <th className="py-3 px-4">Violation Type</th>
                <th className="py-3 px-4">Camera</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {paginatedEvidence.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedEvidence(item)}
                  className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                >
                  <td className="py-3 px-4 font-mono font-bold text-purple-300">{item.code}</td>
                  <td className="py-3 px-4 font-mono font-bold text-white">{item.vehiclePlate}</td>
                  <td className="py-3 px-4 font-semibold text-rose-400">{item.violationType}</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">Cam {item.camera}</td>
                  <td className="py-3 px-4 font-mono text-slate-300">{item.timestamp}</td>
                  <td className="py-3 px-4 uppercase text-[10px] font-bold text-emerald-400">{item.status}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-xs text-cyan-400 hover:underline font-semibold">Inspect &rarr;</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
